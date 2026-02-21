"use client"

import {
  VStack,
  Heading,
  Text,
  HStack,
  SimpleGrid,
  Box,
  Button,
} from "@chakra-ui/react"
import Layout from "@/components/Layout"
import NextLink from "next/link"

export default function AboutPage() {
  return (
    <Layout>
      <VStack gap="12" align="start" w="full">
        {/* Header */}
        <VStack gap="4" align="start">
          <Heading size="2xl" fontWeight="700">
            About Me
          </Heading>
        </VStack>

        {/* Bio Section */}
        <VStack gap="6" align="start" maxW="3xl">
          <Text fontSize="lg" lineHeight="1.8" color="fg">
            I&apos;m a full-stack developer passionate about building clean,
            minimal digital experiences. With a focus on user experience and code
            quality, I create applications that are both beautiful and functional.
          </Text>

          <Text fontSize="lg" lineHeight="1.8" color="fg">
            When I&apos;m not coding, you can find me exploring new technologies,
            writing technical blog posts, or contributing to open-source projects.
          </Text>
        </VStack>

        {/* Skills Section */}
        <VStack gap="6" align="start" w="full">
          <Heading size="lg" fontWeight="600">
            Skills & Tech Stack
          </Heading>

          <SimpleGrid columns={{ base: 1, md: 2 }} gap="8" w="full">
            {/* Frontend */}
            <Box>
              <Heading size="md" fontWeight="600" mb="4">
                Frontend
              </Heading>
              <VStack gap="2" align="start">
                {["React", "Next.js", "TypeScript", "Chakra UI", "Tailwind CSS"].map((skill) => (
                  <Text key={skill} color="fg.muted">
                    • {skill}
                  </Text>
                ))}
              </VStack>
            </Box>

            {/* Backend */}
            <Box>
              <Heading size="md" fontWeight="600" mb="4">
                Backend
              </Heading>
              <VStack gap="2" align="start">
                {["Node.js", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL"].map((skill) => (
                  <Text key={skill} color="fg.muted">
                    • {skill}
                  </Text>
                ))}
              </VStack>
            </Box>

            {/* Tools */}
            <Box>
              <Heading size="md" fontWeight="600" mb="4">
                Tools
              </Heading>
              <VStack gap="2" align="start">
                {["Git", "Docker", "Vercel", "GitHub", "VS Code"].map((skill) => (
                  <Text key={skill} color="fg.muted">
                    • {skill}
                  </Text>
                ))}
              </VStack>
            </Box>

            {/* Other */}
            <Box>
              <Heading size="md" fontWeight="600" mb="4">
                Other
              </Heading>
              <VStack gap="2" align="start">
                {["Web Design", "UI/UX", "Problem Solving", "Team Collaboration"].map((skill) => (
                  <Text key={skill} color="fg.muted">
                    • {skill}
                  </Text>
                ))}
              </VStack>
            </Box>
          </SimpleGrid>
        </VStack>

        {/* Resume Section */}
        <VStack gap="4" align="start" pt="4" w="full">
          <Heading size="lg" fontWeight="600">
            Download Resume
          </Heading>
          <Button
            asChild
            size="md"
            fontWeight="600"
            borderRadius="md"
          >
            <NextLink href="#" download>
              Download CV (PDF)
            </NextLink>
          </Button>
          <Text fontSize="sm" color="fg.muted">
            Last updated: February 2026
          </Text>
        </VStack>

        {/* Contact Section */}
        <VStack gap="4" align="start" pt="8" borderTopWidth="1px" borderColor="border" w="full">
          <Heading size="lg" fontWeight="600">
            Let&apos;s Connect
          </Heading>
          <HStack gap="4">
            <Button variant="outline" asChild borderRadius="md">
              <NextLink href="https://twitter.com">Twitter</NextLink>
            </Button>
            <Button variant="outline" asChild borderRadius="md">
              <NextLink href="https://github.com">GitHub</NextLink>
            </Button>
            <Button variant="outline" asChild borderRadius="md">
              <NextLink href="https://linkedin.com">LinkedIn</NextLink>
            </Button>
          </HStack>
        </VStack>
      </VStack>
    </Layout>
  )
}
