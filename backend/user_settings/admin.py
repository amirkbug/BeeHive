from django.contrib import admin
from .models import (
    SettingsGeneral,
    SettingsCustomization,
    SettingsNotifications,
)

admin.site.register(SettingsGeneral)
admin.site.register(SettingsCustomization)
admin.site.register(SettingsNotifications)
# Register your models here.
