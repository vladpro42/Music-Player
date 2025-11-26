module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
        "./public/index.html"
    ],
    theme: {
        extend: {
            colors: {
                'primary': '#fed42b',
                backround: '#E2E2E2',
            },
            borderRadius: {
                '4xl': '2rem', // This equates to 32px if your base font size is 16px (1rem = 16px)
            },
        },
    },
    plugins: [],
}