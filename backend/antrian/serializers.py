# antrian/serializers.py

from rest_framework import serializers
from .models import Antrian

class AntrianSerializer(serializers.ModelSerializer):
    class Meta:
        model = Antrian
        fields = ['id', 'nomor', 'jenis', 'status', 'waktu_datang']
