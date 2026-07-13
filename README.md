# Weather Application
---
link: [click here to view the live application]()

A modern, responsive web application that provides real-time weather information for any location worldwide. Built with vanilla JavaScript, this application delivers current weather conditions, temperature metrics, and atmospheric data with an intuitive and visually appealing user interface.

## Features

- **City Search Functionality** - Search weather data for any city across the globe
- **Real-Time Weather Data** - Access current temperature, weather conditions, and atmospheric metrics
- **Comprehensive Weather Metrics** - View essential weather information including:
  - Current temperature and weather condition
  - Minimum and maximum temperature
  - Feels like temperature
  - Humidity percentage
  - Wind speed
  - Atmospheric pressure
- **Dynamic Weather Icons** - Display relevant weather condition icons from OpenWeatherMap
- **Current Date & Time** - Shows the current date and time for the selected location
- **Fully Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Beautiful UI/UX** - Modern gradient background, smooth interactions, and hover effects

## Technology Stack

- **Frontend Framework**: Vanilla JavaScript (ES6+)
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with gradients, flexbox, and CSS Grid
- **API Integration**: OpenWeatherMap API for real-time weather data
- **Icons**: Font Awesome 7.0.1 for weather and interface icons
- **Responsive Design**: Mobile-first approach with media queries

## Project Structure

```
Weather Application/
├── index.html                 # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css         # Styling with responsive design
│   └── js/
│       └── script.js          # Application logic and API integration
└── README.md                  # Project documentation
```

## Installation & Setup

1. **Clone or Download** the repository to your local machine

2. **Open the Application**:
   - Navigate to the project directory
   - Open `index.html` in your web browser
   - No installation or build process required

3. **Start Using**:
   - The application loads with default city (Islamabad)
   - Use the search bar to find weather for any city
   - Results update in real-time

## How to Use

1. **View Default Weather**: The application automatically loads weather data for Islamabad on startup
2. **Search for a City**: 
   - Type any city name in the search box
   - Press Enter or click the search icon
   - Weather information updates instantly
3. **View Weather Details**:
   - Current temperature and condition
   - Min/Max temperatures
   - Feels like temperature
   - Humidity level
   - Wind speed
   - Atmospheric pressure

## API Information

This application uses the **OpenWeatherMap API** to fetch weather data.

- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parameters**: 
  - `q`: City name
  - `units`: Metric (Celsius)
  - `APPID`: API key for authentication

*Note: Replace the API key in `script.js` with your own from [OpenWeatherMap](https://openweathermap.org/api) for production use.*

## Responsive Design Breakpoints

- **Desktop**: Full layout with 2-column weather cards grid
- **Tablet (≤768px)**: Adjusted spacing and font sizes
- **Mobile (≤480px)**: Single column layout with optimized components
- **Small Mobile (≤375px)**: Compact design for smaller screens

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Key Features Explained

### Weather Search
Users can enter any city name to fetch current weather conditions. The application validates city names through the API and displays an error if the city is not found.

### Data Display
All weather metrics are presented in an organized card layout with intuitive icons, making it easy to understand weather conditions at a glance.

### Responsive Layout
The application uses CSS Grid and Flexbox to create a flexible layout that adapts seamlessly across all device sizes.

### Location Information
The app displays the country name alongside the city using the Intl API for internationalization support.

## Future Enhancements

- Extended forecast (5-day/7-day weather prediction)
- Weather alerts and warnings
- Location-based weather detection (geolocation)
- Temperature unit toggle (Celsius/Fahrenheit)
- Dark mode theme
- Weather history and favorites
- Local storage for searched cities

## License

This project is open-source and available for personal and educational use.

## Support

For issues, suggestions, or improvements, please feel free to contribute to this project.

---

**Developed with** ❤️ **for weather enthusiasts and web development learners**
