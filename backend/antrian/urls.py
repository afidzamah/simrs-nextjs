from django.urls import path
from .views import (
    AmbilAntrianView,
    DisplayAntrianView,
    panggil_antrian,
    lewati_antrian,
    selesai_antrian,
)

urlpatterns = [
    path('', AmbilAntrianView.as_view(), name='ambil-antrian'),
    path('display/', DisplayAntrianView.as_view(), name='display-antrian'),
    path('loket/panggil/', panggil_antrian, name='panggil-antrian'),
    path('loket/lewati/', lewati_antrian, name='lewati-antrian'),
    path('loket/selesai/', selesai_antrian, name='selesai-antrian'),
]
