/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'steel-deep': 'hsl(220 45% 7%)',
        'steel-mid': 'hsl(220 40% 10%)',
        'steel-light': 'hsl(220 35% 14%)',
        brass: 'hsl(38 85% 55%)',
        'brass-dim': 'hsl(38 60% 40%)',
        rust: 'hsl(15 70% 50%)',
        concrete: 'hsl(40 8% 75%)',
        bone: 'hsl(40 30% 92%)',
      },
      fontFamily: {
        display: ['Oswald', 'Impact', 'sans-serif'],
        body: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        none: '0',
      },
    },
  },
  plugins: [],
}
