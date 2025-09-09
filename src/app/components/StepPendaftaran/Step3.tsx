"use client";

import {
  Box, Button, FormControl, FormLabel, Input, VStack
} from "@chakra-ui/react";

export default function Step3({ data, onChange, onNext, onBack }: any) {
  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Nama Kontak Darurat</FormLabel>
          <Input name="nama_kontak_darurat" value={data.nama_kontak_darurat} onChange={onChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Hubungan</FormLabel>
          <Input name="hubungan_kontak_darurat" value={data.hubungan_kontak_darurat} onChange={onChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>No. HP</FormLabel>
          <Input name="no_hp_kontak_darurat" value={data.no_hp_kontak_darurat} onChange={onChange} />
        </FormControl>

        <Box w="full" display="flex" justifyContent="space-between" pt={4}>
          <Button onClick={onBack} colorScheme="gray">Sebelumnya</Button>
          <Button onClick={onNext} colorScheme="blue">Selanjutnya</Button>
        </Box>
      </VStack>
    </Box>
  );
}
