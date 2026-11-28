# 🌱 SarunenaLK

> Smart Agriculture Platform for Modern Farmers

---

## 📖 About

SarunenaLK is a modern Smart Agriculture Platform developed to assist farmers using digital technologies and Artificial Intelligence.

The platform provides intelligent farming recommendations, weather forecasting, AI assistance, crop management, market information, and educational resources to improve agricultural productivity and sustainability.

Our vision is to make agriculture smarter, more efficient, and more profitable for every farmer.

---

## 🌟 Features

- 🌾 Smart Crop Recommendations
- 🤖 AI Farming Assistant (Sarunena AI)
- 🌦️ Real-Time Weather Forecast
- 🌱 Crop Monitoring
- 🦠 Pest & Disease Identification
- 💧 Irrigation Recommendations
- 📊 Farm Analytics Dashboard
- 💹 Market Price Updates
- 📚 Agricultural Knowledge Base
- 🌍 Multi-language Support (English, Sinhala, Tamil)
- 📱 Fully Responsive Design
- 🔔 Smart Notifications
- 📍 Location-Based Farming Advice
- 👨‍🌾 Farmer Community
- 👨‍🌾 Local farmer demo profiles
- 🎨 Enhanced Theme System (6 themes: Emerald, Gold, Clay, Ocean, Midnight, Sunset)
- 🧩 Smart Utilities Hub with integrated tools

---

## 🚀 Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- Bootstrap / Tailwind CSS

### Backend

- Node.js
- Express.js

### Database

- MongoDB

### AI & APIs

- Google Gemini API
- Weather API
- Maps API

#### Configure the AI assistant

For local development, copy `.env.example` to `.env` and set `GEMINI_API_KEY` or `HUGGINGFACE_API_KEY`. `AI_PROVIDER` selects the provider when both keys are present; otherwise the app automatically uses the available provider. For deployment, configure the provider key as a server-side environment secret on the hosting platform; do not publish `.env` or put a real key in client-side settings. Restart the server after changing its configuration. Users do not need to enter or attach a key in the assistant.

The assistant reports when the server has no provider configured or a configured provider request fails; it does not present local guidance as a live AI answer.

#### Build and run

Run `npm run build` to create the production client and server bundles, then `npm start` to serve them. Deploy both bundles together and set the `PORT` environment variable if the hosting platform requires a specific port.

### Deployment

- Vercel
- Netlify
- Render

---

## 🎯 Main Modules

### 🌾 Smart Crop Advisor

Provides AI-powered crop recommendations based on:

- Soil Type
- Climate
- Season
- Rainfall
- Location

---

### 🤖 AI Assistant

An intelligent chatbot capable of answering farming-related questions such as:

- Crop cultivation
- Fertilizer usage
- Disease prevention
- Harvesting
- Market trends

---

### 🌦 Weather Center

Displays

- Current Weather
- 7-Day Forecast
- Rain Alerts
- Temperature
- Humidity
- Wind Speed

---

### 📈 Dashboard

Interactive dashboard displaying

- Crop Statistics
- Farm Performance
- Weather Summary
- AI Recommendations
- Recent Activities

---

### 📚 Knowledge Center

Provides

- Farming Articles
- Video Tutorials
- Best Practices
- Government Resources
- Agricultural Guides

---

### 💹 Market Information

Provides

- Vegetable Prices
- Fruit Prices
- Grain Prices
- Market Trends
- Nearby Markets

---

## 🔒 Security

- The current sign-in flow is a local demo profile only; it does not authenticate users or protect account data.
- Demo profile state is kept in the browser session and is cleared when that session ends.
- Do not use the prototype to store sensitive or personal information.
- Add a real server-side authentication provider before production use.
- Input Validation
- Secure API Integration

---

## 📱 Responsive Design

SarunenaLK works seamlessly across

- Desktop
- Laptop
- Tablet
- Mobile

---

## 🎨 Design Philosophy

Our UI follows

- Clean Interface
- Nature-inspired Colors
- Accessibility Standards
- Fast Performance
- User-Friendly Navigation

---

## 🌍 Vision

To digitally transform agriculture by providing intelligent tools that empower farmers, improve productivity, and support sustainable farming practices.

---

## 🎯 Mission

- Empower farmers through technology.
- Promote sustainable agriculture.
- Increase farming efficiency.
- Improve crop productivity.
- Make AI accessible to everyone.

---

## 👥 Target Users

- Farmers
- Agricultural Officers
- Researchers
- Students
- Agribusiness Companies
- Home Gardeners

---

## 🚀 Future Improvements

- IoT Sensor Integration
- Drone Monitoring
- Satellite Crop Analysis
- Machine Learning Predictions
- Mobile App
- Voice Assistant
- Offline Mode
- Smart Irrigation Automation

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## ❤️ Acknowledgements

Special thanks to the open-source community, agricultural experts, and everyone who contributed to making SarunenaLK possible.

---

# 🌱 SarunenaLK

### Smart Farming • Better Harvest • Sustainable Future

Developed By:<br>
<b>Sinura Perera</b><br>
<b>Vihas Kodithuwakku</b><br>
<b> Dulnith Bandara</b><br>
