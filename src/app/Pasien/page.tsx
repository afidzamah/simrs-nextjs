"use client"; // Menandakan ini adalah komponen client-side Next.js

import {
    // Import berbagai komponen UI dari Chakra UI
    Box,          // Container layout dasar
    Heading,      // Komponen judul
    Table,        // Komponen tabel
    Thead,        // Header tabel
    Tbody,        // Body tabel
    Tr,           // Baris tabel
    Th,           // Sel header
    Td,           // Sel data
    Spinner,      // Indikator loading
    HStack,       // Layout horizontal
    Button,       // Tombol interaktif
    Text,         // Teks biasa
    Input,        // Input field
    Wrap,         // Layout wrapping
    WrapItem,     // Item dalam wrap
    Stack,        // Layout vertikal
    Card,         // Komponen kartu
    CardBody,     // Body kartu
    Divider,      // Garis pemisah
    useDisclosure,// Hook untuk modal/drawer
    useToast,     // Hook untuk notifikasi toast
    Flex,         // Layout flexbox
} from "@chakra-ui/react";

import DetailPasienModal from "./DetailPasienModal"; // Komponen modal detail pasien
import SidebarNavigation from "../components/SidebarNavigation"; // Komponen sidebar
import { useEffect, useMemo, useState } from "react"; // React hooks
import axios from "axios"; // Library untuk HTTP requests
import {
    // Fungsi-fungsi dari react-table untuk manajemen tabel
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
    SortingState,
    ColumnFiltersState,
    Updater
} from "@tanstack/react-table";
import Link from "next/link"; // Komponen routing Next.js

// Interface untuk tipe data Pasien
interface Pasien {
    id: number;
    no_rekam_medis: string;
    nama: string;
    nik: string;
    tempat_lahir: string;
    tanggal_lahir: string;
    jenis_kelamin?: { id: number; nama: string } | null;
    kebangsaan?: { id: number; nama: string } | null;
    status_perkawinan?: { id: number; nama: string } | null;
    no_hp: string;
    membership?: { id: number; nama: string } | null;
    golongan_darah?: { id: number; nama: string } | null;
    pendidikan?: { id: number; nama: string } | null;
    pekerjaan?: { id: number; nama: string } | null;
    agama?: { id: number; nama: string } | null;
    etnis?: { id: number; nama: string } | null;
    negara?: { id: number; nama: string } | null;
    email: string;

    // Alamat & Kontak Darurat
    rt: string;
    rw: string;
    kode_pos: string;
    provinsi?: { id: number; nama: string } | null;
    kabupaten?: { id: number; nama: string } | null;
    kecamatan?: { id: number; nama: string } | null;
    kelurahan?: { id: number; nama: string } | null;
    alamat_lengkap: string;
    no_telp_rumah: string;
    nama_ayah: string;
    nama_ibu: string;
    nama_suami_istri: string;

    // Penanggung Jawab
    nama_pj: string;
    hubungan_pj: string;
    no_hp_pj: string;
    jenis_kelamin_pj?: { id: number; nama: string } | null;
    umur_pj: number | null;
    pekerjaan_pj?: { id: number; nama: string } | null;
    bahasa_seharihari: string;

    created_at: string;
}


export default function PasienList() {
    // State management
    const [pasien, setPasien] = useState<Pasien[]>([]); // Menyimpan data pasien
    const [loading, setLoading] = useState(true); // Status loading
    const [sorting, setSorting] = useState([]); // State untuk sorting tabel
    const [columnVisibility, setColumnVisibility] = useState({}); // Visibilitas kolom
    const [columnFilters, setColumnFilters] = useState([]); // Filter kolom
    const [selectedPasien, setSelectedPasien] = useState<Pasien | null>(null); // Pasien yang dipilih
    const { isOpen, onOpen, onClose } = useDisclosure(); // Kontrol modal
    const [pekerjaanList, setPekerjaanList] = useState<any[]>([]); // Daftar pekerjaan
    const [pendidikanList, setPendidikanList] = useState<any[]>([]); // Daftar pendidikan
    const [jenisKelaminList, setJeniskelaminList] = useState<any[]>([]); // Daftar jenis kelamin
    const [golongandarahList, setgolongandarahList] = useState<any[]>([]); // Daftar golongan darah
    const [statusPerkawinanList, setStatusperkawinanList] = useState<any[]>([]); // Daftar jenis kelamin
    const [kebangsaanList, setkebangsaanList] = useState<any[]>([]); // Daftar golongan darah
    const [membershipList, setMembershipList] = useState<any[]>([]); // Daftar golongan darah
    const [etnisList, setEtnisList] = useState<any[]>([]); // Daftar jenis kelamin
    const [agamaList, setAgamaList] = useState<any[]>([]); // Daftar golongan darah
    const [negaraList, setNegaraList] = useState<any[]>([]);
    const [provinsiList, setProvinsiList] = useState<any[]>([]);
    const [kabupatenList, setKabupatenList] = useState<any[]>([]);
    const [kecamatanList, setKecamatanList] = useState<any[]>([]);
    const [kelurahanList, setKelurahanList] = useState<any[]>([]);
    const [isEditing, setIsEditing] = useState(false); // Status edit
    const [editData, setEditData] = useState<Pasien | null>(null); // Data yang sedang diedit
    const toast = useToast(); // Untuk menampilkan notifikasi

    const fetchPasien = async () => {
        setLoading(true);
        try {
            const res = await axios.get("http://localhost:8000/api/pendaftaran/list/");
            setPasien(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch data pasien saat komponen mount
    useEffect(() => {
        fetchPasien();
    }, []);


    // Fetch data master (pekerjaan, pendidikan, golongan darah)
    useEffect(() => {
        axios.get("http://localhost:8000/api/master/pekerjaan/").then((res) => setPekerjaanList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/pendidikan/").then((res) => setPendidikanList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/golongan_darah/").then((res) => setgolongandarahList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/jenis_kelamin/").then((res) => setJeniskelaminList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/status_perkawinan/").then((res) => setStatusperkawinanList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/kebangsaan/").then((res) => setkebangsaanList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/membership/").then((res) => setMembershipList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/etnis/").then((res) => setEtnisList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/agama/").then((res) => setAgamaList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/negara/").then((res) => setNegaraList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/provinsi/").then((res) => setProvinsiList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/kabupaten/").then((res) => setKabupatenList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/kecamatan/").then((res) => setKecamatanList(res.data)).catch(console.error);
        axios.get("http://localhost:8000/api/master/kelurahan/").then((res) => setKelurahanList(res.data)).catch(console.error);
    }, []);

    // Konfigurasi kolom tabel
    const columns = useMemo<ColumnDef<Pasien>[]>(
        () => [
            { accessorKey: "no_rekam_medis", header: "NoRM" },
            { accessorKey: "nama", header: "Nama" },
            { accessorKey: "nik", header: "NIK" },
            { accessorKey: "no_hp", header: "No HP" },
            { accessorKey: "jenis_kelamin.nama", header: "Jenis Kelamin" },
            { accessorKey: "tanggal_lahir", header: "Tanggal Lahir" },
            {
                accessorKey: "created_at",
                header: "Created",
                cell: (info) => { // Format tanggal created_at
                    const value = info.getValue();
                    if (typeof value === "string" || typeof value === "number") {
                        const date = new Date(value);
                        return isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
                    }
                    return "-";
                },
            },
            {
                id: "aksi",
                header: "Aksi",
                cell: ({ row }) => ( // Tombol aksi untuk setiap baris
                    <Button
                        size="xs"
                        colorScheme="blue"
                        onClick={() => {
                            setSelectedPasien(row.original);
                            setEditData(row.original);
                            onOpen();
                        }}
                    >
                        Detail
                    </Button>
                ),
            },
        ],
        [onOpen]
    );

    // Fungsi untuk menyimpan perubahan data pasien
    const handleSave = async () => {
        if (!editData || !selectedPasien) return;

        const payload = {
            ...editData,
            pendidikan_id: editData.pendidikan?.id ?? null,
            pekerjaan_id: editData.pekerjaan?.id ?? null,
            golongan_darah_id: editData.golongan_darah?.id ?? null,
            agama_id: editData.agama?.id ?? null,
            etnis_id: editData.etnis?.id ?? null,
            jenis_kelamin_id: editData.jenis_kelamin?.id ?? null,
            jenis_kelamin_pj_id: editData.jenis_kelamin_pj?.id ?? null,
            kabupaten_id: editData.kabupaten?.id ?? null,
            kebangsaan_id: editData.kebangsaan?.id ?? null,
            kecamatan_id: editData.kecamatan?.id ?? null,
            kelurahan_id: editData.kelurahan?.id ?? null,
            membership_id: editData.membership?.id ?? null,
            negara_id: editData.negara?.id ?? null,
            pekerjaan_pj_id: editData.pekerjaan_pj?.id ?? null,
            provinsi_id: editData.provinsi?.id ?? null,
            status_perkawinan_id: editData.status_perkawinan?.id ?? null,
        }

        try {
            const res = await axios.put(
                `http://localhost:8000/api/pendaftaran/${selectedPasien.id}/`,
                payload
            );
            const updated = res.data;
            // Update state dengan data terbaru
            setSelectedPasien(updated);
            setEditData(updated);
            setIsEditing(false);
            setPasien((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));

            // Tampilkan notifikasi sukses
            toast({
                title: "Berhasil disimpan.",
                description: "Data pasien telah diperbarui.",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
        } catch (err) {
            console.error(err);
            // Tampilkan notifikasi error
            toast({
                title: "Gagal menyimpan.",
                description: "Terjadi kesalahan saat menyimpan data.",
                status: "error",
                duration: 3000,
                isClosable: true,
                position: "top-right",
            });
        }
    };

    const table = useReactTable<Pasien>({
        data: pasien,
        columns,
        state: {
            sorting: sorting as SortingState,
            columnVisibility,
            columnFilters: columnFilters as ColumnFiltersState
        },
        onSortingChange: setSorting as (updater: Updater<SortingState>) => void,
        onColumnVisibilityChange: setColumnVisibility,
        onColumnFiltersChange: setColumnFilters as (updater: Updater<ColumnFiltersState>) => void,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    });

    // Handler untuk perubahan input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setEditData((prev: any) => ({ ...prev, [name]: value }));
    };

    // Render komponen
    return (
        <Flex minH="100vh" w="100vw" bg="gray.50">
            <SidebarNavigation />
            <Box flex="1" p={6} overflowX="auto">
                {/* Header dengan judul dan tombol tambah */}
                <Flex justify="space-between" align="center" mb={6}>
                    <Heading size="lg">Daftar Pasien</Heading>
                    {/* <Button as={Link} href="/Pendaftaran" colorScheme="teal" size="sm">
                        + Pendaftaran Baru
                    </Button> */}
                </Flex>

                {/* Tampilkan spinner jika loading, atau tabel jika data sudah dimuat */}
                {loading ? (
                    <Box textAlign="center" py={10}><Spinner size="xl" /></Box>
                ) : (
                    <Stack spacing={6}>
                        {/* Card untuk filter tabel */}
                        <Card variant="outline">
                            <CardBody>
                                <Wrap spacing={4}>
                                    {/* Generate input filter untuk setiap kolom yang bisa difilter */}
                                    {table.getAllColumns().map((column) =>
                                        column.getCanFilter() ? (
                                            <WrapItem key={column.id}>
                                                <Box>
                                                    <Text fontSize="sm" color="gray.600" mb={1}>{column.columnDef.header as string}</Text>
                                                    <Input
                                                        size="sm"
                                                        placeholder={`Cari ${column.columnDef.header as string}`}
                                                        value={(column.getFilterValue() ?? "") as string}
                                                        onChange={(e) => column.setFilterValue(e.target.value)}
                                                    />
                                                </Box>
                                            </WrapItem>
                                        ) : null
                                    )}
                                </Wrap>
                            </CardBody>
                        </Card>
                        <Flex justify="space-between" align="center" mb={6}>
                            {/* <Heading size="lg">Daftar Pasien</Heading> */}
                            <HStack>
                                <Button onClick={fetchPasien} size="sm" colorScheme="gray" variant="outline">
                                    Reload
                                </Button>
                                <Button as={Link} href="/Pendaftaran" colorScheme="teal" size="sm">
                                    + Pendaftaran Baru
                                </Button>
                            </HStack>
                        </Flex>


                        {/* Tabel data pasien */}
                        <Box overflowX="auto" border="1px solid" borderColor="gray.200" borderRadius="md">
                            <Table size="sm" variant="simple">
                                <Thead bg="white">
                                    {/* Header tabel */}
                                    {table.getHeaderGroups().map((headerGroup) => (
                                        <Tr key={headerGroup.id}>
                                            {headerGroup.headers.map((header) => (
                                                <Th
                                                    key={header.id}
                                                    onClick={header.column.getToggleSortingHandler()}
                                                    cursor="pointer"
                                                    _hover={{ bg: "gray.100" }}
                                                >
                                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                                    {/* Indikator sorting */}
                                                    {header.column.getIsSorted() === "asc" && " 🔼"}
                                                    {header.column.getIsSorted() === "desc" && " 🔽"}
                                                </Th>
                                            ))}
                                        </Tr>
                                    ))}
                                </Thead>
                                <Tbody bg="white">
                                    {/* Baris data */}
                                    {table.getRowModel().rows.map((row) => (
                                        <Tr key={row.id} _hover={{ bg: "gray.50" }}>
                                            {row.getVisibleCells().map((cell) => (
                                                <Td key={cell.id}>
                                                    {flexRender(
                                                        cell.column.columnDef.cell, // Hanya gunakan cell, tidak perlu fallback ke accessorKey
                                                        cell.getContext()
                                                    )}
                                                </Td>
                                            ))}
                                        </Tr>
                                    ))}
                                </Tbody>
                            </Table>
                        </Box>

                        {/* Pagination */}
                        <HStack justify="space-between" pt={2}>
                            <Button size="sm" onClick={() => table.previousPage()} isDisabled={!table.getCanPreviousPage()}>
                                Prev
                            </Button>
                            <Text fontSize="sm">
                                Halaman {table.getState().pagination.pageIndex + 1} dari {table.getPageCount()}
                            </Text>
                            <Button size="sm" onClick={() => table.nextPage()} isDisabled={!table.getCanNextPage()}>
                                Next
                            </Button>
                        </HStack>
                    </Stack>
                )}

                {/* Modal detail pasien */}
                <DetailPasienModal
                    isOpen={isOpen}
                    onClose={onClose}
                    selectedPasien={selectedPasien}
                    editData={editData}
                    setEditData={setEditData}
                    isEditing={isEditing}
                    setIsEditing={setIsEditing}
                    handleSave={handleSave}
                    pendidikanList={pendidikanList}
                    pekerjaanList={pekerjaanList}
                    golongandarahList={golongandarahList}
                    jenisKelaminList={jenisKelaminList}
                    statusPerkawinanList={statusPerkawinanList}
                    kebangsaanList={kebangsaanList}
                    agamaList={agamaList}
                    membershipList={membershipList}
                    etnisList={etnisList}
                    negaraList={negaraList}
                    provinsiList={provinsiList}
                    kabupatenList={kabupatenList}
                    kecamatanList={kecamatanList}
                    kelurahanList={kelurahanList}
                />
            </Box>
        </Flex>
    );
}