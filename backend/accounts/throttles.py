from rest_framework.throttling import UserRateThrottle


class EmailVerificationThrottle(UserRateThrottle):
    scope = "email_verification"
