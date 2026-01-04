# RESTful Contact API (Node.js + Express + MongoDB)

A simple REST API to manage contacts using **Node.js**, **Express**, and **MongoDB**.
It supports full CRUD operations: Create, Read, Update, and Delete.

## Features
- Get all contacts
- Get a contact by ID
- Add a new contact
- Update a contact by ID
- Delete a contact by ID
- CORS enabled for frontend integration
- JSON request/response

## Tech Stack
- Node.js
- Express.js
- MongoDB (MongoDB Driver)
- CORS

## Project Setup

1) Install dependencies
```bash
npm install
```

2) Start MongoDB
Make sure MongoDB is running locally:
URL: mongodb://localhost:27017
Database: DBContact
Collection: contact

3) Run the server
```bash
node server.js
```

Server runs on:
http://localhost:3000

API Endpoints
GET /contacts → Get all contacts
GET /contacts/:id → Get contact by ID
POST /contacts → Add new contact
PUT /contacts/:id → Update contact
DELETE /contacts/:id → Delete contact

Example Contact JSON
{
  "name": "John Doe",
  "phone": "12345678",
  "email": "john@example.com"
}

Author
Abir Ouelhazi
