# Notification Service API

A basic notification service API built with NestJS using in-memory database.

## Features

- Create notifications
- Get all notifications
- Get notification by ID
- Update notification status
- Delete notifications
- Filter notifications by status

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

## API Endpoints

### Create Notification
- **POST** `/notifications`
- Body: `{ "title": "string", "message": "string", "userId": "string" }`

### Get All Notifications
- **GET** `/notifications`
- Query params: `status` (optional): unread | read | archived

### Get Notification by ID
- **GET** `/notifications/:id`

### Update Notification Status
- **PATCH** `/notifications/:id`
- Body: `{ "status": "read" | "unread" | "archived" }`

### Delete Notification
- **DELETE** `/notifications/:id`

## Default Port

The application runs on `http://localhost:3000`
