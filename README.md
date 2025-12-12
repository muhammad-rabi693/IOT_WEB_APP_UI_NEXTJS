# IoT Sensor Dashboard

A modern, beautiful, and fully responsive Next.js 14 IoT Sensor Dashboard with AWS IoT Core integration.

## Features

✨ **Modern UI/UX**
- Clean, animated dashboard with glassmorphism effects
- Fully responsive design (mobile, tablet, desktop)
- Smooth animations powered by Framer Motion
- Beautiful color scheme with blue accents

🎛️ **Sensor Management**
- Display multiple sensor cards in a responsive grid
- Real-time status indicators with animated dots
- Interactive ON/OFF toggle switches with smooth animations
- Active/Inactive badges
- Sensor type and connectivity indicators

📊 **Dashboard Features**
- Statistics cards showing total, active, and inactive sensors
- Hover effects on sensor cards with scale animations
- Fade-in animations for new sensors
- Floating Action Button (FAB) for mobile devices

🔧 **AWS IoT Core Integration**
- Add Sensor Modal with AWS IoT Core form fields
- Thing Name, Thing Type, and Sensor Category
- Device ID, MQTT Topic, and Shadow Document Name
- Connectivity options: WiFi, MQTT, LoRa
- Form validation and error handling

## Tech Stack

- **Next.js 14** - App Router for modern React development
- **Tailwind CSS** - Utility-first CSS framework
- **ShadCN UI** - Beautiful, accessible component library
- **Framer Motion** - Production-ready motion library for React
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.js            # Root layout component
│   └── page.js              # Main dashboard page
├── components/
│   ├── ui/                  # ShadCN UI components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── badge.jsx
│   │   ├── dialog.jsx
│   │   ├── input.jsx
│   │   ├── label.jsx
│   │   └── select.jsx
│   ├── SensorCard.jsx       # Individual sensor card component
│   ├── ToggleSwitch.jsx     # Animated toggle switch
│   └── AddSensorModal.jsx   # Modal for adding new sensors
├── data/
│   └── sampleSensors.js     # Sample sensor data
├── lib/
│   └── utils.js             # Utility functions
└── package.json
```

## Sample Sensors

The dashboard comes with 5 pre-configured sample sensors:
- Temperature Sensor
- Humidity Sensor
- Motion Detector
- Gas Sensor
- Light Sensor

## Customization

### Adding New Sensor Categories

Edit `components/AddSensorModal.jsx` and add your category to the `sensorCategories` array:

```javascript
const sensorCategories = ['Temperature', 'Humidity', 'Motion', 'Gas', 'Light', 'YourCategory']
```

### Styling

The project uses Tailwind CSS with custom configuration. Edit `tailwind.config.js` to customize colors, spacing, and other design tokens.

### Colors

The color scheme can be customized in `app/globals.css` by modifying the CSS variables:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  /* ... other colors */
}
```

## Features in Detail

### Sensor Cards
- Glassmorphism effect with backdrop blur
- Hover animations with scale transformation
- Live status indicator with pulsing animation
- Connectivity icons (WiFi, MQTT, LoRa)
- Smooth toggle switch animations

### Add Sensor Modal
- Complete AWS IoT Core form
- Real-time form validation
- Error messages for required fields
- Responsive design
- Smooth modal transitions

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
