from django.core.exceptions import ValidationError
from django.contrib.auth.password_validation import validate_password

from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.settings import api_settings

from accounts.models import User


class SignUpSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["email", "password"]

    def validate(self, attrs):
        password = attrs["password"]

        try:
            validate_password(password)
        except ValidationError as e:
            raise serializers.ValidationError(
                {"message": list(e.messages)}
            )

        return attrs

    def create(self, validated_data):
        password = validated_data.pop("password")

        return self.Meta.model.objects.create_user(
            email=validated_data["email"], password=password
        )


class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(write_only=True)
    password1 = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)

    def get_user(self):
        return self.context["request"].user

    def validate(self, attrs):
        old_password = attrs["old_password"]
        password1 = attrs["password1"]
        password2 = attrs["password2"]

        user = self.get_user()

        if not user.check_password(old_password):
            raise serializers.ValidationError(
                {"old_password": "Your current password is incorrect."}
            )

        if password1 != password2:
            raise serializers.ValidationError(
                {"password2": "The new passwords do not match."}
            )

        if password1 == old_password:
            raise serializers.ValidationError(
                {
                    "password1": "Your new password must be different from your current password."
                }
            )

        try:
            validate_password(password1, user=user)
        except ValidationError as e:
            raise serializers.ValidationError(
                {"password1": list(e.messages)}
            )

        return attrs

    def change(self, validated_data):
        user = self.get_user()
        user.set_password(validated_data["password1"])
        user.save()

        return user


class ResetPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()


class ResetPasswordDoneSerializer(serializers.Serializer):
    password1 = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)

    def validate(self, attrs):
        password1 = attrs["password1"]
        password2 = attrs["password2"]

        if password1 != password2:
            raise serializers.ValidationError(
                {"password2": "The passwords do not match."}
            )

        try:
            validate_password(password1)
        except ValidationError as e:
            raise serializers.ValidationError(
                {"password1": list(e.messages)}
            )

        return attrs

    def set_password(self, validated_data, user):
        password1 = validated_data["password1"]
        user.set_password(password1)
        user.save()

        return user

    refresh = serializers.CharField(write_only=True)

    def validate(self, attrs):
        try:
            refresh = RefreshToken(attrs["refresh"])
        except TokenError:
            raise serializers.ValidationError(
                {"refresh": "Invalid or expired refresh token."}
            )
        user_id = refresh.payload.get(api_settings.USER_ID_CLAIM)
        request_user = self.context["request"].user

        if str(user_id) != str(request_user.pk):
            raise serializers.ValidationError(
                {
                    "refresh": "This token does not belong to the authenticated user."
                }
            )
        attrs["refresh_token"] = refresh
        return attrs

    def create(self, validated_data):
        refresh = validated_data["refresh_token"]
        refresh.blacklist()
        return {}
