"use client";

import { Box, Text } from "@chakra-ui/react";

/**
 * Komponen untuk select dropdown, bisa mode readonly atau editable.
 * @param label - Label dari field
 * @param name - Nama field
 * @param value - Nilai saat ini
 * @param isEditing - Mode edit
 * @param onChange - Event handler untuk perubahan nilai
 * @param options - Daftar opsi
 */
export default function InfoItemSelect({
  label,
  name,
  value,
  isEditing = false,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: any;
  isEditing?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { id: number; nama: string }[];
}) {
  return (
    <Box>
      <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
        {label}
      </Text>
      {isEditing ? (
        <select
          name={name}
          value={value ?? ""}
          onChange={onChange}
          style={{
            width: "100%",
            padding: "6px",
            borderRadius: "6px",
            border: "1px solid #CBD5E0",
            fontSize: "0.875rem",
            backgroundColor: "white",
          }}
        >
          <option value="">Pilih {label}</option>
          {options.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.nama}
            </option>
          ))}
        </select>
      ) : (
        <Text
          bg="gray.50"
          px={3}
          py={2}
          fontSize="sm"
          borderRadius="md"
          border="1px solid #e2e8f0"
          color="gray.700"
        >
          {typeof value === "object"
            ? value?.nama
            : options.find((p) => p.id === value)?.nama || "-"}
        </Text>
      )}
    </Box>
  );
}
