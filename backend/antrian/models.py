from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Antrian(models.Model):
    JENIS_CHOICES = (
        ('A', 'Tunai'),
        ('B', 'Asuransi'),
    )

    STATUS_CHOICES = (
        ('menunggu', 'Menunggu'),
        ('dipanggil', 'Dipanggil'),
        ('selesai', 'Selesai'),
        ('dilewati', 'Dilewati'),
    )

    nomor = models.CharField(max_length=10, unique=True)
    jenis = models.CharField(max_length=1, choices=JENIS_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='menunggu')
    waktu_datang = models.DateTimeField(auto_now_add=True)
    waktu_dipanggil = models.DateTimeField(null=True, blank=True)
    waktu_selesai = models.DateTimeField(null=True, blank=True)
    waktu_dilewati = models.DateTimeField(null=True, blank=True)
    petugas = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"{self.nomor} - {self.get_jenis_display()}"

    def panggil(self, petugas=None):
        self.status = 'dipanggil'
        self.waktu_dipanggil = timezone.now()
        if petugas:
            self.petugas = petugas
        self.save()

    def selesai(self):
        self.status = 'selesai'
        self.waktu_selesai = timezone.now()
        self.save()

    def lewati(self):
        self.status = 'dilewati'
        self.waktu_dilewati = timezone.now()
        self.save()
