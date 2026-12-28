from django.db import models
from django.contrib.auth import get_user_model

from data.models import DataSources

from dashboard.utils.choices_lists import (
    KPI_ICON_NAMES,
    TREND_DIRECTION,
    NUMBER_FORMAT,
)

from .utils.default_values import default_targets

User = get_user_model()


class Kpis(models.Model):
    user = models.ForeignKey(
        User, on_delete=models.CASCADE, related_name="kpis"
    )

    data_source = models.OneToOneField(
        DataSources,
        on_delete=models.SET_NULL,
        related_name="kpi",
        blank=True,
        null=True,
    )

    title = models.CharField(max_length=150, default="Kpi title")
    icon = models.CharField(
        max_length=100, choices=KPI_ICON_NAMES, default="target"
    )
    trend_direction = models.CharField(
        max_length=50, choices=TREND_DIRECTION, default="higher_is_better"
    )
    number_format = models.CharField(
        max_length=50, choices=NUMBER_FORMAT, default="currency"
    )
    kpi_caption = models.CharField(
        max_length=255, blank=True, default="Kpi caption"
    )

    targets = models.JSONField(default=default_targets, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("created_at",)

    def __str__(self):
        return f"{self.title} - {self.user.email}"
