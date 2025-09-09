"use client";

import { useState } from "react";
import {
  Box, Button, Heading, Radio, RadioGroup, Stack, Text, useToast,
} from "@chakra-ui/react";
import axios from "axios";

export default function AntrianForm() {
  const [jenis, setJenis] = useState("A"); // Default Tunai
  const [nomorAntrian, setNomorAntrian] = useState("");
  const toast = useToast();

  const handleAmbilNomor = async () => {
    try {
      const res = await axios.post("http://localhost:8000/api/antrian/", {
        jenis,
      });
      setNomorAntrian(res.data.nomor); // misal: A001 atau B002
      toast({
        title: "Berhasil",
        description: `Nomor antrian Anda: ${res.data.nomor}`,
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Gagal ambil antrian",
        description: "Silakan coba lagi",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box maxW="md" mx="auto" p={6} mt={10} boxShadow="md" borderRadius="md">
      <Heading mb={4} size="md">Ambil Nomor Antrian</Heading>

      <RadioGroup onChange={setJenis} value={jenis}>
        <Stack direction="row" mb={4}>
          <Radio value="A">Tunai</Radio>
          <Radio value="B">Asuransi</Radio>
        </Stack>
      </RadioGroup>

      <Button colorScheme="blue" onClick={handleAmbilNomor}>
        Ambil Nomor
      </Button>

      {nomorAntrian && (
        <Box mt={6} p={4} border="1px solid" borderColor="gray.300" borderRadius="md">
          <Text fontSize="xl" fontWeight="bold">
            Nomor Antrian Anda:
          </Text>
          <Text fontSize="4xl" color="blue.500">{nomorAntrian}</Text>
        </Box>
      )}
    </Box>
  );
}
