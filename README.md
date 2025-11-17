# Authentication System - .NET 10 + Angular 20

ระบบสมัครสมาชิกและเข้าสู่ระบบที่ใช้ ASP.NET Core 10 (Web API) เป็น Backend และ Angular 20 เป็น Frontend

## Tech Stack

- **Backend**: ASP.NET Core 10 (Web API)
- **Frontend**: Angular 20
- **Database**: PostgreSQL
- **Password Hashing**: BCrypt
- **Authentication**: JWT (JSON Web Token)

## โครงสร้างโปรเจกต์

```
.
├── Backend/          # ASP.NET Core Web API
│   ├── Controllers/  # API Controllers
│   ├── Models/       # Data Models
│   ├── Data/         # DbContext
│   └── Program.cs    # Application Entry Point
└── Frontend/         # Angular Application
    ├── src/
    │   └── app/
    │       ├── components/  # Login & Register Components
    │       └── services/    # Auth Service
    └── angular.json
```

## ข้อกำหนดเบื้องต้น

1. **.NET SDK 10.0** - [Download](https://dotnet.microsoft.com/download)
2. **Node.js 18+** และ **npm** - [Download](https://nodejs.org/)
3. **PostgreSQL** - [Download](https://www.postgresql.org/download/)

## การติดตั้งและรันโปรเจกต์

### 1. ติดตั้ง PostgreSQL

ติดตั้ง PostgreSQL และสร้าง database:

```sql
CREATE DATABASE authdb;
```

### 2. ตั้งค่า Connection String

แก้ไข `Backend/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=authdb;Username=postgres;Password=YOUR_PASSWORD"
  }
}
```

### 3. รัน Backend (ASP.NET Core)

```bash
cd Backend
dotnet restore
dotnet run
```

Backend จะรันที่: `http://localhost:5036`

Swagger UI: `http://localhost:5036/swagger`

### 4. รัน Frontend (Angular)

เปิด terminal ใหม่:

```bash
cd Frontend
npm install
ng serve
```

Frontend จะรันที่: `http://localhost:4200`

## API Endpoints

### Register (สมัครสมาชิก)

**POST** `/api/auth/register`

Request Body:

```json
{
  "username": "testuser",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "message": "User registered successfully"
}
```

### Login (เข้าสู่ระบบ)

**POST** `/api/auth/login`

Request Body:

```json
{
  "username": "testuser",
  "password": "password123"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Current User (ดึงข้อมูลผู้ใช้ปัจจุบัน)

**GET** `/api/auth/me`

**Headers:**

```
Authorization: Bearer {token}
```

Response:

```json
{
  "success": true,
  "message": "User retrieved successfully",
  "username": "testuser"
}
```

## ฟีเจอร์

- ✅ สมัครสมาชิก (Register)
- ✅ เข้าสู่ระบบ (Login) พร้อม JWT Token
- ✅ Password Hashing ด้วย BCrypt
- ✅ JWT Authentication
- ✅ Get Current User (/me endpoint)
- ✅ Dashboard แสดง Username
- ✅ Validation สำหรับ Username และ Password
- ✅ CORS Configuration สำหรับ Angular

## การใช้งาน

1. เปิดเบราว์เซอร์ไปที่ `http://localhost:4200`
2. คลิก "สมัครสมาชิก" เพื่อสร้างบัญชีใหม่
3. กรอก Username (อย่างน้อย 3 ตัวอักษร) และ Password (อย่างน้อย 6 ตัวอักษร)
4. หลังจากสมัครสำเร็จ จะ redirect ไปหน้า Login
5. ใช้ Username และ Password ที่สมัครไว้เพื่อเข้าสู่ระบบ
6. หลังจาก Login สำเร็จ จะได้รับ JWT Token และ redirect ไปหน้า Dashboard
7. Dashboard จะแสดง Username ที่ดึงมาจาก `/api/auth/me` endpoint

## License

MIT
