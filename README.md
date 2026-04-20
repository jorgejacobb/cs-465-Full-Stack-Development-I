# Travlr Getaways - Full Stack Web Application

## Overview

Travlr Getaways is a full stack travel booking web application developed during CS 465 Full Stack Development I. The project includes both a customer-facing website and an administrative single-page application (SPA) used to manage travel packages.

The final version of the project includes secure authentication for administrators using JSON Web Tokens (JWT), full CRUD functionality, API integration, and a MongoDB database.

---

# Features

## Customer Side

- Browse available travel trips
- View destination information
- Responsive travel website layout
- Dynamic trip data rendered from database

## Admin Side

- Secure login authentication
- View all trips
- Add new trips
- Edit existing trips
- Delete trips
- Protected admin routes

---

# Technologies Used

## Frontend

- Express Handlebars
- HTML5
- CSS3
- JavaScript
- Angular
- TypeScript
- Bootstrap

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Security

- JWT Authentication
- Protected API routes

## Testing Tools

- Postman
- Browser Dev Tools

---

# Architecture

This project used two types of frontend development.

## Express HTML Frontend

The customer-facing side used Express with Handlebars templates. Pages were rendered server-side and delivered as complete HTML pages.

### Benefits:

- Simple structure
- Fast initial page load
- Good for informational public pages

## Angular SPA Frontend

The admin side used Angular as a single-page application. Instead of reloading pages, Angular dynamically updated content through components and API calls.

### Benefits:

- Faster user experience
- Reusable UI components
- Better for admin dashboards
- Easier state management

---

# Why MongoDB Was Used

MongoDB was used because it stores data in flexible JSON-like documents. This worked well for trip objects that contained fields such as:

- tripCode
- name
- length
- start date
- resort
- price
- image
- description

MongoDB integrates naturally with JavaScript and Node.js, making development faster and more efficient.

---

# Functionality

## JSON vs JavaScript

JSON (JavaScript Object Notation) is a text-based data format used to transfer data.

JavaScript is a programming language used to build logic and application behavior.

Example:

- Backend sends trip data as JSON
- Angular receives JSON
- Frontend displays trips to users

JSON connected the frontend and backend throughout the project.

## Refactoring Examples

During development, code was refactored multiple times to improve organization and efficiency.

Examples:

- Moved API logic into controllers
- Created reusable Angular components like Trip Card
- Created TripDataService for HTTP requests
- Separated routes, models, and services

### Benefits:

- Cleaner code
- Easier debugging
- Better scalability
- Reusable components save time

---

# Testing

Testing was an important part of the project.

## API Methods Tested

- GET → retrieve trips
- POST → add trips
- PUT → update trips
- DELETE → remove trips
- POST login → authenticate users

## Endpoints Tested

Examples:

- /api/trips
- /api/trips/:tripCode
- /api/login

## Security Testing

JWT tokens were tested by:

- Logging in successfully
- Receiving token
- Adding token to Authorization header
- Testing protected routes
- Confirming unauthorized users received errors

This showed how security adds another layer to full stack testing.

---

# Reflection

This course helped me move closer to my professional goals in software development and web engineering.

Before this course, I had experience with coding basics. After completing this project, I now understand how real full stack applications are structured from frontend to backend.

Skills developed include:

- REST API development
- Angular SPA development
- MongoDB database integration
- Authentication with JWT
- CRUD operations
- Debugging frontend/backend issues
- GitHub version control
- Project organization

This project gave me practical experience that can be shown to employers and added strong portfolio value.

---

# Author

Jorge Jacob  
Computer Science Student  
Southern New Hampshire University
