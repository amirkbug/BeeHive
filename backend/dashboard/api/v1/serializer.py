from rest_framework import serializers
from dashboard.models import Kpis
from data.models import DataSources


class KpisSerializer(serializers.ModelSerializer):

    data_source = serializers.PrimaryKeyRelatedField(
        queryset=DataSources.objects.none(),
        allow_null=True,
        required=False,
    )

    class Meta:
        model = Kpis
        fields = [
            "id",
            "title",
            "icon",
            "trend_direction",
            "number_format",
            "kpi_caption",
            "targets",
            "data_source",
        ]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        request = self.context.get("request")

        if request and request.user.is_authenticated:
            self.fields["data_source"].queryset = (
                DataSources.objects.filter(user=request.user)
            )
