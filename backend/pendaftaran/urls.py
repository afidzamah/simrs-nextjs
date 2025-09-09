from django.urls import path
from .views import PendaftaranPasienCreateAPIView, PendaftaranPasienListAPIView,PendaftaranPasienDetailAPIView

urlpatterns = [
    path('pendaftaran/', PendaftaranPasienCreateAPIView.as_view(), name='pendaftaran-create'),
    path('pendaftaran/list/', PendaftaranPasienListAPIView.as_view(), name='pendaftaran-list'),
    path('pendaftaran/<int:pk>/', PendaftaranPasienDetailAPIView.as_view(), name='pendaftaran-detail'),
    
]
