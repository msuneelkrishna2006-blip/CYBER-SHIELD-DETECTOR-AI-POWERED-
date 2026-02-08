/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyberdark: '#0f172a',
        cyberblue: '#0ea5e9',
        cyberpurple: '#8b5cf6',
        cyberdanger: '#ef4444',
        cybersafe: '#22c55e',
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
