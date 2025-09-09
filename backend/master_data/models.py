from django.db import models

class Pekerjaan(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Pendidikan(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Golongan_darah(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Jenis_kelamin(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Kebangsaan(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Status_perkawinan(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Agama(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Etnis(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
class Membership(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)
class Negara(models.Model):
    nama = models.CharField(max_length=100, unique=True)
    kode = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama
# master_data/models.py

class Provinsi(models.Model):
    nama = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama

class Kabupaten(models.Model):
    nama = models.CharField(max_length=100)
    provinsi = models.ForeignKey(Provinsi, on_delete=models.CASCADE, related_name="kabupaten")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama

class Kecamatan(models.Model):
    nama = models.CharField(max_length=100)
    kabupaten = models.ForeignKey(Kabupaten, on_delete=models.CASCADE, related_name="kecamatan")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama

class Kelurahan(models.Model):
    nama = models.CharField(max_length=100)
    kecamatan = models.ForeignKey(Kecamatan, on_delete=models.CASCADE, related_name="kelurahan")
    kode_pos = models.CharField(max_length=10)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nama

