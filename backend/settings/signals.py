from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import User

from .models import (
    SettingsGeneral,
    SettingsCustomization,
    SettingsNotifications,
)


@receiver(post_save, sender=User)
def create_user_settings(sender, instance, created, **kwargs):

    if created:
        SettingsGeneral.objects.create(user=instance)
        SettingsCustomization.objects.create(user=instance)
        SettingsNotifications.objects.create(user=instance)