# 🌦️ WeatherPro App

A modern, responsive, and animated **Weather Application** built with **React, Vite, TailwindCSS, and Framer Motion**.  
It provides **real-time weather updates** using the [OpenWeather API](https://openweathermap.org/api).  

---

## 📖 About the Project
This project is designed to give users a clean and beautiful interface to check **current, hourly, and weekly forecasts**.  
It is built with **UI/UX principles** in mind, ensuring smooth animations, responsiveness, and accessibility.  

Users can:
- Get the **current weather** of their location.
- View a **24-hour hourly forecast**.
- See the **5-day weather forecast**.
- Access additional details like humidity, wind speed, and chance of rain.

---

## ✨ Features
- 🌍 Location-based weather using Geolocation API.  
- ⏱️ Hourly & Weekly forecasts.  
- 🎨 Beautiful UI with glassmorphism + gradients.  
- 📱 Fully responsive (mobile-first).  
- ⚡ Fast performance with **React + Vite**.  
- 🎬 Smooth animations with **Framer Motion**.  
- 🌐 Integrated **OpenWeather API**.  

---

## 🛠️ Tech Stack
- ⚛️ **React (Vite)** – Frontend framework  
- 🎨 **Tailwind CSS** – Styling and responsive design  
- 🎬 **Framer Motion** – Animations  
- ☁️ **OpenWeather API** – Weather data source  

---

## ⚙️ How It Works
1. On load, the app asks for **location permission**.  
2. Using **Geolocation API**, it fetches user coordinates.  
3. Calls **OpenWeather API** to get current, hourly, and weekly weather data.  
4. Displays results with **animated UI** and smooth transitions.  

---

## 🔑 OpenWeather API
We use the **[OpenWeather One Call API](https://openweathermap.org/api/one-call-3)** to fetch:
- Current weather  
- Hourly forecast (24 hours)  
- Daily forecast (5 days)  

You need to generate your **API key** from OpenWeather and add it to your environment variables.  

## 📂 Project Structure
```text
weather-app/
│
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable components (Header, Footer, Forecasts, etc.)
│   ├── App.jsx           # Root component
│   ├── index.css         # Global styles
│   └── main.jsx          # App entry point
│
├── .env                  # Environment variables (API Key)
├── package.json          # Dependencies & scripts
└── README.md             # Project documentation
```

⚙️ How to Run Locally
---------------------

Get the app running on your machine in minutes:

1.  git clone https://github.com/pragadasunil/React-Weather-App.git
2.  cd react-weather-app
3.  npm install
4.  **Get OpenWeatherMap API Key:**
    
    *   Sign up free: [OpenWeatherMap API](https://openweathermap.org/api)
        
    *   Copy your API key.
        
5. Configure .env File: Create a .env file in the project root:
      * VITE\_OPENWEATHER\_API\_KEY=YOUR\_OPENWEATHERMAP\_API\_KEY\_HERE
    
6.  npm run dev
7.  View the app at http://localhost:5173 in your browser.

------------------------------------------

## 🚀 Future Enhancements
- Add dark mode support  
- Implement user authentication & profiles  
- Improve mobile responsiveness  
- Add more animations and transitions  
- Integration with external APIs for real-time data  

## 🔗 Live Demo
[Click here to view the live demo](https://weatherpro-sp.netlify.app)

-----------------

## 👨‍💻 Author
**Sunil Pragada**  

- 🌐 [Portfolio](https://sunilpragada.pythonanywhere.com/)  
- 🐙 [GitHub](https://github.com/pragadasunil)  
- 💼 [LinkedIn](https://www.linkedin.com/in/sunilpragada/)  
- ✉️ [Email](mailto:sunilpragada@gmail.com) 

