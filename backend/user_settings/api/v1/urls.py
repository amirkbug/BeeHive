from django.urls import path
from .views import (
    CustomizationSettingsView,
    CustomizationSettingsView,
    CustomizationSettingsView,
)

urlpatterns = [
    path("general/", CustomizationSettingsView.as_view(), name="general-settings"),
    path("customization/", CustomizationSettingsView.as_view(), name="customization-settings"),
    path("notifications/", CustomizationSettingsView.as_view(), name="notification-settings"),
]