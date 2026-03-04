# Piga Kura - Voting System

A secure web-based voting platform with OTP verification.

## Issues Fixed

### 1. Authentication Mismatch
- **Problem**: JavaScript used phone for login but PHP expected email
- **Fix**: Updated login.php to use phone field and fixed HTML forms

### 2. Database Schema Issues
- **Problem**: Missing phone field in registration, malformed config.php
- **Fix**: Added phone field to registration, cleaned up config.php syntax

### 3. Security Vulnerabilities
- **Problem**: Missing input validation and sanitization
- **Fix**: Added comprehensive validation in all PHP files

### 4. Session Management
- **Problem**: Improper OTP session handling
- **Fix**: Enhanced session cleanup and validation

### 5. Form Field Mismatch
- **Problem**: HTML forms didn't match JavaScript expectations
- **Fix**: Updated login.html and register.html to use correct field order

## Setup Instructions

### 1. Database Setup
```sql
-- Run the database.sql file to create the required tables
mysql -u root -p < database.sql
```

### 2. Web Server Configuration
- Place files in your web server directory (e.g., htdocs, www)
- Ensure PHP and MySQL are running
- Update API_URL in auth.js if needed

### 3. Database Configuration
Update php/config.php with your database credentials:
```php
$host = 'localhost';
$dbname = 'piga_kura_db';
$username = 'root';
$password = '';
```

### 4. File Structure
```
PigaKura/
├── php/
│   ├── config.php
│   ├── login.php
│   ├── register.php
│   ├── send_otp.php
│   └── verify_otp.php
├── images/
├── *.html (pages)
├── *.js (scripts)
├── *.css (styles)
└── database.sql
```

## Features
- Secure user registration and login
- OTP verification via email
- Responsive design
- Vote tracking and results
- Modern UI/UX

## Security Improvements Made
- Input validation and sanitization
- Password hashing
- SQL injection prevention
- XSS protection
- Proper session management
- Error handling without information disclosure

## Usage
1. Register with name, ID number, phone, and email
2. Verify account with OTP sent to email
3. Login with phone number and password
4. Complete OTP verification
5. Access voting dashboard

## Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+