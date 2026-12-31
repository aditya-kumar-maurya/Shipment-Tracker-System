
# Shipment Tracker System

## Project Overview

Shipment Tracker System is a full-stack web application designed to help logistics staff manage shipments, track delivery status, and monitor shipment statistics through an interactive dashboard.

The application integrates a React frontend, a FastAPI backend, and a PostgreSQL database hosted on Supabase.

## Features

- Interactive shipment dashboard
- Add new shipments
- Track shipments using tracking numbers
- View all shipments
- Update shipment delivery status
- Automatic dashboard statistics updates
- Duplicate tracking number validation
- Invalid tracking number handling
- Persistent database storage
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

### Database
- PostgreSQL
- Supabase

### Development Tools
- VS Code
- Git
- GitHub
- Swagger UI

## System Architecture

React Frontend → FastAPI REST API → SQLAlchemy ORM → PostgreSQL Database

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /shipments | Get all shipments |
| POST | /shipments | Add a new shipment |
| GET | /shipments/{tracking_number} | Track a shipment |
| PUT | /shipments/{tracking_number} | Update shipment status |

## Shipment Status

- In Transit
- Out for Delivery
- Delivered

## Dashboard Statistics

- Total Shipments
- In Transit
- Out for Delivery
- Delivered

Dashboard statistics automatically update whenever a shipment is added or its status is changed.

## Installation and Setup

### 1. Create Virtual Environment

```bash
python -m venv venv
```

### 2. Activate Virtual Environment (Windows)

```powershell
.\venv\Scripts\Activate.ps1
```

### 3. Install Backend Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Database

Create a `.env` file inside the backend folder and configure your PostgreSQL database connection using the environment variable required by database.py.

Database credentials are not included in this repository for security reasons.

### 5. Start Backend Server

```bash
cd backend
uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

Swagger API Documentation: http://127.0.0.1:8000/docs

### 6. Start Frontend Server

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## Future Enhancements

- User authentication
- Role-based access control
- Real-time shipment location tracking
- Email and SMS notifications
- Advanced shipment analytics

## Developer

**Aditya Kumar Maurya**

B.Tech - Computer Science and Engineering

## Conclusion

This project demonstrates full-stack web development, REST API integration, database management, and dynamic dashboard functionality using modern web technologies.
