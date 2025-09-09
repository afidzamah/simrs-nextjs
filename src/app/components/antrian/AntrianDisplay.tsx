"use client";

import { Box, Heading, Text, Stack, Select } from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";

type Antrian = {
  id: number;
  nomor: string;
  jenis: string;
  status: string;
  waktu_datang: string;
};

export default function AntrianDisplay() {
  const [antrianList, setAntrianList] = useState<Antrian[]>([]);
  const [jenis, setJenis] = useState<string>("A");

  const fetchAntrian = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/antrian/display/?jenis=${jenis}`);
      setAntrianList(res.data);
    } catch (err) {
      console.error("Gagal mengambil data antrian");
    }
  };

  useEffect(() => {
    fetchAntrian();
    const interval = setInterval(fetchAntrian, 5000); // polling setiap 5 detik
    return () => clearInterval(interval);
  }, [jenis]);

  return (
    <Box p={6}>
      <Heading size="lg" mb={4}>Display Antrian Publik</Heading>

      <Select value={jenis} onChange={(e) => setJenis(e.target.value)} mb={4} maxW="200px">
        <option value="A">Pasien Tunai</option>
        <option value="B">Pasien Asuransi</option>
      </Select>

      <Stack spacing={3}>
        {antrianList.map((item) => (
          <Box
            key={item.id}
            p={4}
            borderWidth="1px"
            borderRadius="md"
            bg={item.status === "dipanggil" ? "green.100" : "gray.100"}
          >
            <Text fontSize="2xl" fontWeight="bold">{item.nomor}</Text>
            <Text>Status: {item.status}</Text>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
