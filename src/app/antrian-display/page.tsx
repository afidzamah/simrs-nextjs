"use client";

import { Box, Heading, Text, SimpleGrid } from "@chakra-ui/react";
import { useEffect, useState, useRef } from "react";
import axios from "axios";

interface Antrian {
  id: number;
  nomor: string;
  jenis: string;
  status: string;
  waktu_datang: string;
}

export default function DisplayAntrian() {
  const [antrianA, setAntrianA] = useState<Antrian | null>(null);
  const [antrianB, setAntrianB] = useState<Antrian | null>(null);
  const lastNomorA = useRef<string | null>(null);
  const lastNomorB = useRef<string | null>(null);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "id-ID"; // Bahasa Indonesia
    utterance.rate = 0.9;     // Kecepatan bicara
    window.speechSynthesis.speak(utterance);
  };

  const fetchAntrian = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/antrian/display/");
      const data: Antrian[] = res.data;

      const aktifA = [...data]
        .filter((item) => item.status === "dipanggil" && item.jenis === "A")
        .sort(
          (a, b) =>
            new Date(b.waktu_datang).getTime() - new Date(a.waktu_datang).getTime()
        )[0];

      const aktifB = [...data]
        .filter((item) => item.status === "dipanggil" && item.jenis === "B")
        .sort(
          (a, b) =>
            new Date(b.waktu_datang).getTime() - new Date(a.waktu_datang).getTime()
        )[0];

      // Deteksi perubahan antrian A
      if (aktifA?.nomor && aktifA.nomor !== lastNomorA.current) {
        speak(`Nomor antrian ${formatForSpeech(aktifA.nomor)}, silakan ke loket`);
        lastNomorA.current = aktifA.nomor;
      }

      // Deteksi perubahan antrian B
      if (aktifB?.nomor && aktifB.nomor !== lastNomorB.current) {
        speak(`Nomor antrian ${formatForSpeech(aktifB.nomor)}, silakan ke loket`);
        lastNomorB.current = aktifB.nomor;
      }

      setAntrianA(aktifA || null);
      setAntrianB(aktifB || null);
    } catch (error) {
      console.error("Gagal mengambil antrian terbaru", error);
    }
  };

  // Format teks suara: A001 -> "A 0 0 1"
  const formatForSpeech = (nomor: string) => {
    return nomor.split("").join(" ");
  };

  useEffect(() => {
    fetchAntrian();
    const interval = setInterval(fetchAntrian, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box textAlign="center" p={10} bg="black" color="white" minH="100vh">
      <Heading size="2xl" mb={10}>
        Display Antrian Loket
      </Heading>

      <SimpleGrid columns={[1, 2]} spacing={10}>
        {/* Jalur A */}
        <Box border="2px solid" borderColor="green.300" borderRadius="xl" p={8}>
          <Heading size="lg" mb={4} color="green.300">
            Jalur A - Tunai
          </Heading>
          <Text fontSize="8xl" fontWeight="bold" color="green.300">
            {antrianA?.nomor || "--"}
          </Text>
          <Text fontSize="2xl">
            {antrianA ? "Sedang Dipanggil" : "Menunggu antrian..."}
          </Text>
        </Box>

        {/* Jalur B */}
        <Box border="2px solid" borderColor="blue.300" borderRadius="xl" p={8}>
          <Heading size="lg" mb={4} color="blue.300">
            Jalur B - Asuransi
          </Heading>
          <Text fontSize="8xl" fontWeight="bold" color="blue.300">
            {antrianB?.nomor || "--"}
          </Text>
          <Text fontSize="2xl">
            {antrianB ? "Sedang Dipanggil" : "Menunggu antrian..."}
          </Text>
        </Box>
      </SimpleGrid>
    </Box>
  );
}
