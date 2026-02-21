"use client"

import {
  VStack,
  Heading,
  Text,
  SimpleGrid,
  Box,
  Button,
  HStack,
} from "@chakra-ui/react"
import NextLink from "next/link"
import Layout from "@/components/Layout"

interface ProjectCard {
  id: string
  title: string
  description: string
  tags: string[]
  featured?: boolean
}

// Sample projects - replace with your actual projects
const projects: ProjectCard[] = [
  {
    id: "project-1",
    title: "Project One",
    description: "A brief description of your first project and the impact it made.",
    tags: ["React", "TypeScript", "Next.js"],
    featured: true,
  },
  {
    id: "project-2",
    title: "Project Two",
    description: "Another project showcasing your skills and experience.",
    tags: ["Node.js", "PostgreSQL", "React"],
    featured: true,
  },
  {
    id: "project-3",
    title: "Project Three",
    description: "Demonstrating your ability to build scalable solutions.",
    tags: ["Python", "FastAPI", "Docker"],
    featured: false,
  },
]

export default function ProjectsPage() {
  return (
    <Layout>
      <VStack gap="12" align="start" w="full">
        {/* Header */}
        <VStack gap="4" align="start">
          <Heading size="2xl" fontWeight="700">
            Projects
          </Heading>
          <Text color="fg.muted" fontSize="lg" maxW="2xl">
            A selection of work that demonstrates my approach to solving problems
            with clean code and thoughtful design.
          </Text>
        </VStack>

        {/* Featured Projects Grid */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="8" w="full">
          {projects.map((project) => (
            <Box
              key={project.id}
              p="6"
              borderWidth="1px"
              borderColor="border"
              borderRadius="lg"
              _hover={{ borderColor: "fg.muted", transition: "border-color 0.2s" }}
              cursor="pointer"
              asChild
            >
              <NextLink href={`/projects/${project.id}`}>
                <VStack gap="4" align="start" h="full">
                  <VStack gap="2" align="start">
                    <Heading size="md" fontWeight="600">
                      {project.title}
                    </Heading>
                    <Text color="fg.muted" fontSize="sm">
                      {project.description}
                    </Text>
                  </VStack>

                  {/* Tags */}
                  <HStack gap="2" wrap="wrap" mt="auto">
                    {project.tags.map((tag) => (
                      <Box
                        key={tag}
                        px="2"
                        py="1"
                        fontSize="xs"
                        borderWidth="1px"
                        borderColor="border"
                        borderRadius="sm"
                        color="fg.muted"
                      >
                        {tag}
                      </Box>
                    ))}
                  </HStack>
                </VStack>
              </NextLink>
            </Box>
          ))}
        </SimpleGrid>

        {/* View All CTA */}
        <Box pt="4">
          <Text color="fg.muted" fontSize="sm">
            Want to see more? Check out my{" "}
            <Button
              variant="link"
              fontWeight="600"
              asChild
              p="0"
            >
              <NextLink href="https://github.com">GitHub</NextLink>
            </Button>
            {" "}for additional projects.
          </Text>
        </Box>
      </VStack>
    </Layout>
  )
}
