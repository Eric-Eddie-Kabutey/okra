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
      colors: {
        'okra-gray': '#445368', // Mobile title color
      },
      fontSize: {
        '2em': '2em',
      },
      lineHeight: {
        'tighter-custom': '1.375',
        'normal-custom': '1.5',
      },
      letterSpacing: {
        'tight-custom': '-0.01em',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'gradient-shift': 'gradientShift 8s ease infinite',
      },

    },
  },
  // ...
} satisfies Config

export default config