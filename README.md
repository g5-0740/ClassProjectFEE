# React Class Projects

This repository contains three React.js projects developed as part of my Front-End Engineering coursework. These projects demonstrate concepts such as React components, hooks, API integration, routing, state management and database connectivity.

## Projects

### 1. Carousel – Image Carousel Application

An interactive image carousel built using React.js and the Swiper library. It supports automatic image sliding, navigation arrows and pagination.

**Technologies:** React.js, Swiper, CSS.

![Carousel Application](./ClassProjects/Carousel.jpg)

### 2. MoviesApp – Movie Browsing Application

A movie browsing application that fetches movie information from the TMDB API. It includes movie search with debouncing, Axios API requests and infinite scrolling to load additional movies.

**Technologies:** React.js, Axios, TMDB API, CSS.
![Movie Application](./ClassProjects/MovieApp.png)

### 3. StudentsApp – Student Record Management System

A student management application designed to support authentication and CRUD operations (Create, Read, Update and Delete) for student records.

**Technologies:** React.js, Supabase, Zustand, React Router, React Toastify, CSS.
![StudentApp Home Page](ClassProjects/StudentApp1.png)

![Add Student Record](ClassProjects/StudentApp2.png)

## Key Concepts Practised

- React Components and Hooks
- State Management
- API Integration
- Axios
- React Router
- Debouncing
- Infinite Scrolling
- Authentication
- CRUD Operations
- Notifications
- Third-party Libraries

## Installation and Setup

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and configure the required environment variables:

   ```env
   VITE_TMDB_API_KEY=your_tmdb_api_key
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

## Note

These projects are part of my learning and coursework. StudentsApp requires Supabase configuration, including database setup and access policies, before all backend features can be used.
