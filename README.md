WeatherOn is a real-time weather dashboard I built to transition from tutorial tracking to writing independent full-stack code. Designed as a practical project following my web development bootcamps, it moves away from standard static layouts to create an interactive experience that adapts directly to live weather conditions.

The app uses the browser's native Geolocation API to automatically find your current location and display local weather data as soon as the page loads. If location access is turned off, the application smoothly defaults to a pre-configured Indian city to keep the layout active.

What I Learned & Implemented:
Handling Asynchronous JavaScript: I used modern async/await and optimized the performance by using Promise.all to fetch the current weather and the 5-day forecast at the exact same time, cutting down network loading lag.

Working with REST APIs: I learned how to connect to third-party endpoints, parse deeply nested JSON objects, and clean up raw numbers (like using math functions to round temperatures into readable integers).

Dynamic DOM Manipulation & CSS: Instead of hardcoding values, the app creates HTML elements on the fly from data arrays. It also reads the weather description (like "Rain" or "Clear") and dynamically injects custom CSS classes to change the background gradients and icons to match the vibe outside.

Defensive Coding & Error Catching: I built structured try-catch blocks to protect the app. If a user makes a typo in a city name, searches with an empty input box, or loses internet connectivity, the application intercepts the error gracefully and displays a clean alert card instead of crashing.
