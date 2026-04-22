module.exports = {
    content: ['./src/**/*.{html,js}', '*.{html,js}'], //like this
    theme: {
        extend: {
            colors: {
                'base-color': '#f0b9a4'
            }
        }
    },
    plugins: [
        require('@tailwindcss/line-clamp'),
    ]
};
// f0b9a4
