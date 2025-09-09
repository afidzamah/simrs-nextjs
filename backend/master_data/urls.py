from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    PekerjaanViewSet,
    PendidikanViewSet,
    GolongandarahViewset,
    JeniskelaminViewset,
    KebangsaanViewset,
    StatusperkawinanViewset,
    AgamaViewset,
    EtnisViewset,
    MembershipViewset,
    NegaraViewset,
    ProvinsiViewSet,
    KabupatenViewSet,
    KecamatanViewSet,
    KelurahanViewSet,
)

router = DefaultRouter()

# Master dasar
router.register(r'pekerjaan', PekerjaanViewSet, basename='pekerjaan')
router.register(r'pendidikan', PendidikanViewSet, basename='pendidikan')
router.register(r'golongan_darah', GolongandarahViewset, basename='golongan_darah')
router.register(r'jenis_kelamin', JeniskelaminViewset, basename='jenis_kelamin')
router.register(r'kebangsaan', KebangsaanViewset, basename='kebangsaan')
router.register(r'status_perkawinan', StatusperkawinanViewset, basename='status_perkawinan')
router.register(r'agama', AgamaViewset, basename='agama')
router.register(r'etnis', EtnisViewset, basename='etnis')
router.register(r'membership', MembershipViewset, basename='membership')

# Master wilayah
router.register(r'negara', NegaraViewset, basename='negara')
router.register(r'provinsi', ProvinsiViewSet, basename='provinsi')
router.register(r'kabupaten', KabupatenViewSet, basename='kabupaten')
router.register(r'kecamatan', KecamatanViewSet, basename='kecamatan')
router.register(r'kelurahan', KelurahanViewSet, basename='kelurahan')

urlpatterns = [
    path('', include(router.urls)),
]
