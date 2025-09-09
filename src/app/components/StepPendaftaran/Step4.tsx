"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  VStack,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Step3({ data, onChange, onNext, onBack }: any) {
  const [jenisKelaminList, setJenisKelaminList] = useState([]);
  const [pekerjaanList, setPekerjaanList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/master/jenis_kelamin/")
      .then(res => setJenisKelaminList(res.data));
    axios.get("http://localhost:8000/api/master/pekerjaan/")
      .then(res => setPekerjaanList(res.data));
  }, []);

  return (
    <Box>
      <VStack spacing={4} align="stretch">
        <FormControl isRequired>
          <FormLabel>Nama Penanggung Jawab</FormLabel>
          <Input name="nama_pj" value={data.nama_pj || ""} onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>Hubungan</FormLabel>
          <Input name="hubungan_pj" value={data.hubungan_pj || ""} onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>No. HP Penanggung Jawab</FormLabel>
          <Input name="no_hp_pj" value={data.no_hp_pj || ""} onChange={onChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Jenis Kelamin</FormLabel>
          <Select
            name="jenis_kelamin_pj_id"
            value={data.jenis_kelamin_pj_id || ""}
            onChange={onChange}
            placeholder="Pilih Jenis Kelamin"
          >
            {jenisKelaminList.map((item: any) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Umur Penanggung Jawab</FormLabel>
          <NumberInput min={0} value={data.umur_pj || ""}>
            <NumberInputField name="umur_pj" onChange={onChange} />
          </NumberInput>
        </FormControl>

        <FormControl>
          <FormLabel>Pekerjaan</FormLabel>
          <Select
            name="pekerjaan_pj_id"
            value={data.pekerjaan_pj_id || ""}
            onChange={onChange}
            placeholder="Pilih Pekerjaan"
          >
            {pekerjaanList.map((item: any) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Bahasa Sehari-hari</FormLabel>
          <Input name="bahasa_seharihari" value={data.bahasa_seharihari || ""} onChange={onChange} />
        </FormControl>

        <Box w="full" display="flex" justifyContent="space-between" pt={4}>
          <Button onClick={onBack} colorScheme="gray">
            Sebelumnya
          </Button>
          <Button onClick={onNext} colorScheme="blue">
            Selanjutnya
          </Button>
        </Box>
      </VStack>
    </Box>
  );
}
