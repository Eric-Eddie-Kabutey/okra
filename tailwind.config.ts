// tailwind.config.ts
import type { Config } from "tailwindcss"

const config = {
  // ... other config
  theme: {
    container: {
      // ...
    },
    extend: {
      screens: {
        'laptop-large': '1440px', // A custom breakpoint for larger laptops
        'desktop': '1600px', // A custom breakpoint for desktops
      },
      // ... other extensions
    },
  },
  // ...
} satisfies Config

export default config