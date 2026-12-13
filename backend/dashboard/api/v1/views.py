from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.generics import RetrieveUpdateAPIView , ListAPIView
from .serializer import KpisSerializer
from dashboard.models import Kpis
from rest_framework.permissions import IsAuthenticated


class ListKpisView(ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = KpisSerializer

    def get_queryset(self):
        return Kpis.objects.filter(
            user=self.request.user
        )


class KpisApiView(RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = KpisSerializer

    def get_queryset(self):
        return Kpis.objects.filter(
            user=self.request.user
        )