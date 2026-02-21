"use client"

import { Box, Container } from "@chakra-ui/react"
import Dock from "@/components/Dock"

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Box minH="100vh" display="flex" flexDirection="column">
      <Container maxW="6xl" flex="1" py={{ base: "8", md: "12" }} w="full" pb={{ base: "24", md: "12" }}>
        {children}
      </Container>
      <Dock />
    </Box>
  )
}
