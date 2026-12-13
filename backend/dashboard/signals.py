from django.db.models.signals import post_save
from django.dispatch import receiver 
from accounts.models import User
from .models import Kpis

@receiver(post_save , sender=User)
def create_user_kpi(sender, instance, created, **kwargs):

    if created:
        Kpis.objects.bulk_create([
            Kpis(user=instance),
            Kpis(user=instance),
            Kpis(user=instance)
        ])