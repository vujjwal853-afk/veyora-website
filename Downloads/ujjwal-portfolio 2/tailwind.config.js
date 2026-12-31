/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        void: '#ffffff',
        panel: '#ffffff',
        line: 'rgba(128, 128, 128, 0.4)',
        muted: '#808080',
        // Highlight colour (buttons, active states, focus)
        accent: '#000000',
      },
      fontFamily: {
        display: ['"Archivo Variable"', 'Impact', 'sans-serif'],
        body: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        grain: {
          '0%,100%': { transform: 'translate(0,0)' },
          '20%': { transform: 'translate(-3%,2%)' },
          '40%': { transform: 'translate(2%,-3%)' },
          '60%': { transform: 'translate(-2%,-1%)' },
          '80%': { transform: 'translate(3%,3%)' },
        },
        blink: { '50%': { opacity: '0.15' } },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        grain: 'grain 0.9s steps(5) infinite',
        blink: 'blink 1.2s steps(1) infinite',
        float: 'float 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
