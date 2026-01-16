
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // If you aren't using a 'src' folder, remove 'src/' from the paths above
  ],
  theme: {
    extend: {
      fontFamily: {
        // This connects to the font loader in Step 2
        sans: ['var(--font-satoshi)', 'sans-serif'], 
      },
      colors: {
        'brand-blue': '#0056D2',
        'section-blue': '#2A5BD7',
        'brand-cyan': '#00D2FF',
        'brand-orange': '#F5A623',
        'light-bg': '#ECF2F9',
      }
    },
  },
  plugins: [],
};
export default config;