from django.db import models
from django.contrib.auth.models import User
from colorfield.fields import ColorField

def default_kpi_colors():
    return {
        "successColor": "#2F9E44",
        "successColorSecondary": "#C7EBCF",
        "warningColor": "#F2B41C",
        "warningColorSecondary": "#FFE7AA",
        "destructiveColor": "#D64545",
        "destructiveColorSecondary": "#F7C7C7",
    }


def default_charts_colors():
    return {
        "primary": "#F2B41C",
        "secondary": "#F2B41C99",
        "accent": "#F2B41CCC",
    }


class SettingsGeneral(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="general_settings"
    )

    profile_pic = models.ImageField(upload_to="trainer", default="default.jpg")
    background_color = ColorField(default='#E7D7B5')
    is_light_mode = models.BooleanField(default=True)
    sync_frequency = models.CharField(max_length=50 , default="every_hour")
    customization_preset = models.CharField(max_length=100 , default="default")
    language = models.CharField(max_length=50 , default="english")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - General Settings"

    class Meta:
        ordering = ("created_at",)


class SettingsCustomization(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="customization"
    )

    kpi_colors = models.JSONField(default=default_kpi_colors)
    charts_colors = models.JSONField(default=default_charts_colors)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - Customization"

    class Meta:
        ordering = ("created_at",)


class SettingsNotifications(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="notification_settings"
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
        return f"{self.user.username} - Notification Settings"

    class Meta:
        ordering = ("created_at",)