from django.urls import path
from .views import (
    general_settings,
    customization_settings,
    notification_settings,
)

urlpatterns = [
    path("general/", general_settings, name="general-settings"),
    path("customization/", customization_settings, name="customization-settings"),
    path("notifications/", notification_settings, name="notification-settings"),
]