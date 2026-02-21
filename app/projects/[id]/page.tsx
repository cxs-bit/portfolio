"use client"

import {
  VStack,
  Heading,
  Text,
  Button,
  HStack,
  Box,
  SimpleGrid,
} from "@chakra-ui/react"
import NextLink from "next/link"
import Layout from "@/components/Layout"

interface PageProps {
  params: {
    id: string
  }
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Layout>
      <VStack gap="8" align="start" w="full">
        {/* Header */}
        <VStack gap="4" align="start">
          <Button
            asChild
            variant="ghost"
            size="sm"
            fontWeight="500"
            pl="0"
          >
            <NextLink href="/projects">← Back to Projects</NextLink>
          </Button>

          <VStack gap="3" align="start">
            <Heading size="2xl" fontWeight="700">
              Project: {params.id}
            </Heading>
            <Text color="fg.muted" fontSize="md">
              A comprehensive case study of the project and its impact
            </Text>
          </VStack>
        </VStack>

        {/* Hero Image */}
        <Box
          w="full"
          h="96"
          bg="bg.muted"
          borderRadius="lg"
          borderWidth="1px"
          borderColor="border"
        />

        {/* Project Details */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="12" w="full" pt="4">
          {/* Main Content */}
          <VStack gap="6" align="start">
            <VStack gap="4" align="start">
              <Heading size="lg" fontWeight="600">
                Overview
              </Heading>
              <Text fontSize="md" lineHeight="1.8" color="fg.muted">
                This section describes what the project is about, the problem it
                solves, and the approach you took to build it. Include your process,
                challenges you faced, and how you overcame them.
              </Text>
            </VStack>

            <VStack gap="4" align="start">
              <Heading size="lg" fontWeight="600">
                Results
              </Heading>
              <VStack gap="2" align="start">
                <Text color="fg.muted">• Increased performance by X%</Text>
                <Text color="fg.muted">• Improved user engagement</Text>
                <Text color="fg.muted">• Reduced loading time significantly</Text>
              </VStack>
            </VStack>
          </VStack>

          {/* Sidebar */}
          <VStack gap="6" align="start">
            <VStack gap="3" align="start">
              <Heading size="sm" fontWeight="600" textTransform="uppercase" letterSpacing="0.05em">
                Tech Stack
              </Heading>
              <HStack gap="2" wrap="wrap">
                {["React", "TypeScript", "Next.js", "Chakra UI"].map((tech) => (
                  <Box
                    key={tech}
                    px="3"
                    py="2"
                    borderWidth="1px"
                    borderColor="border"
                    borderRadius="md"
                    fontSize="sm"
                  >
                    {tech}
                  </Box>
                ))}
              </HStack>
            </VStack>

            <VStack gap="3" align="start">
              <Heading size="sm" fontWeight="600" textTransform="uppercase" letterSpacing="0.05em">
                Links
              </Heading>
              <VStack gap="2" align="start" w="full">
                <Button
                  asChild
                  variant="outline"
                  w="full"
                  fontWeight="500"
                  borderRadius="md"
                >
                  <NextLink href="#">View Live Demo</NextLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  w="full"
                  fontWeight="500"
                  borderRadius="md"
                >
                  <NextLink href="#">View on GitHub</NextLink>
                </Button>
              </VStack>
            </VStack>
          </VStack>
        </SimpleGrid>

        {/* Navigation */}
        <HStack gap="4" pt="8" borderTopWidth="1px" borderColor="border" w="full">
          <Button asChild variant="outline" borderRadius="md">
            <NextLink href="/projects">Back to Projects</NextLink>
          </Button>
          <Button asChild variant="outline" borderRadius="md">
            <NextLink href="/">Home</NextLink>
          </Button>
        </HStack>
      </VStack>
    </Layout>
  )
}
