
from rest_framework import serializers
from user_settings.models import (
    SettingsGeneral,
    SettingsNotifications,
    SettingsCustomization,
)


class SettingsGeneralSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(
        source="user.email",
        read_only=True
    )

    class Meta:
        model = SettingsGeneral
        fields = [
            "email",
            "username",
            "profile_pic",
            "background_color",
            "is_light_mode",
            "sync_frequency",
            "customization_preset",
            "language",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "email",
            "created_at",
            "updated_at",
        ]


class SettingsNotificationsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SettingsNotifications
        fields = [
            "receive_email_notifications",
            "weekly_summary_report",
            "monthly_analytics_report",
            "product_updates",
            "security_alerts",
            "kpi_updates",
            "data_import_completed",
            "data_export_completed",
            "system_announcements",
            "error_notifications",
            "daily_report",
            "weekly_report",
            "monthly_report",
            "failed_data_sync",
            "missing_data",
            "account_security_alerts",
            "unusual_kpi_changes",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "created_at",
            "updated_at",
        ]


class SettingsCustomizationSerializer(serializers.ModelSerializer):
    class Meta:
        model = SettingsCustomization
        fields = [
            "kpi_colors",
            "charts_colors",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "created_at",
            "updated_at",
        ]
