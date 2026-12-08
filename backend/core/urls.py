from django.contrib import admin
from django.urls import path , include
from django.conf import settings
from django.conf.urls.static import static


urlpatterns = [
    path('admin/', admin.site.urls),
    path("api/v1/accounts/", include("accounts.api.v1.urls")),
    path("api/v1/analytics/", include("analytics.api.v1.urls")),
    path("api/v1/dashboard/", include("dashboard.api.v1.urls")),
    path("api/v1/data/", include("data.api.v1.urls")),
    path("api/v1/search/", include("search.api.v1.urls")),
    path("api/v1/user_settings/", include("user_settings.api.v1.urls")),
    path("api/v1/root/", include("root.api.v1.urls")),
]

urlpatterns += static(settings.MEDIA_URL,  document_root=settings.MEDIA_ROOT)