from rest_framework import serializers


class ChosenDataSourceResponseSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    name = serializers.CharField()
    provider_type = serializers.CharField()
    icon_name = serializers.CharField()
    data = serializers.DictField()
