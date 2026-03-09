/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: '#800000',
                secondary: '#F5E6CC',
                accent: '#D4AF37',
                background: '#fdfaf5',
                foreground: '#2d1e1e',
                muted: '#6b7280',
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            borderRadius: {
                '4xl': '2rem',
            },
            boxShadow: {
                'glow': '0 10px 25px -5px rgba(128, 0, 0, 0.3)',
                'glow-lg': '0 20px 40px -10px rgba(128, 0, 0, 0.4)',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [],
};
