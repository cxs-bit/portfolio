"use client"

import {
  VStack,
  Heading,
  Text,
  Box,
  HStack,
} from "@chakra-ui/react"
import NextLink from "next/link"
import Layout from "@/components/Layout"

interface BlogPost {
  id: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tags: string[]
}

// Sample blog posts
const blogPosts: BlogPost[] = [
  {
    id: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    excerpt:
      "A comprehensive guide to building modern web applications with Next.js and React.",
    date: "February 15, 2026",
    readTime: "5 min read",
    tags: ["Next.js", "React", "Tutorial"],
  },
  {
    id: "clean-code-principles",
    title: "Clean Code Principles in 2026",
    excerpt:
      "Exploring best practices for writing maintainable and scalable code.",
    date: "February 10, 2026",
    readTime: "8 min read",
    tags: ["Clean Code", "Best Practices"],
  },
  {
    id: "minimalist-design",
    title: "The Art of Minimalist Design",
    excerpt:
      "Why less is more when it comes to web design and user experience.",
    date: "February 5, 2026",
    readTime: "6 min read",
    tags: ["Design", "UX"],
  },
]

export default function BlogPage() {
  return (
    <Layout>
      <VStack gap="12" align="start" w="full">
        {/* Header */}
        <VStack gap="4" align="start">
          <Heading size="2xl" fontWeight="700">
            Blog
          </Heading>
          <Text color="fg.muted" fontSize="lg">
            Thoughts on web development, design, and clean code.
          </Text>
        </VStack>

        {/* Blog Posts List */}
        <VStack gap="8" align="start" w="full" maxW="3xl">
          {blogPosts.map((post) => (
            <Box
              key={post.id}
              pb="8"
              borderBottomWidth="1px"
              borderColor="border"
              w="full"
              _last={{ borderBottomWidth: "0" }}
            >
              <VStack gap="3" align="start">
                {/* Date and Read Time */}
                <HStack gap="3">
                  <Text fontSize="sm" color="fg.muted">
                    {post.date}
                  </Text>
                  <Box h="1" w="1" borderRadius="full" bg="border" />
                  <Text fontSize="sm" color="fg.muted">
                    {post.readTime}
                  </Text>
                </HStack>

                {/* Post Title */}
                <NextLink href={`/blog/${post.id}`}>
                  <Heading
                    size="md"
                    fontWeight="600"
                    _hover={{
                      opacity: 0.7,
                      transition: "opacity 0.2s",
                    }}
                    cursor="pointer"
                  >
                    {post.title}
                  </Heading>
                </NextLink>

                {/* Excerpt */}
                <Text color="fg.muted" fontSize="md" lineHeight="1.6">
                  {post.excerpt}
                </Text>

                {/* Tags */}
                <HStack gap="2" wrap="wrap" pt="2">
                  {post.tags.map((tag) => (
                    <Text
                      key={tag}
                      fontSize="xs"
                      color="fg.muted"
                      px="2"
                      py="1"
                      borderWidth="1px"
                      borderColor="border"
                      borderRadius="sm"
                    >
                      {tag}
                    </Text>
                  ))}
                </HStack>
              </VStack>
            </Box>
          ))}
        </VStack>
      </VStack>
    </Layout>
  )
}
