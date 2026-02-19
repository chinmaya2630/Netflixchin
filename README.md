# Netflix Movie App

A Netflix-style movie web application built with React, Vite, Tailwind CSS, and React Router.

## Features

- 🔐 User Authentication (Signup/Login) with LocalStorage
- 🎬 Movie Search using OMDB API
- 📱 Responsive Design with Netflix-style dark theme
- 🎨 Modern UI with smooth animations
- 🔍 Movie Details Page with comprehensive information
- 🛡️ Protected Routes

## Tech Stack

- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **LocalStorage** - Authentication storage
- **OMDB API** - Movie data

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
 ├── pages/
 │     ├── Signup.jsx
 │     ├── Login.jsx
 │     ├── Dashboard.jsx
 │     ├── MovieDetails.jsx
 ├── components/
 │     ├── Navbar.jsx
 │     ├── MovieCard.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

## Usage

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Search**: Use the search bar to find movies
4. **View Details**: Click on any movie card to see detailed information
5. **Logout**: Click the logout button to sign out

## API

This app uses the [OMDB API](http://www.omdbapi.com/) for movie data.

## License

MIT
