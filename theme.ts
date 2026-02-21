import { createSystem, defaultConfig } from "@chakra-ui/react"

const customConfig = {
  theme: {
    tokens: {
      fonts: {
        body: { value: "system-ui, -apple-system, sans-serif" },
        heading: { value: "system-ui, -apple-system, sans-serif" },
      },
    },
  },
}

export const system = createSystem(defaultConfig, customConfig)
