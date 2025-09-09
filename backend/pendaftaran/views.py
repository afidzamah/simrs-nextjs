from rest_framework.generics import CreateAPIView, ListAPIView, RetrieveUpdateAPIView
from .models import PendaftaranPasien
from .serializers import PendaftaranPasienSerializer

class PendaftaranPasienCreateAPIView(CreateAPIView):
    queryset = PendaftaranPasien.objects.all()
    serializer_class = PendaftaranPasienSerializer

class PendaftaranPasienListAPIView(ListAPIView):
    queryset = PendaftaranPasien.objects.all()
    serializer_class = PendaftaranPasienSerializer
class PendaftaranPasienDetailAPIView(RetrieveUpdateAPIView):
    queryset = PendaftaranPasien.objects.all()
    serializer_class = PendaftaranPasienSerializer

