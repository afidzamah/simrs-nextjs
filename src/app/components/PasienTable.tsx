// components/pasien/PasienTable.tsx
"use client";

import { 
  Table, Thead, Tbody, Tr, Th, Td, 
  Card, CardBody, Stack, HStack, Text, 
  Input, Wrap, WrapItem, Divider, Box, Button 
} from "@chakra-ui/react";
import { 
  ColumnDef, 
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable 
} from "@tanstack/react-table";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useState, useMemo } from "react";

export default function PasienTable({ 
  data, 
  onRowClick 
}: {
  data: any[];
  onRowClick: (pasien: any) => void;
}) {
  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      { accessorKey: "no_rekam_medis", header: "NoRM" },
      { accessorKey: "nama", header: "Nama" },
      // ... kolom lainnya
      {
        id: "aksi",
        header: "Aksi",
        cell: ({ row }) => (
          <Button
            size="xs"
            colorScheme="blue"
            onClick={() => onRowClick(row.original)}
          >
            Detail
          </Button>
        ),
      },
    ],
    [onRowClick]
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    // ... konfigurasi tabel lainnya
  });

  // ... fungsi export dan lainnya

  return (
    <Stack spacing={6}>
      {/* Filter dan export */}
      <Card variant="outline">
        <CardBody>
          {/* ... kontrol tabel */}
        </CardBody>
      </Card>

      {/* Tabel */}
      <Box overflowX="auto">
        <Table size="sm">
          {/* ... render tabel */}
        </Table>
      </Box>

      {/* Pagination */}
    </Stack>
  );
}