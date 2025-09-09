from django.db import models
from master_data.models import (
    Pekerjaan, Pendidikan, Golongan_darah, Jenis_kelamin, Kebangsaan,
    Status_perkawinan, Agama, Etnis, Membership, Negara,
    Provinsi, Kabupaten, Kecamatan, Kelurahan
)

class PendaftaranPasien(models.Model):
    # Step 1 – Identitas
    no_rekam_medis = models.CharField(max_length=6, unique=True, blank=True, null=True)
    nama = models.CharField(max_length=100)
    nik = models.CharField(max_length=20)
    tempat_lahir = models.CharField(max_length=50)
    tanggal_lahir = models.DateField()
    jenis_kelamin = models.ForeignKey(Jenis_kelamin, on_delete=models.SET_NULL, null=True, blank=True)
    kebangsaan = models.ForeignKey(Kebangsaan, on_delete=models.SET_NULL, null=True, blank=True)
    status_perkawinan = models.ForeignKey(Status_perkawinan, on_delete=models.SET_NULL, null=True, blank=True)
    no_hp = models.CharField(max_length=20, blank=True)
    membership = models.ForeignKey(Membership, on_delete=models.SET_NULL, null=True, blank=True)
    golongan_darah = models.ForeignKey(Golongan_darah, on_delete=models.SET_NULL, null=True, blank=True)
    pendidikan = models.ForeignKey(Pendidikan, on_delete=models.SET_NULL, null=True, blank=True)
    pekerjaan = models.ForeignKey(Pekerjaan, on_delete=models.SET_NULL, null=True, blank=True)
    agama = models.ForeignKey(Agama, on_delete=models.SET_NULL, null=True, blank=True)
    etnis = models.ForeignKey(Etnis, on_delete=models.SET_NULL, null=True, blank=True)
    negara = models.ForeignKey(Negara, on_delete=models.SET_NULL, null=True, blank=True)
    email = models.EmailField(blank=True)

    # Step 2 – Alamat dan Kontak Darurat
    rt = models.CharField(max_length=10, blank=True)
    rw = models.CharField(max_length=10, blank=True)
    kode_pos = models.CharField(max_length=10, blank=True)
    provinsi = models.ForeignKey(Provinsi, on_delete=models.SET_NULL, null=True, blank=True)
    kabupaten = models.ForeignKey(Kabupaten, on_delete=models.SET_NULL, null=True, blank=True)
    kecamatan = models.ForeignKey(Kecamatan, on_delete=models.SET_NULL, null=True, blank=True)
    kelurahan = models.ForeignKey(Kelurahan, on_delete=models.SET_NULL, null=True, blank=True)
    alamat_lengkap = models.TextField(blank=True)
    no_telp_rumah = models.CharField(max_length=20, blank=True)
    nama_ayah = models.CharField(max_length=100, blank=True)
    nama_ibu = models.CharField(max_length=100, blank=True)
    nama_suami_istri = models.CharField(max_length=100, blank=True)

    # Step 3 – Penanggung Jawab
    nama_pj = models.CharField(max_length=100, blank=True)
    hubungan_pj = models.CharField(max_length=100, blank=True)
    no_hp_pj = models.CharField(max_length=20, blank=True)
    jenis_kelamin_pj = models.ForeignKey(Jenis_kelamin, on_delete=models.SET_NULL, null=True, blank=True, related_name='jenis_kelamin_pj')
    umur_pj = models.PositiveIntegerField(null=True, blank=True)
    pekerjaan_pj = models.ForeignKey(Pekerjaan, on_delete=models.SET_NULL, null=True, blank=True, related_name='pekerjaan_pj')
    bahasa_seharihari = models.CharField(max_length=100, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama

    def save(self, *args, **kwargs):
        if not self.no_rekam_medis:
            last = PendaftaranPasien.objects.order_by("-id").first()
            try:
                last_number = int(last.no_rekam_medis) if last and last.no_rekam_medis else 0
            except ValueError:
                last_number = 0
            self.no_rekam_medis = f"{last_number + 1:06d}"  # Format: 000001
        super().save(*args, **kwargs)
