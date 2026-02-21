"use client";

import { VStack, Heading, Text, Button, HStack, Box } from "@chakra-ui/react";
import NextLink from "next/link";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      <VStack
        gap="12"
        align="start"
        justify="center"
        minH="calc(100vh - 200px)"
      >
        {/* Hero Section */}
        <VStack gap="6" align="start" maxW="2xl">
          <Heading
            size="3xl"
            fontWeight="700"
            lineHeight="1.2"
            letterSpacing="-0.02em"
          >
            Hi, I&apos;m Carl.
          </Heading>

          <Text fontSize="xl" color="fg.muted" lineHeight="1.6" maxW="xl">
            A full-stack developer crafting minimal, purposeful digital
            experiences. I focus on clean code, intuitive design, and solving
            meaningful problems.
          </Text>

          {/* CTA Buttons */}
          <HStack gap="4" pt="4">
            <Button asChild size="lg" fontWeight="600" borderRadius="md">
              <NextLink href="/projects">View My Work</NextLink>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              fontWeight="600"
              borderRadius="md"
            >
              <NextLink href="/about">Learn More</NextLink>
            </Button>
          </HStack>
        </VStack>

        {/* Divider */}
        <Box w="full" h="1px" bg="border" />

        {/* Quick Links */}
        <VStack gap="2" align="start">
          <Text
            fontSize="sm"
            color="fg.muted"
            fontWeight="600"
            textTransform="uppercase"
            letterSpacing="0.05em"
          >
            Featured
          </Text>
          <HStack gap="4" wrap="wrap">
            <Text
              fontSize="md"
              _hover={{ textDecoration: "underline" }}
              cursor="pointer"
            >
              Latest Projects
            </Text>
            <Text
              fontSize="md"
              _hover={{ textDecoration: "underline" }}
              cursor="pointer"
            >
              Blog Posts
            </Text>
            <Text
              fontSize="md"
              _hover={{ textDecoration: "underline" }}
              cursor="pointer"
            >
              Tech Stack
            </Text>
          </HStack>
        </VStack>
      </VStack>
    </Layout>
  );
}
