from rest_framework import serializers
from .models import (
    Pekerjaan, Pendidikan, Golongan_darah, Jenis_kelamin, Kebangsaan,
    Status_perkawinan, Agama, Etnis, Membership, Negara,
    Provinsi, Kabupaten, Kecamatan, Kelurahan
)


class PekerjaanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pekerjaan
        fields = ['id', 'nama', 'created_at']


class PendidikanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Pendidikan
        fields = ['id', 'nama', 'created_at']


class GolongandarahSerializer(serializers.ModelSerializer):
    class Meta:
        model = Golongan_darah
        fields = ['id', 'nama', 'created_at']


class JeniskelaminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jenis_kelamin
        fields = ['id', 'nama', 'created_at']


class KebangsaanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Kebangsaan
        fields = ['id', 'nama', 'created_at']


class StatusperkawinanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Status_perkawinan
        fields = ['id', 'nama', 'created_at']


class AgamaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Agama
        fields = ['id', 'nama', 'created_at']


class EtnisSerializer(serializers.ModelSerializer):
    class Meta:
        model = Etnis
        fields = ['id', 'nama', 'created_at']


class MembershipSerializer(serializers.ModelSerializer):
    class Meta:
        model = Membership
        fields = ['id', 'nama', 'created_at']


class NegaraSerializer(serializers.ModelSerializer):
    class Meta:
        model = Negara
        fields = ['id', 'nama', 'kode', 'created_at']


class ProvinsiSerializer(serializers.ModelSerializer):
    class Meta:
        model = Provinsi
        fields = '__all__'


class KabupatenSerializer(serializers.ModelSerializer):
    provinsi_id = serializers.PrimaryKeyRelatedField(
        queryset=Provinsi.objects.all(),
        source='provinsi'
    )
    provinsi = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Kabupaten
        fields = ['id', 'nama', 'provinsi_id', 'provinsi', 'created_at']

class KecamatanSerializer(serializers.ModelSerializer):
    kabupaten_id = serializers.PrimaryKeyRelatedField(
        queryset=Kabupaten.objects.all(),
        source='kabupaten',
    )
    kabupaten = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Kecamatan
        fields = ['id', 'nama', 'kabupaten_id', 'kabupaten', 'created_at']


class KelurahanSerializer(serializers.ModelSerializer):
    kecamatan_id = serializers.PrimaryKeyRelatedField(
        queryset=Kecamatan.objects.all(),
        source='kecamatan',
    )
    kecamatan = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Kelurahan
        fields = ['id', 'nama', 'kecamatan_id', 'kecamatan', 'kode_pos', 'created_at']