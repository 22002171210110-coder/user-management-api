# User Management API

A simple Node.js/Express API for managing users with CRUD operations, validation, and authentication middleware.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete users
- **Data Validation**: Validates email format, age range, and data types
- **Authentication Middleware**: Protects POST, PUT, and DELETE endpoints with token-based authentication
- **Logging Middleware**: Logs all incoming requests with timestamps
- **RESTful API**: Clean and RESTful endpoint design

## Project Structure

```
├── middleware/
│   ├── logger.js       # Request logging middleware
│   ├── auth.js         # Authentication middleware
│   └── validation.js   # User data validation middleware
├── routes/
│   └── users.js        # User CRUD endpoints
├── server.js           # Main application file
├── package.json        # Project dependencies
└── .gitignore         # Git ignore file
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the API

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The API will run on `http://localhost:3000`

## API Endpoints

### Public Endpoints

- **GET /health** - Check API status
- **GET /users** - Retrieve all users
- **GET /users/:id** - Retrieve a specific user by ID

### Protected Endpoints (Require Authentication)

All protected endpoints require the `Authorization` header with format: `Bearer valid-token`

- **POST /users** - Create a new user
  ```json
  {
    "name": "John",
    "email": "john@example.com",
    "age": 30
  }
  ```

- **PUT /users/:id** - Update a user
  ```json
  {
    "name": "Updated Name",
    "email": "newemail@example.com",
    "age": 31
  }
  ```

- **DELETE /users/:id** - Delete a user

## Authentication

For protected endpoints, include the following header:
```
Authorization: Bearer valid-token
```

## Validation

The API validates user data:
- **name**: Must be a string
- **email**: Must be a valid email format
- **age**: Must be a number between 0 and 150

## Implementation Details

- **Middleware**: Uses Express middleware for logging, authentication, and validation
- **Error Handling**: Comprehensive error handling with appropriate HTTP status codes
- **In-Memory Database**: Uses an array to store users (resets on server restart)

## License

MIT
