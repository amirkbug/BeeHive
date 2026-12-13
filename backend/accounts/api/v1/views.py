from django.shortcuts import get_object_or_404
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.utils.encoding import force_bytes

from rest_framework.views import APIView
from rest_framework.generics import GenericAPIView
from rest_framework import status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated , AllowAny

from rest_framework_simplejwt.tokens import RefreshToken , AccessToken
from rest_framework_simplejwt.settings import api_settings

from mail_templated import send_mail

from accounts.models import User
from accounts.utils.tokens import email_verification_token
from accounts.throttles import EmailVerificationThrottle

from .serializer import (
    SignUpSerializer,
    ChangePasswordSerializer,
    ResetPasswordSerializer,
    ResetPasswordDoneSerializer,
    LogoutSerializer,
    )



class Signup(GenericAPIView):
    serializer_class = SignUpSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()

        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "message": "Your account has been created successfully.",
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            },
            status=status.HTTP_201_CREATED
        )

class EmailVerification(APIView):
    permission_classes = [IsAuthenticated]
    throttle_classes = [EmailVerificationThrottle]

    def post(self , request , *args , **kwargs):
        user = request.user 

        if user.is_verified:
            return Response(
                {"message": "Your email is already verified."},
                status=status.HTTP_400_BAD_REQUEST
            )

        token = email_verification_token.make_token(user)
        uidb64 = urlsafe_base64_encode(force_bytes(user.pk))


        send_mail(
            "email/verify.html",
            {
                "user": user,
                "token": token,
                "uidb64": uidb64,
            },
            "king.but.ta@gmail.com",
            [user.email]
        )

        return Response(
            {"message": "Verification email sent successfully."},
            status=status.HTTP_200_OK
        )
   
class VerifyDone(APIView):
    permission_classes = [AllowAny]
    def get(self , request, *args , **kwargs): 
        try:
            uid = urlsafe_base64_decode(kwargs.get("uidb64")).decode()
            user = get_object_or_404(User , pk=uid)
        except (ValueError , TypeError , OverflowError , UnicodeDecodeError):
            return Response(
                {"message": "Invalid verification link."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if user.is_verified : 
            return Response(
                {"message": "Your email is already verified."},
                status=status.HTTP_200_OK
            )

        if not email_verification_token.check_token(user, kwargs.get("token")):
            return Response(
                {"message": "Invalid or expired verification link."},
                status=status.HTTP_400_BAD_REQUEST
            )
        user.is_verified = True
        user.save(update_fields=["is_verified"])


        return Response(
            {"message": "Your email address has been verified successfully. Welcome to BeeHive!"},
            status=status.HTTP_200_OK
        )

class ChangePassword(GenericAPIView):
    serializer_class = ChangePasswordSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.change(serializer.validated_data)

        return Response(
            {"message": "Your password has been changed successfully."},
            status=status.HTTP_200_OK
        )

class ResetPassword(GenericAPIView):
    serializer_class = ResetPasswordSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = get_object_or_404(
            User,
            email=serializer.validated_data["email"]
        )

        token = self.get_token_for_user(user)

        send_mail(
            "email/email.html",
            {"user": user, "token": token},
            "king.but.ta@gmail.com",
            [user.email]
        )

        return Response(
            {"message": "If an account with this email exists, a password reset link has been sent."},
            status=status.HTTP_200_OK
        )

    def get_token_for_user(self, user):
        refresh = RefreshToken.for_user(user)
        return str(refresh.access_token)

class ResetPasswordDone(GenericAPIView):

    serializer_class = ResetPasswordDoneSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user_token_obj = AccessToken(kwargs["token"])
        user_id = user_token_obj[api_settings.USER_ID_CLAIM]

        user = get_object_or_404(User, pk=user_id)

        serializer.set_password(serializer.validated_data, user)

        return Response(
            {"message": "Your password has been reset successfully."},
            status=status.HTTP_200_OK
        )

class LogoutApiView(GenericAPIView):
    serializer_class = LogoutSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(
            {"message": "You have been logged out successfully."},
            status=status.HTTP_200_OK
        )
