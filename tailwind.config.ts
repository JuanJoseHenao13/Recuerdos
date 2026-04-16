import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Colores de la marca - Terracota elegante
        terracota: {
          DEFAULT: '#C1694F',
          dark:    '#A0522D',
          light:   '#D6A08D',
          50:      '#FEF2F2',
          100:     '#FEE2E2',
          200:     '#FECACA',
          300:     '#FCA5A5',
          400:     '#F87171',
          500:     '#C1694F',
          600:     '#A0522D',
          700:     '#8B3A2A',
          800:     '#6B2727',
          900:     '#4A1F1F',
        },
        // Colores secundarios - Grises suaves
        stone: {
          DEFAULT: '#F5F5F4',
          50:      '#FAFAFA',
          100:     '#F5F5F4',
          200:     '#E5E5E4',
          300:     '#D4D4D3',
          400:     '#A3A3A1',
          500:     '#78716C',
          600:     '#57534E',
          700:     '#44403E',
          800:     '#292524',
          900:     '#1C1917',
          dark:    '#44403E',
        },
        // Colores adicionales
        cream: {
          DEFAULT: '#F5ECD7',
          light:   '#FEFDF8',
          dark:    '#E8D5B7',
        },
        sage: {
          DEFAULT: '#85A37C',
          light:   '#F0F9F0',
          dark:    '#6B8A63',
        },
        clay: {
          DEFAULT: '#CDA97D',
          light:   '#F5E6D3',
          dark:    '#B8935A',
        },
        // Colores semánticos para estados
        success: {
          DEFAULT: '#10B981',
          light:   '#D1FAE5',
          dark:    '#047857',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light:   '#FEF3C7',
          dark:    '#D97706',
        },
        destructive: {
          DEFAULT: '#EF4444',
          light:   '#FEE2E2',
          dark:    '#DC2626',
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
      // Gradientes personalizados
      backgroundImage: {
        'gradient-terracota': 'linear-gradient(135deg, #C1694F 0%, #A0522D 100%)',
        'gradient-cream': 'linear-gradient(135deg, #F5ECD7 0%, #F5F5F4 100%)',
        'gradient-sage': 'linear-gradient(135deg, #85A37C 0%, #D6A08D 100%)',
      }
    }
  },
  plugins: [],
}

export default config

