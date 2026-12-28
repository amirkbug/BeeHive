from django.urls import path
from .views import (
    NotificationSettingsView,
    CustomizationSettingsView,
    GeneralSettingsView,
)

urlpatterns = [
    path(
        "general/", GeneralSettingsView.as_view(), name="general-settings"
    ),
    path(
        "customization/",
        CustomizationSettingsView.as_view(),
        name="customization-settings",
    ),
    path(
        "notifications/",
        NotificationSettingsView.as_view(),
        name="notification-settings",
    ),
]
