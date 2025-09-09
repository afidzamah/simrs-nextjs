"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Radio,
  RadioGroup,
  Select,
  Stack,
  VStack,
  Heading,
} from "@chakra-ui/react";
import { useState } from "react";

export default function PendaftaranPasienForm() {
  const [formData, setFormData] = useState({
    nama: "",
    nik: "",
    jenis_kelamin: "",       // ✅ ubah dari jenisKelamin
    tanggal_lahir: "",       // ✅ ubah dari tanggalLahir
    alamat: "",
    jenis_pasien: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      console.log("Data dikirim:", formData);
      const response = await fetch("http://localhost:8000/api/pendaftaran/simpan/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Gagal menyimpan:", errorData);
        alert("Gagal menyimpan data. Silakan cek konsol.");
        return;
      }

      const data = await response.json();
      console.log("Berhasil disimpan:", data);
      alert("Data berhasil disimpan!");
      // Kosongkan form kalau perlu
      setFormData({
        nama: "",
        nik: "",
        jenis_kelamin: "",
        tanggal_lahir: "",
        alamat: "",
        jenis_pasien: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menyimpan.");
    }
  };


  return (
    <Box maxW="3xl" mx="auto" mt={8} p={6} bg="white" rounded="md" boxShadow="md">
      <Heading size="md" mb={6}>Formulir Pendaftaran Pasien</Heading>
      <form onSubmit={handleSubmit}>
        <VStack spacing={5}>
          <FormControl isRequired>
            <FormLabel>Nama</FormLabel>
            <Input name="nama" value={formData.nama} onChange={handleChange} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>NIK</FormLabel>
            <Input name="nik" value={formData.nik} onChange={handleChange} />
          </FormControl>
          <FormControl>
            <FormLabel>Tanggal Lahir</FormLabel>
            <Input type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} />
          </FormControl>
          <FormControl>
            <FormLabel>Alamat</FormLabel>
            <Input name="alamat" value={formData.alamat} onChange={handleChange} />
          </FormControl>
          <FormControl>
            <FormLabel>Jenis Kelamin</FormLabel>
            <RadioGroup value={formData.jenis_kelamin} onChange={(val) => setFormData(prev => ({ ...prev, jenis_kelamin: val }))}>
              <Stack direction="row">
                <Radio value="Laki-laki">Laki-laki</Radio>
                <Radio value="Perempuan">Perempuan</Radio>
              </Stack>
            </RadioGroup>
          </FormControl>
          <FormControl>
            <FormLabel>Jenis Pasien</FormLabel>
            <Select name="jenis_pasien" value={formData.jenis_pasien} onChange={handleChange} placeholder="Pilih jenis pasien">
              <option value="Umum">Umum</option>
              <option value="BPJS">BPJS</option>
              <option value="Asuransi">Asuransi</option>
            </Select>
          </FormControl>
          <Button type="submit" colorScheme="blue" width="full">Simpan</Button>
        </VStack>
      </form>
    </Box>
  );
}
