from rest_framework import serializers
from .models import PendaftaranPasien
from master_data.models import (
    Pekerjaan, Pendidikan, Golongan_darah, Jenis_kelamin, Kebangsaan,
    Status_perkawinan, Agama, Etnis, Membership, Negara,
    Provinsi, Kabupaten, Kecamatan, Kelurahan
)
from master_data.serializers import (
    PekerjaanSerializer, PendidikanSerializer, GolongandarahSerializer,
    JeniskelaminSerializer, KebangsaanSerializer, StatusperkawinanSerializer,
    AgamaSerializer, EtnisSerializer, MembershipSerializer, NegaraSerializer,
    ProvinsiSerializer, KabupatenSerializer, KecamatanSerializer, KelurahanSerializer
)


class PendaftaranPasienSerializer(serializers.ModelSerializer):
    # === Nested read-only fields ===
    pekerjaan = PekerjaanSerializer(read_only=True)
    pendidikan = PendidikanSerializer(read_only=True)
    golongan_darah = GolongandarahSerializer(read_only=True)
    jenis_kelamin = JeniskelaminSerializer(read_only=True)
    kebangsaan = KebangsaanSerializer(read_only=True)
    status_perkawinan = StatusperkawinanSerializer(read_only=True)
    agama = AgamaSerializer(read_only=True)
    etnis = EtnisSerializer(read_only=True)
    membership = MembershipSerializer(read_only=True)
    negara = NegaraSerializer(read_only=True)
    provinsi = ProvinsiSerializer(read_only=True)
    kabupaten = KabupatenSerializer(read_only=True)
    kecamatan = KecamatanSerializer(read_only=True)
    kelurahan = KelurahanSerializer(read_only=True)
    jenis_kelamin_pj = JeniskelaminSerializer(read_only=True)
    pekerjaan_pj = PekerjaanSerializer(read_only=True)

    # === Write-only ID fields (sumber relasi FK) ===
    pekerjaan_id = serializers.PrimaryKeyRelatedField(queryset=Pekerjaan.objects.all(), source='pekerjaan', write_only=True)
    pendidikan_id = serializers.PrimaryKeyRelatedField(queryset=Pendidikan.objects.all(), source='pendidikan', write_only=True)
    golongan_darah_id = serializers.PrimaryKeyRelatedField(queryset=Golongan_darah.objects.all(), source='golongan_darah', write_only=True)
    jenis_kelamin_id = serializers.PrimaryKeyRelatedField(queryset=Jenis_kelamin.objects.all(), source='jenis_kelamin', write_only=True)
    kebangsaan_id = serializers.PrimaryKeyRelatedField(queryset=Kebangsaan.objects.all(), source='kebangsaan', write_only=True)
    status_perkawinan_id = serializers.PrimaryKeyRelatedField(queryset=Status_perkawinan.objects.all(), source='status_perkawinan', write_only=True)
    agama_id = serializers.PrimaryKeyRelatedField(queryset=Agama.objects.all(), source='agama', write_only=True)
    etnis_id = serializers.PrimaryKeyRelatedField(queryset=Etnis.objects.all(), source='etnis', write_only=True)
    membership_id = serializers.PrimaryKeyRelatedField(queryset=Membership.objects.all(), source='membership', write_only=True)
    negara_id = serializers.PrimaryKeyRelatedField(queryset=Negara.objects.all(), source='negara', write_only=True)
    provinsi_id = serializers.PrimaryKeyRelatedField(queryset=Provinsi.objects.all(), source='provinsi', write_only=True)
    kabupaten_id = serializers.PrimaryKeyRelatedField(queryset=Kabupaten.objects.all(), source='kabupaten', write_only=True)
    kecamatan_id = serializers.PrimaryKeyRelatedField(queryset=Kecamatan.objects.all(), source='kecamatan', write_only=True)
    kelurahan_id = serializers.PrimaryKeyRelatedField(queryset=Kelurahan.objects.all(), source='kelurahan', write_only=True)
    jenis_kelamin_pj_id = serializers.PrimaryKeyRelatedField(queryset=Jenis_kelamin.objects.all(), source='jenis_kelamin_pj', write_only=True)
    pekerjaan_pj_id = serializers.PrimaryKeyRelatedField(queryset=Pekerjaan.objects.all(), source='pekerjaan_pj', write_only=True)

    class Meta:
        model = PendaftaranPasien
        fields = [
            # Identitas Pasien
            'id', 'no_rekam_medis', 'nama', 'nik', 'tempat_lahir', 'tanggal_lahir',
            'jenis_kelamin', 'jenis_kelamin_id',
            'kebangsaan', 'kebangsaan_id',
            'no_hp',
            'membership', 'membership_id',
            'agama', 'agama_id',
            'status_perkawinan', 'status_perkawinan_id',
            'golongan_darah', 'golongan_darah_id',
            'pendidikan', 'pendidikan_id',
            'pekerjaan', 'pekerjaan_id',
            'etnis', 'etnis_id',
            'negara', 'negara_id',
            'email',

            # Alamat dan Kontak Darurat
            'rt', 'rw', 'kode_pos',
            'provinsi', 'provinsi_id',
            'kabupaten', 'kabupaten_id',
            'kecamatan', 'kecamatan_id',
            'kelurahan', 'kelurahan_id',
            'alamat_lengkap',
            'no_telp_rumah',
            'nama_ayah', 'nama_ibu', 'nama_suami_istri',

            # Penanggung Jawab
            'nama_pj', 'hubungan_pj', 'no_hp_pj',
            'jenis_kelamin_pj', 'jenis_kelamin_pj_id',
            'umur_pj',
            'pekerjaan_pj', 'pekerjaan_pj_id',
            'bahasa_seharihari',

            # Waktu
            'created_at',
        ]
        read_only_fields = ['no_rekam_medis', 'created_at']
