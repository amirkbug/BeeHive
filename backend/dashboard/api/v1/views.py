from rest_framework.generics import RetrieveUpdateAPIView, ListAPIView
from rest_framework.permissions import IsAuthenticated

from .serializer import KpisSerializer
from dashboard.models import Kpis


class ListKpisView(ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = KpisSerializer

    def get_queryset(self):
        if getattr(self, "swagger_fake_view", False):
            return Kpis.objects.none()

        return Kpis.objects.filter(user=self.request.user)


class KpisApiView(RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = KpisSerializer

    def get_queryset(self):
        if getattr(self, "swagger_fake_view", False):
            return Kpis.objects.none()

        return Kpis.objects.filter(user=self.request.user)
