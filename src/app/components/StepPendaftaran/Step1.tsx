"use client";

import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  SimpleGrid,
  GridItem,
  InputGroup,
  InputLeftAddon,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import axios from "axios";

type OptionItem = {
  id: number;
  nama: string;
  kode: string;
};

type Step1Props = {
  data: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onNext: () => void;
};

export default function Step1({ data, onChange, onNext }: Step1Props) {
  const [pekerjaanList, setPekerjaanList] = useState<OptionItem[]>([]);
  const [pendidikanList, setPendidikanList] = useState<OptionItem[]>([]);
  const [golongandarahList, setGolonganDarahList] = useState<OptionItem[]>([]);
  const [jeniskelaminList, setJeniskelaminList] = useState<OptionItem[]>([]);
  const [statusPerwinanList, setStatusPerwinanList] = useState<OptionItem[]>([]);
  const [kebangsaanList, setKebangsaanList] = useState<OptionItem[]>([]);
  const [agamaList, setAgamaList] = useState<OptionItem[]>([]);
  const [etnisList, setEtnisList] = useState<OptionItem[]>([]);
  const [membershipList, setMembershipList] = useState<OptionItem[]>([]);
  const [negaraList, setNegaraList] = useState<OptionItem[]>([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/master/pekerjaan/").then(res => setPekerjaanList(res.data));
    axios.get("http://localhost:8000/api/master/pendidikan/").then(res => setPendidikanList(res.data));
    axios.get("http://localhost:8000/api/master/golongan_darah/").then(res => setGolonganDarahList(res.data));
    axios.get("http://localhost:8000/api/master/jenis_kelamin/").then(res => setJeniskelaminList(res.data));
    axios.get("http://localhost:8000/api/master/status_perkawinan/").then(res => setStatusPerwinanList(res.data));
    axios.get("http://localhost:8000/api/master/kebangsaan/").then(res => setKebangsaanList(res.data));
    axios.get("http://localhost:8000/api/master/agama/").then(res => setAgamaList(res.data));
    axios.get("http://localhost:8000/api/master/etnis/").then(res => setEtnisList(res.data));
    axios.get("http://localhost:8000/api/master/membership/").then(res => setMembershipList(res.data));
    axios.get("http://localhost:8000/api/master/negara/").then(res => setNegaraList(res.data));
  }, []);

  const isWNA = data.kebangsaan_nama?.toUpperCase() === "WNA";
  const handleNext = () => {
    const fullPhone = `${data.kode_negara}${data.no_hp}`;
    onChange({ target: { name: "no_hp", value: fullPhone } } as any);
    onNext(); // lanjut ke step berikutnya
  };

  const renderSelect = (
    label: string,
    name: string,
    value: any,
    list: OptionItem[],
    extraChange?: (selected?: OptionItem) => void
  ) => (
    <FormControl>
      <FormLabel>{label}</FormLabel>
      <Select
        name={name}
        value={value}
        onChange={(e) => {
          const selected = list.find((p) => p.id === +e.target.value);
          onChange(e);
          if (extraChange) {
            extraChange(selected);
          }
        }}
        placeholder="Pilih"
      >
        {list.map((item) => (
          <option key={item.id} value={item.id}>
            {item.nama}
          </option>
        ))}
      </Select>
    </FormControl>
  );

  return (
    <Box>
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
        {renderSelect("Kebangsaan", "kebangsaan_id", data.kebangsaan_id, kebangsaanList, (selected) => {
          const kebangsaanNama = selected?.nama || "";
          onChange({ target: { name: "kebangsaan_nama", value: kebangsaanNama } } as any);

          if (kebangsaanNama.toUpperCase() === "WNI") {
            const indonesia = negaraList.find((n) => n.nama.toLowerCase() === "indonesia");
            if (indonesia) {
              onChange({ target: { name: "negara_id", value: indonesia.id } } as any);
              onChange({ target: { name: "negara_nama", value: indonesia.nama } } as any);
              onChange({ target: { name: "kode_negara", value: indonesia.kode } } as any);
            }
          }
        })}

        <FormControl isRequired>
          <FormLabel>Nama Lengkap</FormLabel>
          <Input name="nama" value={data.nama} onChange={onChange} />
        </FormControl>

        <FormControl isRequired>
          <FormLabel>{isWNA ? "Passport" : "NIK"}</FormLabel>
          <Input name="nik" value={data.nik} onChange={onChange} />
        </FormControl>

        {/* <FormControl>
          <FormLabel>No. KK</FormLabel>
          <Input name="no_kk" value={data.no_kk} onChange={onChange} />
        </FormControl> */}

        <FormControl>
          <FormLabel>Tempat Lahir</FormLabel>
          <Input name="tempat_lahir" value={data.tempat_lahir} onChange={onChange} />
        </FormControl>

        <FormControl>
          <FormLabel>Tanggal Lahir</FormLabel>
          <Input type="date" name="tanggal_lahir" value={data.tanggal_lahir} onChange={onChange} />
        </FormControl>
        {renderSelect("Jenis Kelamin", "jenis_kelamin_id", data.jenis_kelamin_id, jeniskelaminList, (selected) =>
          onChange({ target: { name: "jenis_kelamin_nama", value: selected?.nama || "" } } as any)
        )}
         <FormControl>
          <FormLabel>Email</FormLabel>
          <Input name="email" value={data.email} onChange={onChange} />
        </FormControl>

        {renderSelect("Membership", "membership_id", data.membership_id, membershipList, (selected) =>
          onChange({ target: { name: "membership_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Negara", "negara_id", data.negara_id, negaraList, (selected) => {
          onChange({ target: { name: "negara_nama", value: selected?.nama || "" } } as any);
          onChange({ target: { name: "kode_negara", value: selected?.kode || "" } } as any); // << tambahkan ini
        })}

        <FormControl>
          <FormLabel>No. Handphone</FormLabel>
          <InputGroup>
            <InputLeftAddon children={data.kode_negara || "+62"} />
            <Input name="no_hp" value={data.no_hp} onChange={onChange} />
          </InputGroup>
        </FormControl>

        {renderSelect("Golongan Darah", "golongan_darah_id", data.golongan_darah_id, golongandarahList, (selected) =>
          onChange({ target: { name: "golongan_darah_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Status Perkawinan", "status_perkawinan_id", data.status_perkawinan_id, statusPerwinanList, (selected) =>
          onChange({ target: { name: "status_perkawinan_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Pendidikan Terakhir", "pendidikan_id", data.pendidikan_id, pendidikanList, (selected) =>
          onChange({ target: { name: "pendidikan_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Pekerjaan", "pekerjaan_id", data.pekerjaan_id, pekerjaanList, (selected) =>
          onChange({ target: { name: "pekerjaan_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Agama", "agama_id", data.agama_id, agamaList, (selected) =>
          onChange({ target: { name: "agama_nama", value: selected?.nama || "" } } as any)
        )}

        {renderSelect("Etnis", "etnis_id", data.etnis_id, etnisList, (selected) =>
          onChange({ target: { name: "etnis_nama", value: selected?.nama || "" } } as any)
        )}
      </SimpleGrid>

      <Button mt={6} colorScheme="blue" onClick={handleNext}>
        Selanjutnya
      </Button>
    </Box>
  );
}
