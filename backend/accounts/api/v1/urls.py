from django.urls import path
from rest_framework_simplejwt.views import TokenVerifyView

from .views import (
    CSRFView,
    RefreshTokenView,
    Login,
    Signup,
    VerifyDone,
    LogoutApiView,
    EmailVerification,
    ChangePassword,
    ResetPassword,
    ResetPasswordDone,
)

urlpatterns = [
    path("csrf/", CSRFView.as_view(), name="csrf"),
    path("signup", Signup.as_view(), name="signup"),
    path(
        "email-verification",
        EmailVerification.as_view(),
        name="email-verification",
    ),
    path(
        "verify-done/<str:uidb64>/<str:token>/",
        VerifyDone.as_view(),
        name="verify-done",
    ),
    path("token/verify/", TokenVerifyView.as_view(), name="token_verify"),
    path("login/", Login.as_view(), name="token_obtain_pair"),
    path(
        "token/refresh/", RefreshTokenView.as_view(), name="token_refresh"
    ),
    path(
        "change-password/",
        ChangePassword.as_view(),
        name="change-password",
    ),
    path(
        "reset-password/", ResetPassword.as_view(), name="reset-password"
    ),
    path(
        "reset-password-done/<str:token>",
        ResetPasswordDone.as_view(),
        name="reset-password-done",
    ),
    path(
        "logout/",
        LogoutApiView.as_view(),
        name="logout",
    ),
]
