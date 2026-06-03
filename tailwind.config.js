/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B3D5A',
          'navy-dark': '#0F2A41',
          coral: '#E76A6E',
          'coral-dark': '#D45A60',
          'soft-bg': '#F7F8FA',
          'input-border': '#E5E7EB',
          error: '#DC2626',
          success: '#16A34A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      boxShadow: {
        card: '0 10px 30px rgba(17, 39, 68, 0.08)',
        'card-lg': '0 20px 50px rgba(17, 39, 68, 0.12)'
      },
      borderRadius: {
        card: '12px'
      }
    }
  },
  plugins: []
};
