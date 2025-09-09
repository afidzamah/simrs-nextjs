"use client";

import {
  Box, Button, FormControl, FormLabel, Input, Select, VStack
} from "@chakra-ui/react";

export default function Step5({ data, onChange, onNext, onBack }: any) {
  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Jenis Penjamin</FormLabel>
          <Select name="jenis_penjamin" value={data.jenis_penjamin} onChange={onChange} placeholder="Pilih jenis penjamin">
            <option value="BPJS">BPJS</option>
            <option value="Asuransi">Asuransi</option>
            <option value="Pribadi">Pribadi</option>
            <option value="Lainnya">Lainnya</option>
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel>Nomor Kartu</FormLabel>
          <Input name="nomor_kartu" value={data.nomor_kartu} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Nama Penanggung</FormLabel>
          <Input name="nama_penanggung" value={data.nama_penanggung} onChange={onChange} />
        </FormControl>

        <Box w="full" display="flex" justifyContent="space-between" pt={4}>
          <Button onClick={onBack} colorScheme="gray">Sebelumnya</Button>
          <Button onClick={onNext} colorScheme="blue">Selanjutnya</Button>
        </Box>
      </VStack>
    </Box>
  );
}
