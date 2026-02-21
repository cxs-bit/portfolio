"use client"

import {
  Box,
  Container,
  HStack,
  Heading,
  Link as ChakraLink,
} from "@chakra-ui/react"
import NextLink from "next/link"
import { ColorModeButton } from "./ui/color-mode"

export default function Header() {
  return (
    <Box as="header" borderBottomWidth="1px" borderColor="border" py="4">
      <Container maxW="6xl">
        <HStack justify="space-between" align="center">
          {/* Logo/Brand */}
          <NextLink href="/">
            <Heading
              size="lg"
              fontWeight="600"
              _hover={{ opacity: 0.8 }}
              cursor="pointer"
              transition="opacity 0.2s"
            >
              Carl
            </Heading>
          </NextLink>

          {/* Navigation Links + Theme Toggle */}
          <HStack gap="8" align="center">
            <HStack gap="6" hideBelow="md">
              <ChakraLink
                asChild
                _hover={{ opacity: 0.7 }}
                transition="opacity 0.2s"
              >
                <NextLink href="/projects">Projects</NextLink>
              </ChakraLink>
              <ChakraLink
                asChild
                _hover={{ opacity: 0.7 }}
                transition="opacity 0.2s"
              >
                <NextLink href="/about">About</NextLink>
              </ChakraLink>
              <ChakraLink
                asChild
                _hover={{ opacity: 0.7 }}
                transition="opacity 0.2s"
              >
                <NextLink href="/blog">Blog</NextLink>
              </ChakraLink>
            </HStack>
            <ColorModeButton />
          </HStack>
        </HStack>
      </Container>
    </Box>
  )
}
