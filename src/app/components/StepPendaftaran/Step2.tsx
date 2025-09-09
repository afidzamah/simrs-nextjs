// STEP 2 - Form Alamat
"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  VStack,
  Heading,
  Select,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import axios from "axios";

interface Wilayah {
  id: number;
  nama: string;
}

const wilayahAPI = {
  provinsi: () => axios.get("http://localhost:8000/api/master/provinsi/"),
  kabupaten: (provinsiId: number) =>
    axios.get(`http://localhost:8000/api/master/kabupaten/?provinsi_id=${provinsiId}`),
  kecamatan: (kabupatenId: number) =>
    axios.get(`http://localhost:8000/api/master/kecamatan/?kabupaten_id=${kabupatenId}`),
  kelurahan: (kecamatanId: number) =>
    axios.get(`http://localhost:8000/api/master/kelurahan/?kecamatan_id=${kecamatanId}`),
};

export default function Step2({ data, onChange, onNext, onBack }: any) {
  const [provinsiList, setProvinsiList] = useState<Wilayah[]>([]);
  const [kabupatenList, setKabupatenList] = useState<Wilayah[]>([]);
  const [kecamatanList, setKecamatanList] = useState<Wilayah[]>([]);
  const [kelurahanList, setKelurahanList] = useState<Wilayah[]>([]);

  useEffect(() => {
    wilayahAPI.provinsi().then((res) => setProvinsiList(res.data));
  }, []);

  useEffect(() => {
    if (data.provinsi_id) {
      wilayahAPI.kabupaten(data.provinsi_id).then((res) => setKabupatenList(res.data));
    } else {
      setKabupatenList([]);
      setKecamatanList([]);
      setKelurahanList([]);
    }
  }, [data.provinsi_id]);

  useEffect(() => {
    if (data.kabupaten_id) {
      wilayahAPI.kecamatan(data.kabupaten_id).then((res) => setKecamatanList(res.data));
    } else {
      setKecamatanList([]);
      setKelurahanList([]);
    }
  }, [data.kabupaten_id]);

  useEffect(() => {
    if (data.kecamatan_id) {
      wilayahAPI.kelurahan(data.kecamatan_id).then((res) => setKelurahanList(res.data));
    } else {
      setKelurahanList([]);
    }
  }, [data.kecamatan_id]);

  const handleWilayahChange = (
    e: React.ChangeEvent<HTMLSelectElement>,
    list: Wilayah[],
    idField: string,
    nameField: string
  ) => {
    const selected = list.find((item) => item.id === parseInt(e.target.value));
    onChange({ target: { name: idField, value: e.target.value } });
    onChange({ target: { name: nameField, value: selected?.nama || "" } });
  };

  return (
    <Box mt={8}>
      <Heading size="md" mb={6}>Alamat Domisili</Heading>
      <VStack spacing={5}>
        <FormControl isRequired>
          <FormLabel>Alamat Lengkap</FormLabel>
          <Input name="alamat_lengkap" value={data.alamat_lengkap} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>RT</FormLabel>
          <Input name="rt" value={data.rt} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>RW</FormLabel>
          <Input name="rw" value={data.rw} onChange={onChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Provinsi</FormLabel>
          <Select
            name="provinsi_id"
            value={data.provinsi_id || ""}
            onChange={(e) => handleWilayahChange(e, provinsiList, "provinsi_id", "provinsi")}
          >
            <option value="">Pilih Provinsi</option>
            {provinsiList.map((prov) => (
              <option key={prov.id} value={prov.id}>{prov.nama}</option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Kabupaten/Kota</FormLabel>
          <Select
            name="kabupaten_id"
            value={data.kabupaten_id || ""}
            onChange={(e) => handleWilayahChange(e, kabupatenList, "kabupaten_id", "kabupaten")}
          >
            <option value="">Pilih Kabupaten</option>
            {kabupatenList.map((kab) => (
              <option key={kab.id} value={kab.id}>{kab.nama}</option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Kecamatan</FormLabel>
          <Select
            name="kecamatan_id"
            value={data.kecamatan_id || ""}
            onChange={(e) => handleWilayahChange(e, kecamatanList, "kecamatan_id", "kecamatan")}
          >
            <option value="">Pilih Kecamatan</option>
            {kecamatanList.map((kec) => (
              <option key={kec.id} value={kec.id}>{kec.nama}</option>
            ))}
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Kelurahan</FormLabel>
          <Select
            name="kelurahan_id"
            value={data.kelurahan_id || ""}
            onChange={(e) => handleWilayahChange(e, kelurahanList, "kelurahan_id", "kelurahan")}
          >
            <option value="">Pilih Kelurahan</option>
            {kelurahanList.map((kel) => (
              <option key={kel.id} value={kel.id}>{kel.nama}</option>
            ))}
          </Select>
        </FormControl>
        <FormControl>
          <FormLabel></FormLabel>
          <Input name="kode_pos" value={data.kode_pos} onChange={onChange} />
        </FormControl>

        <FormControl>
          <FormLabel>No Telp Rumah</FormLabel>
          <Input name="no_telp_rumah" value={data.no_telp_rumah} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Nama Ayah</FormLabel>
          <Input name="nama_ayah" value={data.nama_ayah} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Nama Ibu</FormLabel>
          <Input name="nama_ibu" value={data.nama_ibu} onChange={onChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Nama Suami/Istri</FormLabel>
          <Input name="nama_suami_istri" value={data.nama_suami_istri} onChange={onChange} />
        </FormControl>

        <Box w="full" display="flex" justifyContent="space-between" pt={4}>
          <Button onClick={onBack} colorScheme="gray">Sebelumnya</Button>
          <Button onClick={onNext} colorScheme="blue">Selanjutnya</Button>
        </Box>
      </VStack>
    </Box>
  );
}
