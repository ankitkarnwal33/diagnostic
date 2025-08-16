# Qua International Project

A simple HTML, CSS, and JavaScript project with Tailwind CSS integration.

## Features

- 🎨 **Tailwind CSS** - Utility-first CSS framework for styling
- ⚡ **Interactive Elements** - Buttons, counters, and dynamic content
- 🎯 **Event Handling** - Click events, keyboard input, and animations
- 🌈 **Theme Switcher** - Change color themes dynamically
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🍞 **Toast Notifications** - User feedback system
- ✨ **Smooth Animations** - CSS animations and transitions

## Project Structure

```
qua-international/
├── src/
│   └── input.css       # Tailwind CSS input file
├── dist/
│   └── output.css      # Compiled CSS output (generated)
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── tailwind.config.js  # Tailwind configuration
├── postcss.config.js   # PostCSS configuration
├── package.json        # Project configuration
└── README.md          # This file
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation & Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Build Tailwind CSS:

   ```bash
   npm run build
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. Open your browser to `http://localhost:3000`

### Development Mode

For development with auto-rebuilding CSS:

```bash
npm run dev
```

This will watch for changes and rebuild the CSS automatically while running the live server.

### Build Commands

- `npm run build` - Build CSS once
- `npm run build-css` - Build CSS with watch mode
- `npm run dev` - Development mode with auto-rebuild and live server
- `npm start` - Build and start server

## Interactive Features

### 1. Welcome Section

- Click the "Click Me!" button to show a welcome message

### 2. Counter

- Use the + and - buttons to increment/decrement the counter
- Reset button to set counter back to 0

### 3. Dynamic Text

- Enter text in the input field and click "Add Text" to add it to the list
- Each text item has a delete button (×) to remove it
- Press Enter in the input field as a shortcut to add text

### 4. Theme Changer

- Click different color buttons to change the overall theme
- Themes available: Blue, Green, Purple, Red

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom styles and animations
- **JavaScript (ES6+)** - Interactive functionality
- **Tailwind CSS** - Utility-first CSS framework (installed locally)

## Browser Support

This project works in all modern browsers including:

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development

To extend this project:

1. **Add new features** - Modify `script.js` to add new interactive elements
2. **Customize styles** - Edit `src/input.css` for custom CSS or add Tailwind classes in HTML
3. **Configure Tailwind** - Modify `tailwind.config.js` to customize the design system
4. **Add pages** - Create new HTML files and link them together
5. **Build CSS** - Run `npm run build` after making changes to rebuild the CSS

## License

MIT License - feel free to use this project as a starting point for your own work!
