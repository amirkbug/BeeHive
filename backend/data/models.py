from django.db import models
from accounts.models import User

from data.utils.encryption import decrypt_config

PROVIDER_TYPES = [
    ("google_analytics", "Google Analytics"),
    ("shopify", "Shopify"),
    ("salesforce", "Salesforce"),
    ("hubspot", "HubSpot"),
    ("mysql", "MySQL"),
    ("postgresql", "PostgreSQL"),
    ("custom_api", "Custom API"),
]

ICON_NAMES = [
    ("shop", "Shop"),
    ("cart-large", "Cart large"),
    ("chart-square", "Chart square"),
    ("graph-up", "Graph up"),
    ("wallet-money", "Wallet money"),
    ("database", "Database"),
    ("users-group-rounded", "Users group"),
    ("buildings", "Buildings"),
    ("target", "Target"),
    ("cloud", "Cloud"),
    ("cpu", "CPU"),
]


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
