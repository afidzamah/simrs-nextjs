from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.decorators import api_view
from .models import Antrian
from .serializers import AntrianSerializer
from django.utils.timezone import now

class AmbilAntrianView(APIView):
    def post(self, request):
        jenis = request.data.get('jenis')
        if jenis not in ['A', 'B']:
            return Response({'error': 'Jenis tidak valid'}, status=400)

        today = now().date()
        prefix = jenis

        last_antrian = Antrian.objects.filter(
            jenis=jenis,
            waktu_datang__date=today
        ).order_by('-nomor').first()

        if last_antrian:
            last_num = int(last_antrian.nomor[1:])
        else:
            last_num = 0

        new_num = last_num + 1
        nomor_baru = f"{prefix}{new_num:03}"

        antrian = Antrian.objects.create(
            nomor=nomor_baru,
            jenis=jenis
        )

        return Response(AntrianSerializer(antrian).data, status=status.HTTP_201_CREATED)

class DisplayAntrianView(ListAPIView):
    serializer_class = AntrianSerializer

    def get_queryset(self):
        jenis = self.request.query_params.get("jenis")
        today = now().date()
        queryset = Antrian.objects.filter(
            waktu_datang__date=today,
            status__in=["menunggu", "dipanggil"]
        )
        if jenis in ["A", "B"]:
            queryset = queryset.filter(jenis=jenis)
        return queryset.order_by("waktu_datang")


# 👇 FUNGSI2 DIBAWAH INI HARUS DI LUAR CLASS
@api_view(['POST'])
def panggil_antrian(request):
    jenis = request.data.get('jenis')
    if jenis not in ['A', 'B']:
        return Response({'error': 'Jenis tidak valid'}, status=400)

    today = now().date()
    sedang_dipanggil = Antrian.objects.filter(
        jenis=jenis,
        status='dipanggil',
        waktu_datang__date=today
    ).first()

    if sedang_dipanggil:
        return Response(AntrianSerializer(sedang_dipanggil).data)

    berikutnya = Antrian.objects.filter(
        jenis=jenis,
        status='menunggu',
        waktu_datang__date=today
    ).order_by('waktu_datang').first()

    if not berikutnya:
        return Response({'message': 'Tidak ada antrian menunggu'}, status=404)

    berikutnya.panggil(request.user if request.user.is_authenticated else None)
    return Response(AntrianSerializer(berikutnya).data)


@api_view(['POST'])
def lewati_antrian(request):
    jenis = request.data.get('jenis')
    today = now().date()

    dipanggil = Antrian.objects.filter(
        jenis=jenis,
        status='dipanggil',
        waktu_datang__date=today
    ).first()

    if not dipanggil:
        return Response({'message': 'Tidak ada antrian yang sedang dipanggil'}, status=404)

    dipanggil.lewati()
    return Response({'message': f'{dipanggil.nomor} dilewati'})


@api_view(['POST'])
def selesai_antrian(request):
    jenis = request.data.get('jenis')
    today = now().date()

    dipanggil = Antrian.objects.filter(
        jenis=jenis,
        status='dipanggil',
        waktu_datang__date=today
    ).first()

    if not dipanggil:
        return Response({'message': 'Tidak ada antrian yang sedang dipanggil'}, status=404)

    dipanggil.selesai()
    return Response({'message': f'{dipanggil.nomor} selesai'})
