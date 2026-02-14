# COS202 API – TastyBites Backend

A NestJS backend application developed for my COS202 Project.

This API manages restaurant customer records and order history data for the TastyBites web application.

## 📖 Data Structure

The system includes two related tables:

### Customer Profile

- First Name
- Surname
- Middle Name
- Date of Birth
- Home Address
- Date of Registration
- Developer Boolean Field (\_matriculationNumber)

### Order History

- Order Date
- Menu Item Ordered
- Special Instructions
- Payment Method
- Next Reservation Date

Relationship:
One Customer → Many Orders (One-to-Many)

## 🏗️ Architecture

This backend follows the required three-tier structure:

Web Server  
↕  
NestJS Application Layer  
↕  
Database Layer

## 🚀 Features

- RESTful API endpoints
- Full CRUD operations
- Modular NestJS structure
- Separation of concerns (Controller, Service, Module)

## 🛠️ Tech Stack

- NestJS
- TypeScript
- Node.js
- Express
- Database integration

## ⚙️ Installation

```bash
npm install
npm run start:dev
```
