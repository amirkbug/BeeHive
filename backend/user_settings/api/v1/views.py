from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated

from django.contrib.auth.models import User
from django.shortcuts import get_object_or_404


from .serializer import (
    SettingsGeneralSerializer,
    SettingsCustomizationSerializer,
    SettingsNotificationsSerializer,
    )
    

from user_settings.models import (
    SettingsGeneral,
    SettingsCustomization,
    SettingsNotifications
)


@api_view(["GET","PATCH"])
@permission_classes([IsAuthenticated])
def general_settings(request):
    settings = get_object_or_404(SettingsGeneral, user=request.user)
    if request.method == "GET":
        serializer = SettingsGeneralSerializer(settings)
        return Response(serializer.data , status=status.HTTP_200_OK)
    elif request.method == "PATCH":
        serializer = SettingsGeneralSerializer(settings, data=request.data , partial=True) 
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data , status=status.HTTP_200_OK)
        
@api_view(["GET","PATCH"])
@permission_classes([IsAuthenticated])
def customization_settings(request):
    settings = get_object_or_404(SettingsCustomization , user=request.user)
    if request.method == "GET":
        serializer = SettingsCustomizationSerializer(settings)
        return Response(serializer.data , status=status.HTTP_200_OK)
    
    elif request.method == "PATCH":
        serializer = SettingsCustomizationSerializer(settings , data=request.data , partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data , status=status.HTTP_200_OK)

@api_view(["GET", "PATCH"])
@permission_classes([IsAuthenticated])
def notification_settings(request):

    settings = get_object_or_404(SettingsNotifications,user=request.user)

    if request.method == "GET":
        serializer = SettingsNotificationsSerializer(settings)
        return Response(serializer.data,status=status.HTTP_200_OK)

    elif request.method == "PATCH":
        serializer = SettingsNotificationsSerializer(settings,data=request.data,partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data,status=status.HTTP_200_OK)