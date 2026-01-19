/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter Tight', 'system-ui', 'sans-serif'],
            },
            colors: {
                electric: {
                    indigo: '#6366f1',
                    cyan: '#06b6d4',
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
            animation: {
                'aurora': 'aurora 20s ease-in-out infinite',
                'marquee': 'marquee 30s linear infinite',
                'glow': 'glow 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                aurora: {
                    '0%, 100%': {
                        transform: 'translate(0%, 0%) scale(1)',
                        opacity: '0.3',
                    },
                    '33%': {
                        transform: 'translate(30%, -30%) scale(1.1)',
                        opacity: '0.4',
                    },
                    '66%': {
                        transform: 'translate(-20%, 20%) scale(0.9)',
                        opacity: '0.35',
                    },
                },
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                glow: {
                    '0%, 100%': {
                        boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
                    },
                    '50%': {
                        boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)',
                    },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
}
