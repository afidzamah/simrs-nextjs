"use client";

import {
  Box, Button, FormControl, FormLabel, Input, Textarea, VStack
} from "@chakra-ui/react";

export default function Step6({  data, onChange, onNext, onBack  }: any) {
  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <FormControl>
          <FormLabel>Dokter</FormLabel>
          <Input name="dokter" value={data.dokter} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Rujukan Dari</FormLabel>
          <Input name="rujukan_dari" value={data.rujukan_dari} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Keluhan</FormLabel>
          <Textarea name="keluhan" value={data.keluhan} onChange={onChange} />
        </FormControl>

        <Box w="full" display="flex" justifyContent="space-between" pt={4}>
          <Button onClick={onBack} colorScheme="gray">Sebelumnya</Button>
          <Button onClick={onNext} colorScheme="blue">Selanjutnya</Button>
        </Box>
      </VStack>
    </Box>
  );
}
