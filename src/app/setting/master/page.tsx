"use client";

import {
  Box,
  Heading,
  SimpleGrid,
  Card,
  CardBody,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormControl,
  FormLabel,
  Input,
  useToast,
  Stack,
  HStack,
  Text,
  Divider,
  Flex,
  Spinner,
  Center,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import { FaUserTie, FaTint, FaGraduationCap, FaUserAlt, FaSearch, FaGlobeAsia, FaIdCardAlt, FaPrayingHands } from "react-icons/fa";
import SidebarNavigation from "../../components/SidebarNavigation";
import { useEffect, useState } from "react"; import {
  InputRightElement,
} from "@chakra-ui/react";
import { SearchIcon, CloseIcon } from "@chakra-ui/icons";
import axios, { AxiosResponse } from 'axios';
import React from "react";

// Tipe
type MasterKey =
  | "pekerjaan"
  | "golonganDarah"
  | "pendidikan"
  | "jenisKelamin"
  | "statusPerkawinan"
  | "kebangsaan"
  | "agama"
  | "etnis"
  | "membership"
  | "negara"
  | "provinsi"
  | "kabupaten"
  | "kecamatan"
  | "kelurahan";


type MasterItem = {
  id: number;
  nama: string;
  kode: string;
  provinsi_id?: number;
  kabupaten_id?: number;
  kecamatan_id?: number;
  kode_pos?: string;
};

type MasterConfig = {
  key: MasterKey;
  title: string;
  icon: React.ReactElement;
  endpoint: string;
  nama: string;
  data: MasterItem[];
  editMode: boolean;
  editId: number | null;
  searchTerm: string;
  kode?: string;
  provinsiId?: number;
  kabupatenId?: number;
  kecamatanId?: number;

};


export default function MasterPage() {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [searchMasterTitle, setSearchMasterTitle] = useState("");

  const disclosures = {
    pekerjaan: useDisclosure(),
    golonganDarah: useDisclosure(),
    pendidikan: useDisclosure(),
    jenisKelamin: useDisclosure(),
    statusPerkawinan: useDisclosure(),
    kebangsaan: useDisclosure(),
    agama: useDisclosure(),
    etnis: useDisclosure(),
    membership: useDisclosure(),
    negara: useDisclosure(),
    provinsi: useDisclosure(),
    kabupaten: useDisclosure(),
    kecamatan: useDisclosure(),
    kelurahan: useDisclosure(),

  };

  const getDisclosure = (key: MasterKey) => disclosures[key];

  const [masterConfigs, setMasterConfigs] = useState<MasterConfig[]>([
    {
      key: "pekerjaan",
      title: "Pekerjaan",
      icon: <FaUserTie />,
      endpoint: "pekerjaan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "golonganDarah",
      title: "Golongan Darah",
      icon: <FaTint />,
      endpoint: "golongan_darah",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "pendidikan",
      title: "Pendidikan",
      icon: <FaGraduationCap />,
      endpoint: "pendidikan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "jenisKelamin",
      title: "Jenis Kelamin",
      icon: <FaUserAlt />,
      endpoint: "jenis_kelamin",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "statusPerkawinan",
      title: "Status Perkawinan",
      icon: <FaUserAlt />,
      endpoint: "status_perkawinan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "kebangsaan",
      title: "Kebangsaan",
      icon: <FaUserAlt />,
      endpoint: "kebangsaan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "agama",
      title: "Agama",
      icon: <FaPrayingHands />,
      endpoint: "agama",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "etnis",
      title: "Etnis",
      icon: < FaGlobeAsia />,
      endpoint: "etnis",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "membership",
      title: "Membership",
      icon: <FaIdCardAlt />,
      endpoint: "membership",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "negara",
      title: "Negara",
      icon: <FaGlobeAsia />,
      endpoint: "negara",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "provinsi",
      title: "Provinsi",
      icon: <FaGlobeAsia />,
      endpoint: "provinsi",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "kabupaten",
      title: "Kabupaten",
      icon: <FaGlobeAsia />,
      endpoint: "kabupaten",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "kecamatan",
      title: "Kecamatan",
      icon: <FaGlobeAsia />,
      endpoint: "kecamatan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },
    {
      key: "kelurahan",
      title: "Kelurahan",
      icon: <FaGlobeAsia />,
      endpoint: "kelurahan",
      nama: "",
      data: [],
      editMode: false,
      editId: null,
      searchTerm: "",
    },


  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const promises = masterConfigs.map(async (cfg) => {
          // const res = await axios.get(`http://localhost:8000/api/master/${cfg.endpoint}/`);
          const res: { data: MasterItem[] } = await axios.get(`http://localhost:8000/api/master/${cfg.endpoint}/`);

          return { ...cfg, data: res.data };
        });
        const updated = await Promise.all(promises);
        setMasterConfigs(updated);
      } catch (err) {
        toast({
          title: "Gagal memuat data",
          status: "error",
          duration: 3000,
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const updateConfig = (key: MasterKey, updates: Partial<MasterConfig>) => {
    setMasterConfigs((prev) =>
      prev.map((item) => (item.key === key ? { ...item, ...updates } : item))
    );
  };

  const handleSave = async (key: MasterKey) => {
    const cfg = masterConfigs.find((c) => c.key === key);
    const disclosure = getDisclosure(key);
    if (!cfg || !cfg.nama) return;

    // Siapkan payload dasar
    const payload: any = { nama: cfg.nama };
    if (cfg.kode) payload.kode_pos = cfg.kode;
    if (cfg.key === "kabupaten" && cfg.provinsiId) {
      payload.provinsi_id = cfg.provinsiId;
    }
    if (cfg.key === "kecamatan" && cfg.kabupatenId) {
      payload.kabupaten_id = cfg.kabupatenId;
    }
    if (cfg.key === "kelurahan" && cfg.kecamatanId) {
      payload.kecamatan_id = cfg.kecamatanId;
    }

    try {
      let res = {} as AxiosResponse<MasterItem>;;
      if (cfg.editMode && cfg.editId !== null) {
        res = await axios.put(
          `http://localhost:8000/api/master/${cfg.endpoint}/${cfg.editId}/`,
          payload
        );
        updateConfig(key, {
          data: cfg.data.map((item) => (item.id === cfg.editId ? res.data : item)),
        });
        toast({ title: `${cfg.title} diupdate`, status: "success", duration: 3000 });
      } else {
        res = await axios.post(
          `http://localhost:8000/api/master/${cfg.endpoint}/`,
          payload
        );
        updateConfig(key, { data: [...cfg.data, res.data] });
        toast({ title: `${cfg.title} ditambahkan`, status: "success", duration: 3000 });
      }

      updateConfig(key, { nama: "", kode: "", provinsiId: undefined, editMode: false, editId: null });
      disclosure.onClose();
    } catch {
      toast({ title: `Gagal menyimpan ${cfg.title}`, status: "error", duration: 3000 });
    }
  };


  const handleEdit = (key: MasterKey, id: number, nama: string, kode?: string, provinsiId?: number, kabupatenId?: number, kecamatanId?: number) => {
    updateConfig(key, { nama, kode, editMode: true, editId: id, provinsiId, kabupatenId, kecamatanId });
    getDisclosure(key).onOpen();
  };


  const handleDelete = async (key: MasterKey, id: number) => {
    const cfg = masterConfigs.find((c) => c.key === key);
    if (!cfg) return;

    try {
      await axios.delete(`http://localhost:8000/api/master/${cfg.endpoint}/${id}/`);
      updateConfig(key, { data: cfg.data.filter((item) => item.id !== id) });
      toast({ title: `${cfg.title} dihapus`, status: "info", duration: 3000 });
    } catch {
      toast({ title: `Gagal menghapus ${cfg.title}`, status: "error", duration: 3000 });
    }
  };

  const filteredMasterConfigs = masterConfigs.filter((cfg) =>
    cfg.title.toLowerCase().includes(searchMasterTitle.toLowerCase())
  );

  if (isLoading) {
    return (
      <Flex minH="100vh" w="100vw" bg="gray.50">
        <SidebarNavigation />
        <Center flex={1}>
          <Spinner size="xl" color="teal.500" />
        </Center>
      </Flex>
    );
  }

  return (
    <Flex minH="100vh" w="100vw" bg="gray.50">
      <SidebarNavigation />
      <Box p={6} flex={1}>
        <Heading mb={4} fontSize="2xl">
          Setting Master Data
        </Heading>

        <InputGroup mb={6} maxW="300px">
          <InputLeftElement pointerEvents="none" children={<FaSearch color="gray.400" />} />
          <Input
            placeholder="Cari jenis master..."
            value={searchMasterTitle}
            onChange={(e) => setSearchMasterTitle(e.target.value)}
            bg="white"
            borderColor="gray.300"
            _focus={{ borderColor: "teal.500", boxShadow: "sm" }}
          />
        </InputGroup>

        <SimpleGrid columns={[1, 2, 3, 4, 5, 6]} spacing={6}>
          {filteredMasterConfigs.map((cfg) => {
            const disclosure = getDisclosure(cfg.key);
            return (
              <Card key={cfg.key} border="1px solid #E2E8F0" _hover={{ shadow: "md" }}>
                <CardBody>
                  <Stack spacing={3}>
                    <HStack justify="space-between">
                      <HStack>
                        {cfg.icon}
                        <Heading size="sm">{cfg.title}</Heading>
                      </HStack>
                      <Text fontSize="xs" bg="gray.100" px={2} py={0.5} borderRadius="md">
                        {cfg.data.length} item
                      </Text>
                    </HStack>
                    <Button size="sm" colorScheme="teal" onClick={disclosure.onOpen}>
                      + Tambah
                    </Button>
                  </Stack>
                </CardBody>
              </Card>
            );
          })}
        </SimpleGrid>

        {masterConfigs.map((cfg) => {
          const disclosure = getDisclosure(cfg.key);
          const filteredData = cfg.data.filter((item) =>
            item.nama.toLowerCase().includes(cfg.searchTerm.toLowerCase())
          );

          return (
            <Modal
              key={cfg.key}
              isOpen={disclosure.isOpen}
              onClose={() => {
                updateConfig(cfg.key, {
                  nama: "",
                  editMode: false,
                  editId: null,
                  provinsiId: undefined,
                  searchTerm: "",
                });
                disclosure.onClose();
              }}
              size="lg"
            >
              <ModalOverlay />
              <ModalContent bg="white">
                <ModalHeader>{cfg.editMode ? `Edit ${cfg.title}` : `Tambah ${cfg.title}`}</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <FormControl mb={6}>
                    <FormLabel fontWeight="bold" color="gray.700" fontSize="md">
                      🔍 Cari {cfg.title}
                    </FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <SearchIcon color="blue.500" boxSize={4} />
                      </InputLeftElement>

                      <Input
                        placeholder={`Cari ${cfg.title}...`}
                        value={cfg.searchTerm}
                        onChange={(e) =>
                          updateConfig(cfg.key, { searchTerm: e.target.value })
                        }
                        bg="gray.100"
                        border="2px solid"
                        borderColor="blue.400"
                        _hover={{ borderColor: "blue.500", bg: "gray.50" }}
                        _focus={{
                          borderColor: "blue.600",
                          boxShadow: "0 0 0 3px rgba(66, 153, 225, 0.5)",
                          bg: "white",
                        }}
                        borderRadius="md"
                        size="md"
                        transition="all 0.2s"
                      />

                      {cfg.searchTerm && (
                        <InputRightElement>
                          <CloseIcon
                            boxSize={3}
                            color="gray.500"
                            cursor="pointer"
                            onClick={() => updateConfig(cfg.key, { searchTerm: "" })}
                          />
                        </InputRightElement>
                      )}
                    </InputGroup>
                  </FormControl>
                  <FormControl mb={4}>
                    <FormLabel>Nama {cfg.title}</FormLabel>
                    <Input
                      value={cfg.nama}
                      onChange={(e) => updateConfig(cfg.key, { nama: e.target.value })}
                      placeholder={`Masukkan nama ${cfg.title}`}
                    />
                  </FormControl>

                  

                  {cfg.key === "negara" && (
                    <FormControl mb={4}>
                      <FormLabel>Kode Negara</FormLabel>
                      <Input
                        placeholder="Contoh: +62"
                        value={(cfg as any).kode || ""}
                        onChange={(e) => updateConfig(cfg.key, { kode: e.target.value })}
                      />
                    </FormControl>
                  )}
                  {cfg.key === "kelurahan" && (
                    <FormControl mb={4}>
                      <FormLabel>Kode Pos</FormLabel>
                      <Input
                        placeholder="Kode Pos"
                        value={(cfg as any).kode || ""}
                        onChange={(e) => updateConfig(cfg.key, { kode: e.target.value })}
                      />
                      <FormLabel>Pilih Kecamatan</FormLabel>
                      <select
                        value={cfg.kecamatanId || ""}
                        onChange={(e) => updateConfig(cfg.key, { kecamatanId: parseInt(e.target.value) })}
                        style={{
                          width: "100%",
                          padding: "8px",
                          borderRadius: "6px",
                          border: "1px solid #CBD5E0",
                        }}
                      >
                        <option value="">-- Pilih kecamatan --</option>
                        {masterConfigs
                          .find((mc) => mc.key === "kecamatan")
                          ?.data.map((prov) => (
                            <option key={prov.id} value={prov.id}>
                              {prov.nama}
                            </option>
                          ))}
                      </select>
                    </FormControl>
                  )}
                  {cfg.key === "kabupaten" && (
                    <FormControl mb={4}>
                      <FormLabel>Pilih Provinsi</FormLabel>
                      <select
                        value={cfg.provinsiId || ""}
                        onChange={(e) => updateConfig(cfg.key, { provinsiId: parseInt(e.target.value) })}
                        style={{
                          width: "100%",
                          padding: "8px",
                          borderRadius: "6px",
                          border: "1px solid #CBD5E0",
                        }}
                      >
                        <option value="">-- Pilih Provinsi --</option>
                        {masterConfigs
                          .find((mc) => mc.key === "provinsi")
                          ?.data.map((prov) => (
                            <option key={prov.id} value={prov.id}>
                              {prov.nama}
                            </option>
                          ))}
                      </select>
                    </FormControl>
                  )}
                  {cfg.key === "kecamatan" && (
                    <FormControl mb={4}>
                      <FormLabel>Pilih Kabutpaten</FormLabel>
                      <select
                        value={cfg.kabupatenId || ""}
                        onChange={(e) => updateConfig(cfg.key, { kabupatenId: parseInt(e.target.value) })}
                        style={{
                          width: "100%",
                          padding: "8px",
                          borderRadius: "6px",
                          border: "1px solid #CBD5E0",
                        }}
                      >
                        <option value="">-- Pilih Kabupaten --</option>
                        {masterConfigs
                          .find((mc) => mc.key === "kabupaten")
                          ?.data.map((prov) => (
                            <option key={prov.id} value={prov.id}>
                              {prov.nama}
                            </option>
                          ))}
                      </select>
                    </FormControl>
                  )}




                  <Divider my={4} />
                  <Text fontWeight="bold" mb={2}>
                    Daftar {cfg.title}
                  </Text>

                  <Stack spacing={2} maxH="300px" overflowY="auto">
                    {filteredData.length > 0 ? (
                      filteredData.map((item) => (
                        <HStack key={item.id} justify="space-between" p={2} _hover={{ bg: "gray.50" }}>
                          <Text fontSize="sm">
                            {item.nama}
                            {(cfg.key === "negara" || cfg.key === "kelurahan") && item.kode ? ` (${item.kode})` : ""}
                          </Text>

                          <HStack spacing={1}>
                            <Button size="xs" colorScheme="yellow" onClick={() => handleEdit(cfg.key, item.id, item.nama, item.kode_pos, item.provinsi_id, item.kabupaten_id, item.kecamatan_id ?? undefined)}>
                              Edit
                            </Button>
                            <Button size="xs" colorScheme="red" onClick={() => handleDelete(cfg.key, item.id)}>
                              Hapus
                            </Button>
                          </HStack>
                        </HStack>
                      ))
                    ) : (
                      <Text fontSize="sm" color="gray.500">
                        Tidak ditemukan
                      </Text>
                    )}
                  </Stack>
                </ModalBody>
                <ModalFooter>
                  <Button colorScheme="teal" mr={3} onClick={() => handleSave(cfg.key)}>
                    {cfg.editMode ? "Update" : "Simpan"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      updateConfig(cfg.key, {
                        nama: "",
                        editId: null,
                        editMode: false,
                        searchTerm: "",
                      });
                      disclosure.onClose();
                    }}
                  >
                    Batal
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          );
        })}
      </Box>
    </Flex>
  );
}
