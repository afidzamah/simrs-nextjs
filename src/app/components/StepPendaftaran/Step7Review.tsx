"use client";

import {
  Box,
  Button,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  Flex,
  VStack,
  useToast
} from "@chakra-ui/react";
import React from "react";
import axios from "axios";

type Props = {
  data: Record<string, any>;
  onBack: () => void;
  onSubmit: () => void;
};
const formatKey = (key: string) =>
  key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

export default function Step7Review({ data, onBack, onSubmit }: Props) {
  const toast = useToast();

  const handleSubmit = async () => {
    delete data.pendidikan_nama;
    delete data.pekerjaan_nama;
    try {
      await axios.post("http://localhost:8000/api/pendaftaran/", data);
      toast({
        title: "Berhasil mendaftar.",
        description: "Data pasien berhasil disimpan ke server.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      onSubmit(); // Reset form atau redirect
    } catch (error: any) {
      console.error("Submit error:", error);
      toast({
        title: "Gagal mendaftar.",
        description: "Periksa koneksi atau validasi data.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };
  const renderItem = (label: string, value: any) => (
  <Box key={label} p={2} borderWidth="1px" borderRadius="md">
    <Text fontSize="sm" color="gray.500">
      {label}
    </Text>
    <Text fontWeight="medium">{value || "-"}</Text>
  </Box>
);

  const renderSection = (title: string, items: JSX.Element[]) => (
    <Box bg="gray.50" p={6} rounded="md" shadow="sm" w="full">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {title}
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 6 }} spacing={4}>
        {items}
      </SimpleGrid>
    </Box>
  );

  return (
    <Box w="full" py={8} px={{ base: 4, md: 8 }}>
      <Heading as="h3" size="lg" mb={8} textAlign="center">
        Review Data Pendaftaran
      </Heading>

      <VStack spacing={8} align="stretch">
        {/* Informasi Pribadi */}
        {renderSection("Informasi Pribadi", [
          renderItem("Kebangsaan", data.kebangsaan_nama),
          renderItem("Nama Lengkap", data.nama),
          renderItem("No KTP", data.nik),
          renderItem("Tempat Lahir", data.tempat_lahir),
          renderItem("Tanggal Lahir", data.tanggal_lahir),
          renderItem("Jenis Kelamin", data.jenis_kelamin_nama),
          renderItem("Membership", data.membership_nama),
          renderItem("Negara", data.negara_nama),
          renderItem("No HP", data.no_hp),
          renderItem("Status Perkawinan", data.status_perkawinan_nama),
          renderItem("Golongan Darah", data.golongan_darah_nama),
          renderItem("Pekerjaan", data.pekerjaan_nama),
          renderItem("Pendidikan", data.pendidikan_nama),
          renderItem("Agama", data.agama_nama),
          renderItem("Etnis", data.etnis_nama),
          renderItem("Email", data.email)
        ])}

        {/* Data Alamat */}
        {renderSection("Data Alamat", [
          renderItem("Provinsi", data.provinsi),
          renderItem("Kabupaten/Kota", data.kabupaten),
          renderItem("Kecamatan", data.kecamatan),
          renderItem("Kelurahan", data.kelurahan),
          renderItem("Alamat Lengkap", data.alamat_lengkap),
          renderItem("RT", data.rt),
          renderItem("RW", data.rw),
          renderItem("Kode Pos", data.kode_pos),
        ])}



        {/* Penanggung Jawab */}
        {renderSection("Penanggung Jawab", [
          renderItem("Nama Penanggung Jawab", data.nama_pj),
          renderItem("Hubungan", data.hubungan_pj),
          renderItem("No HP", data.no_hp_pj),
          renderItem("Jenis Kelamin", data.jenis_kelamin_pj_nama),
          renderItem("Umur", data.umur_pj),
          renderItem("Pekerjaan", data.pekerjaan_pj_nama),
          renderItem("Bahasa Sehari-hari", data.bahasa_seharihari),
        ])}

        {/* Tombol Navigasi */}
        <Flex justify="flex-end" mt={4}>
          <Stack direction={{ base: "column", md: "row" }} spacing={4}>
            <Button variant="outline" onClick={onBack}>
              Kembali
            </Button>
            <Button colorScheme="blue" onClick={handleSubmit}>
              Kirim Pendaftaran
            </Button>
          </Stack>
        </Flex>
      </VStack>
    </Box>
  );
}
