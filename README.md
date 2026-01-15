# Random Password Generator

A modern, responsive password generator web application that creates secure random passwords with a beautiful dark-themed UI.

## Features

- 🎲 Generate two random 15-character passwords simultaneously
- 📋 Copy passwords to clipboard with one click
- 🎨 Modern dark theme design matching Figma specifications
- 📱 Fully responsive design for all screen sizes
- 🔔 Toast notifications for user feedback
- ♿ Accessible with proper ARIA labels

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- Google Fonts (Karla)

## Project Structure

```
Pass-Gen/
├── index.html      # Main HTML structure
├── index.css       # Styling and design
├── index.js        # Password generation and copy functionality
├── copy-icon.svg   # Copy icon from Figma design
└── README.md       # Project documentation
```

## How to Use

1. Open `index.html` in your web browser
2. Click the "Generate passwords" button to create two random passwords
3. Click the copy icon next to any password to copy it to your clipboard
4. A toast notification will confirm when the password is copied

## Design

This project implements a design from Figma with:
- Dark background (#111827)
- Dark gray container (#374151)
- Green accent color (#55f991) for highlights
- Black toast notifications using CSS variable `--background-accent-black`

## Browser Support

- Modern browsers with ES6+ support
- Clipboard API with fallback for older browsers

## License

This project is open source and available for personal use.

