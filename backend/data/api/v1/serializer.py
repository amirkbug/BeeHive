from rest_framework import serializers

from data.models import DataSources
from data.utils.encryption import encrypt_config


class DataSourcesSerializer(serializers.ModelSerializer):
    provider_config = serializers.JSONField(write_only=True)

    class Meta:
        model = DataSources
        fields = ["name", "icon_name", "provider_type", "provider_config"]

    def create(self, validated_data):
        config = validated_data.pop("provider_config")
        validated_data["provider_config"] = encrypt_config(config)
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)