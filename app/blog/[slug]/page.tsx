"use client"

import {
  VStack,
  Heading,
  Text,
  Button,
  HStack,
  Box,
} from "@chakra-ui/react"
import NextLink from "next/link"
import Layout from "@/components/Layout"

interface PageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: PageProps) {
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
            <NextLink href="/blog">← Back to Blog</NextLink>
          </Button>

          <VStack gap="3" align="start">
            <Heading size="2xl" fontWeight="700" lineHeight="1.3">
              Blog Post: {params.slug}
            </Heading>
            <HStack gap="3">
              <Text fontSize="sm" color="fg.muted">
                February 15, 2026
              </Text>
              <Box h="1" w="1" borderRadius="full" bg="border" />
              <Text fontSize="sm" color="fg.muted">
                5 min read
              </Text>
            </HStack>
          </VStack>
        </VStack>

        {/* Content */}
        <VStack gap="6" align="start" maxW="2xl" pt="4">
          <Box
            w="full"
            h="64"
            bg="bg.muted"
            borderRadius="lg"
            borderWidth="1px"
            borderColor="border"
          />

          <Text fontSize="lg" lineHeight="1.8" color="fg">
            This is where your blog post content will go. You can write your article
            using MDX or Markdown format. The post will render beautifully with
            Chakra UI styling.
          </Text>

          <Text fontSize="lg" lineHeight="1.8" color="fg">
            Blog posts can include code snippets, images, and all the formatting
            you need to create engaging technical content.
          </Text>
        </VStack>

        {/* Navigation */}
        <HStack gap="4" pt="8">
          <Button asChild variant="outline" borderRadius="md">
            <NextLink href="/blog">Back to Blog</NextLink>
          </Button>
          <Button asChild variant="outline" borderRadius="md">
            <NextLink href="/">Home</NextLink>
          </Button>
        </HStack>
      </VStack>
    </Layout>
  )
}
