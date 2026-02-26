/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'], // include React files
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        robot: ['Roboto', 'Arial', 'sans-serif'],
        meStyle: ['"Open Sans"', 'sans-serif'],
      },
      colors: {
        primary: '#de3344',      // Dark Blue - for header, buttons
        secondary: '#04166B',    // Amber - highlights, badges
        accent: '#19172e',       // Sky Blue - interactive elements
        danger: '#DC2626',       // Red - delete buttons, errors
        success: '#16A34A',      // Green - success messages, collected status
        warning: '#F59E0B',      // Orange - pending status, warnings
        neutral: '#374151',      // Gray - text, borders
        base100: '#FFFFFF',      // Base background color
      },
    },
  },
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: '#de3344',        // Dark Blue
          secondary: '#04166B',      // Amber
          accent: '#19172e',         // Sky Blue
          neutral: '#374151',         // Dark Gray
          'base-100': '#FFFFFF',      // White
          success: '#16A34A',         // Green
          warning: '#F59E0B',         // Orange
          error: '#DC2626',           // Red

          '--rounded-box': '1rem',    // Card and container radius
          '--rounded-btn': '0.5rem',  // Button radius
          '--rounded-badge': '1.5rem',// Badge radius
          '--animation-btn': '0.3s',  // Button click animation
          '--animation-input': '0.2s',// Input focus animation
          '--btn-text-case': 'uppercase', // Button text
          '--btn-focus-scale': '0.97',     // Focus scale
          '--border-btn': '1px',           // Button border
          '--tab-border': '1px',           // Tab border
          '--tab-radius': '0.5rem',        // Tab radius
        },
      },
    ],
  },
  plugins: [require('daisyui')],
};
