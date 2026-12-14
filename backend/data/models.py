from django.db import models
from django.contrib.auth import get_user_model

from data.utils.encryption import decrypt_config
from data.utils.choices_lists import PROVIDER_TYPES , ICON_NAMES

User = get_user_model()

class DataSources(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="data_sources"
    )

    name = models.CharField(max_length=150)
    provider_type = models.CharField(max_length=50 , choices=PROVIDER_TYPES)
    provider_config = models.TextField()
    icon_name = models.CharField(max_length=100 , choices=ICON_NAMES)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def get_provider_config(self):
        return decrypt_config(self.provider_config)

    
    def __str__(self):
        return f"{self.name} ({self.user.email})"
    
    class Meta:
        ordering = ("created_at",)
