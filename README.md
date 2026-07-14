# Weather Application 🌤️

**Live Demo:** [View App](https://weather-application-tau-silk.vercel.app/)

A full-stack weather app with a vanilla JS frontend and a secure Node.js serverless backend on Vercel.

## Features

- Search weather for any city globally
- Displays: temperature, feels like, min/max, humidity, wind, pressure
- Dynamic weather icons and descriptions
- Fully responsive design
- Secure – API keys stored on the server (never exposed to the client)

## Tech Stack

- **Frontend:** Vanilla JS, HTML5, CSS3, Font Awesome
- **Backend:** Node.js (Serverless on Vercel)
- **API:** OpenWeatherMap

## Project Structure
weather-app/

├── index.html

├── package.json

├── .gitignore

├── .env (local – DO NOT COMMIT)

├── api/

    └── weather.js # Serverless API route

└── assets/

      └── css/style.css

      └── js/script.js

text

## Local Setup

1. Clone the repo
2. Create a `.env` file in the root:
OPENWEATHER_API_KEY=your_api_key_here

text
3. Run with Vercel CLI:
```bash
vercel dev
Open http://localhost:3000

Deployment
Push to GitHub.

Import project on Vercel.

Add OPENWEATHER_API_KEY in Environment Variables.

Deploy.

Note: Never commit your .env file – it's already in .gitignore.
```

## License

This project is open-source and available for personal and educational use.

## Support

For issues, suggestions, or improvements, please feel free to contribute to this project.

---

**Developed with** ❤️ **for weather enthusiasts and web development learners by Ubaidullah**
