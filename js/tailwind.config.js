tailwind.config = {
    theme: {
        extend: {
            colors: {
                background: '#02130A', // Fundo escuro
                surface: '#0C2417',    // Cor dos cards
                primary: '#00E887',    // Verde Neon 
                secondary: '#00B37E',  // Verde mais sólido 
                text: '#E8F6EF',       // Branco levemente esverdeado
                muted: '#7F8F85',      // Texto secundário
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Lexend', 'sans-serif'],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        }
    }
}