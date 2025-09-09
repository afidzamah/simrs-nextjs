"use client";

import {
  Box,
  VStack,
  Icon,
  Text,
  Flex,
  IconButton,
  Tooltip,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineForm,
  AiFillSetting ,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const menus = [
  { label: "Dashboard", icon: AiOutlineHome, path: "/" },
  { label: "Data Pasien", icon: AiOutlineUser, path: "/Pasien" },
  { label: "Setting Master Data", icon: AiFillSetting, path: "/setting/master" },
];

export default function SidebarNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const activeBg = useColorModeValue("teal.600", "teal.300");
  const activeColor = useColorModeValue("white", "gray.900");
  const hoverBg = useColorModeValue("teal.50", "gray.700");

  return (
    <Box
      w={isCollapsed ? "60px" : { base: "full", md: "250px" }}
      minH="100vh"
      bg={useColorModeValue("white", "gray.800")}
      p={4}
      borderRight="1px solid"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      transition="width 0.2s ease"
    >
      {/* Toggle Header */}
      <Flex justify={isCollapsed ? "center" : "space-between"} align="center" mb={8}>
        {!isCollapsed && (
          <Text fontSize="xl" fontWeight="bold" color="teal.600" letterSpacing="wide">
            SIMRS
          </Text>
        )}
        <IconButton
          aria-label="Toggle Sidebar"
          icon={isCollapsed ? <AiOutlineMenu /> : <AiOutlineClose />}
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          variant="ghost"
          colorScheme="teal"
        />
      </Flex>

      {/* Menu Items */}
      <VStack align="stretch" spacing={1}>
        {menus.map((menu) => {
          const isActive = pathname === menu.path;

          const item = (
            <Flex
              align="center"
              justify={isCollapsed ? "center" : "flex-start"}
              px={isCollapsed ? 0 : 4}
              py={3}
              gap={3}
              borderRadius="md"
              bg={isActive ? activeBg : "transparent"}
              color={isActive ? activeColor : "gray.700"}
              fontWeight={isActive ? "semibold" : "normal"}
              cursor="pointer"
              _hover={{ bg: isActive ? activeBg : hoverBg }}
              onClick={() => router.push(menu.path)}
              transition="all 0.2s"
            >
              <Icon as={menu.icon} boxSize={5} />
              {!isCollapsed && <Text fontSize="sm">{menu.label}</Text>}
            </Flex>
          );

          return isCollapsed ? (
            <Tooltip key={menu.path} label={menu.label} placement="right" hasArrow>
              {item}
            </Tooltip>
          ) : (
            <Box key={menu.path}>{item}</Box>
          );
        })}
      </VStack>
    </Box>
  );
}
