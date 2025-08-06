# 🌦️ Weather App

A simple React-based Weather App that allows users to search for current weather conditions of any city using the OpenWeatherMap API. Built using **React.js** and **Material UI (MUI)** for a clean and responsive UI.

## 📸 Screenshot

![Weather App Screenshot](https://plus.unsplash.com/premium_photo-1673081112888-f877c594ad18?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)


---

## 🚀 Features

- 🌍 Search weather by city name
- 🌡️ Display temperature in Celsius, humidity, and weather description
- 🎨 Clean, modern, and responsive UI with Material UI components
- 🛡️ Basic error handling for invalid city names or network issues

---

## 🛠️ Tech Stack

- **React.js**: A JavaScript library for building user interfaces.
- **Material UI (MUI)**: A popular React UI framework for faster and easier web development.
- **OpenWeatherMap API**: Used to fetch current weather data.

---

## 🔧 Setup and Installation

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### **Prerequisites**

Make sure you have [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed on your system.

### **Steps**

1.  **Clone the repository**
    Open your terminal and run the following command:
    ```bash
    git clone [https://github.com/your-github-username/weather-app.git](https://github.com/your-github-username/weather-app.git)
    cd weather-app
    ```

2.  **Install dependencies**
    Install all the required npm packages.
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**
    This project requires an API key from OpenWeatherMap to fetch weather data.
    - Go to [OpenWeatherMap](https://openweathermap.org/api) and sign up to get your free API key.
    - In the root directory of the project, create a new file named `.env`.
    - Add your API key to the `.env` file like this:
      ```env
      REACT_APP_OPENWEATHERMAP_API_KEY=your_api_key_here
      ```
      **Note:** The `REACT_APP_` prefix is required by Create React App to load the variable into the application.

4.  **Run the application**
    Start the local development server.
    ```bash
    npm start
    ```
    The application will open automatically in your browser at `http://localhost:3000`.

---

## 📖 How to Use

Once the application is running:
1.  You will see a search bar at the top of the page.
2.  Enter the name of any city in the world.
3.  Press the **Enter** key or click the search icon.
4.  The current weather information for that city will be displayed on a card below the search bar.

---

## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".

1.  **Fork** the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a **Pull Request**

---

## 📄 License

This project is distributed under the MIT License. See the `LICENSE.txt` file for more information.