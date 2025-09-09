"use client";

import { Box, Input, Text } from "@chakra-ui/react";

/**
 * Komponen untuk menampilkan atau mengedit input text.
 * @param label - Label dari field
 * @param name - Nama field
 * @param value - Nilai saat ini
 * @param isEditing - Mode edit
 * @param onChange - Event handler untuk perubahan input
 */
export default function InfoItem({
  label,
  name,
  value,
  isEditing = false,
  onChange,
}: {
  label: string;
  name: string;
  value: any;
  isEditing?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <Box>
      <Text fontWeight="semibold" fontSize="sm" color="gray.600" mb={1}>
        {label}
      </Text>
      {isEditing ? (
        <Input
          name={name}
          size="sm"
          value={value ?? ""}
          onChange={onChange}
          bg="white"
        />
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
          {value ?? "-"}
        </Text>
      )}
    </Box>
  );
}
