from rest_framework import viewsets
from .models import (
    Pekerjaan, Pendidikan, Golongan_darah, Jenis_kelamin, Kebangsaan,
    Status_perkawinan, Agama, Etnis, Membership, Negara,
    Provinsi, Kabupaten, Kecamatan, Kelurahan
)
from .serializers import (
    PekerjaanSerializer, PendidikanSerializer, GolongandarahSerializer,
    JeniskelaminSerializer, KebangsaanSerializer, StatusperkawinanSerializer,
    AgamaSerializer, EtnisSerializer, MembershipSerializer, NegaraSerializer,
    ProvinsiSerializer, KabupatenSerializer, KecamatanSerializer, KelurahanSerializer
)


class PekerjaanViewSet(viewsets.ModelViewSet):
    queryset = Pekerjaan.objects.all()
    serializer_class = PekerjaanSerializer


class PendidikanViewSet(viewsets.ModelViewSet):
    queryset = Pendidikan.objects.all()
    serializer_class = PendidikanSerializer


class GolongandarahViewset(viewsets.ModelViewSet):
    queryset = Golongan_darah.objects.all()
    serializer_class = GolongandarahSerializer


class JeniskelaminViewset(viewsets.ModelViewSet):
    queryset = Jenis_kelamin.objects.all()
    serializer_class = JeniskelaminSerializer


class KebangsaanViewset(viewsets.ModelViewSet):
    queryset = Kebangsaan.objects.all()
    serializer_class = KebangsaanSerializer


class StatusperkawinanViewset(viewsets.ModelViewSet):
    queryset = Status_perkawinan.objects.all()
    serializer_class = StatusperkawinanSerializer


class AgamaViewset(viewsets.ModelViewSet):
    queryset = Agama.objects.all()
    serializer_class = AgamaSerializer


class EtnisViewset(viewsets.ModelViewSet):
    queryset = Etnis.objects.all()
    serializer_class = EtnisSerializer


class MembershipViewset(viewsets.ModelViewSet):
    queryset = Membership.objects.all()
    serializer_class = MembershipSerializer


class NegaraViewset(viewsets.ModelViewSet):
    queryset = Negara.objects.all()
    serializer_class = NegaraSerializer


class ProvinsiViewSet(viewsets.ModelViewSet):
    queryset = Provinsi.objects.all()
    serializer_class = ProvinsiSerializer
class KabupatenViewSet(viewsets.ModelViewSet):
    serializer_class = KabupatenSerializer

    def get_queryset(self):
        provinsi_id = self.request.query_params.get('provinsi_id')
        if provinsi_id:
            return Kabupaten.objects.filter(provinsi_id=provinsi_id)
        return Kabupaten.objects.all()  # untuk master data


class KecamatanViewSet(viewsets.ModelViewSet):
    serializer_class = KecamatanSerializer

    def get_queryset(self):
        kabupaten_id = self.request.query_params.get('kabupaten_id')
        if kabupaten_id:
            return Kecamatan.objects.filter(kabupaten_id=kabupaten_id)
        return Kecamatan.objects.all()  # untuk master data


class KelurahanViewSet(viewsets.ModelViewSet):
    serializer_class = KelurahanSerializer

    def get_queryset(self):
        kecamatan_id = self.request.query_params.get('kecamatan_id')
        if kecamatan_id:
            return Kelurahan.objects.filter(kecamatan_id=kecamatan_id)
        return Kelurahan.objects.all()  # untuk master data



# class KabupatenViewSet(viewsets.ModelViewSet):
#     queryset = Kabupaten.objects.all()
#     serializer_class = KabupatenSerializer


# class KecamatanViewSet(viewsets.ModelViewSet):
#     queryset = Kecamatan.objects.all()
#     serializer_class = KecamatanSerializer


# class KelurahanViewSet(viewsets.ModelViewSet):
#     queryset = Kelurahan.objects.all()
#     serializer_class = KelurahanSerializer
