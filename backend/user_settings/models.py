from django.db import models
from django.contrib.auth import get_user_model
from django.core.validators import RegexValidator

from .utils.choices_lists import (
    LANGUAGE,
    SYNC_FREQUENCY,
    CUSTOMIZATION_PRESET,
)

from .utils.defaults import (
    default_charts_colors,
    default_kpi_colors,
    default_username,
)

User = get_user_model()


class SettingsGeneral(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="general_settings"
    )

    hex_color_validator = RegexValidator(
        regex=r"^#([0-9A-Fa-f]{8})$",
        message="Enter a valid HEXA color, eg. #DEC9AEFF",
    )

    username = models.CharField(max_length=50, default=default_username)
    profile_pic = models.ImageField(
        upload_to="user_profile_pics/", default="default.jpg"
    )
    background_color = models.CharField(
        default="#E7D7B5", max_length=9, validators=[hex_color_validator]
    )
    is_light_mode = models.BooleanField(default=True)
    sync_frequency = models.CharField(
        max_length=50, default="every_hour", choices=SYNC_FREQUENCY
    )
    customization_preset = models.CharField(
        max_length=100, default="default", choices=CUSTOMIZATION_PRESET
    )
    language = models.CharField(
        max_length=50, default="english", choices=LANGUAGE
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - General Settings"

    class Meta:
        ordering = ("created_at",)


class SettingsCustomization(models.Model):
    user = models.OneToOneField(
        User, on_delete=models.CASCADE, related_name="customization"
    )

    kpi_colors = models.JSONField(default=default_kpi_colors)
    charts_colors = models.JSONField(default=default_charts_colors)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - Customization"

    class Meta:
        ordering = ("created_at",)


class SettingsNotifications(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="notification_settings",
    )

    # Email
    receive_email_notifications = models.BooleanField(default=True)
    weekly_summary_report = models.BooleanField(default=True)
    monthly_analytics_report = models.BooleanField(default=True)
    product_updates = models.BooleanField(default=True)
    security_alerts = models.BooleanField(default=True)

    # In-App
    kpi_updates = models.BooleanField(default=True)
    data_import_completed = models.BooleanField(default=True)
    data_export_completed = models.BooleanField(default=True)
    system_announcements = models.BooleanField(default=True)
    error_notifications = models.BooleanField(default=True)

    # Reports
    daily_report = models.BooleanField(default=True)
    weekly_report = models.BooleanField(default=True)
    monthly_report = models.BooleanField(default=True)

    # Alerts
    failed_data_sync = models.BooleanField(default=True)
    missing_data = models.BooleanField(default=True)
    account_security_alerts = models.BooleanField(default=True)
    unusual_kpi_changes = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.email} - Notification Settings"

    class Meta:
        ordering = ("created_at",)
