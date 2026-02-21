"use client";

import { Box, HStack, IconButton } from "@chakra-ui/react";
import { Tooltip } from "@/components/ui/tooltip"; // Ensure you're using the generated snippet
import { usePathname } from "next/navigation";
import NextLink from "next/link";
import { LuHouse, LuFileText, LuGithub, LuLinkedin } from "react-icons/lu";
import { ColorModeButton } from "@/components/ui/color-mode";

const Dock = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home", icon: <LuHouse /> },
    { href: "/projects", label: "Projects", icon: <LuFileText /> },
    {
      href: "https://github.com/cxs-bit",
      label: "GitHub",
      icon: <LuGithub />,
      isExternal: true,
    },
    {
      href: "https://linkedin.com",
      label: "LinkedIn",
      icon: <LuLinkedin />,
      isExternal: true,
    },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Box
      position="fixed"
      bottom={6}
      left="50%"
      transform="translateX(-50%)"
      zIndex={50}
    >
      <HStack
        gap={2}
        px={3}
        py={2}
        bg="bg.panel/80" // Using alpha for that glass look
        borderWidth="1px"
        borderColor="border"
        borderRadius="full"
        backdropFilter="blur(12px)"
        shadow="xl"
      >
        {navItems.map((item) => {
          const active = isActive(item.href);

          return (
            <Tooltip key={item.label} content={item.label} showArrow portalled>
              <IconButton
                asChild
                variant="ghost"
                size="md"
                borderRadius="full"
                bg={active ? "whiteAlpha.200" : "transparent"}
                _hover={{ bg: "whiteAlpha.300", transform: "scale(1.1)" }}
                transition="all 0.2s"
              >
                {item.isExternal ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer">
                    {item.icon}
                  </a>
                ) : (
                  <NextLink href={item.href}>{item.icon}</NextLink>
                )}
              </IconButton>
            </Tooltip>
          );
        })}

        <Box h={6} w="1px" bg="border" mx={1} />

        <ColorModeButton
          borderRadius="full"
          variant="ghost"
          _hover={{ bg: "whiteAlpha.300" }}
        />
      </HStack>
    </Box>
  );
};

export default Dock;
