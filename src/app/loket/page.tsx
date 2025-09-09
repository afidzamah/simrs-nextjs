"use client";

import {
  Box,
  Button,
  Heading,
  VStack,
  Text,
  useToast,
  Select,
} from "@chakra-ui/react";
import { useState } from "react";
import axios from "axios";

export default function LoketDashboard() {
  const [currentAntrian, setCurrentAntrian] = useState<any>(null);
  const [selectedJenis, setSelectedJenis] = useState("A");
  const toast = useToast();

  const handleAction = async (action: "panggil" | "lewati" | "selesai") => {
    try {
      const res = await axios.post(
        `http://localhost:8000/api/antrian/loket/${action}/`,
        {
          jenis: selectedJenis,
        }
      );
      console.log("Data antrian:", res.data);
      setCurrentAntrian(res.data);
      toast({
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} antrian berhasil.`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: `Gagal ${action} antrian.`,
        description:
          (error as any)?.response?.data?.message || "Terjadi kesalahan.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box p={6}>
      <Heading size="lg" mb={4}>
        Dashboard Petugas Loket
      </Heading>

      <Box mb={4}>
        <Text fontWeight="bold">Pilih Jenis Antrian:</Text>
        <Select
          value={selectedJenis}
          onChange={(e) => setSelectedJenis(e.target.value)}
          maxW="200px"
          mt={2}
        >
          <option value="A">Tunai (A)</option>
          <option value="B">Asuransi (B)</option>
          {/* Tambah opsi jika ada jenis lain */}
        </Select>
      </Box>

      {currentAntrian ? (
        <Box mb={6}>
          <Text fontSize="2xl" fontWeight="bold">
            Nomor Antrian: {currentAntrian.nomor}
          </Text>
          <Text>Jalur: {currentAntrian.jalur}</Text>
          <Text>Status: {currentAntrian.status}</Text>
        </Box>
      ) : (
        <Text mb={6}>Belum ada antrian aktif.</Text>
      )}

      <VStack spacing={4}>
        <Button colorScheme="blue" onClick={() => handleAction("panggil")}>
          Panggil Antrian
        </Button>
        <Button colorScheme="orange" onClick={() => handleAction("lewati")}>
          Lewati
        </Button>
        <Button colorScheme="green" onClick={() => handleAction("selesai")}>
          Selesai
        </Button>
      </VStack>
    </Box>
  );
}
