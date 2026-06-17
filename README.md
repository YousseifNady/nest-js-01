# NestJS CRUD API

A RESTful CRUD API built with **NestJS** and **TypeScript**, demonstrating the fundamentals of building scalable and maintainable backend applications using Nest's modular architecture and dependency injection system.

The project showcases how to structure a backend application following software engineering principles such as separation of concerns, modular design, DTO validation, and layered architecture.

---

## 📖 Overview

This project provides a simple CRUD API that allows clients to create, retrieve, update, and delete resources through RESTful endpoints.

The application is organized using NestJS modules, controllers, and services to maintain a clean and extensible architecture.

---

## 🏗️ Architecture

```text
Client
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Data Layer
```

### Request Flow

```text
HTTP Request
      │
      ▼
 Controller
      │
      ▼
  Service Layer
      │
      ▼
 Data Access Layer
      │
      ▼
   Database
```

---

## ✨ Features

* RESTful CRUD endpoints
* Modular architecture using NestJS modules
* TypeScript support
* Dependency Injection (DI)
* DTO-based request validation
* Separation of concerns
* Structured project organization
* Error handling using NestJS exception system
* Scalable and maintainable codebase

---

## 🛠️ Technologies

* Node.js
* NestJS
* TypeScript
* npm

---

## 📂 Project Structure

```text
src/
├── modules/
├── controllers/
├── services/
├── dto/
├── entities/
├── app.module.ts
└── main.ts
```

---

## 🚀 Getting Started

### Prerequisites

* Node.js 20+
* npm

### Clone the Repository

```bash
git clone https://github.com/YousseifNady/nestjs-crud-api.git
cd nestjs-crud-api
```

### Install Dependencies

```bash
npm install
```

### Run in Development Mode

```bash
npm run start:dev
```

The application will start on:

```text
http://localhost:3000
```

---

## 📚 Example Endpoints

### Get All Resources

```http
GET /resources
```

### Get Resource By Id

```http
GET /resources/:id
```

### Create Resource

```http
POST /resources
```

### Update Resource

```http
PATCH /resources/:id
```

### Delete Resource

```http
DELETE /resources/:id
```

---

## 🎯 Learning Objectives

This project demonstrates practical usage of:

* NestJS Modules
* Controllers and Routing
* Services and Dependency Injection
* DTOs and Validation
* RESTful API Design
* TypeScript for Backend Development
* Modular Application Architecture
* Layered Software Design Principles

---

## 🚀 Future Improvements

* Database integration
* Authentication and Authorization
* Swagger/OpenAPI documentation
* Docker support
* Unit and Integration Testing
* Pagination and Filtering
* Logging and Monitoring

---

## 📄 License

This project is intended for learning purposes and demonstrates how to build RESTful APIs using NestJS and TypeScript while following clean and maintainable architectural practices.
