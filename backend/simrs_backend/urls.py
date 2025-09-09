from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('pendaftaran.urls')),
    path('api/master/', include('master_data.urls')),
    path('api/antrian/', include('antrian.urls')),
]
    