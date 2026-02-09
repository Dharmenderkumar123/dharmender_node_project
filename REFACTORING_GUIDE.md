# Model and Controller Refactoring Guide

## Overview
This project has been refactored from function-based models and controllers to a proper class-based structure using Sequelize ORM patterns.

## Changes Made

### 1. Models Refactored to Classes

#### Before (Function-based):
```javascript
module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', { /* fields */ });
    return User;
};
```

#### After (Class-based):
```javascript
const { Model } = require('sequelize');

class User extends Model {
    static init(sequelize, DataTypes) {
        return super.init({ /* fields */ }, { sequelize, modelName: 'User' });
    }
    
    static associate(models) { /* associations */ }
    
    // Custom methods
    static async findByEmail(email) { /* implementation */ }
}

module.exports = User;
```

### 2. Controllers Refactored to Classes

#### Before (Function exports):
```javascript
const register = async (req, res) => { /* implementation */ };
module.exports = { register };
```

#### After (Class-based):
```javascript
class AuthController {
    static async register(req, res) { /* implementation */ }
}
module.exports = AuthController;
```

### 3. New Models Added
- **ContactModel**: Handles contact management with proper relationships
- All models now have custom static methods for common operations

### 4. Enhanced Controllers
- **AuthController**: User registration and login with proper password hashing
- **UserController**: User management and freelancer listing
- **DashboardController**: Contact management (CRUD operations)
- **ServiceController**: Service management
- **FreelancerController**: Freelancer-specific service management

## Model Structure

### User Model
- **Fields**: id, name, email, password, role
- **Methods**: 
  - `findByEmail(email)`
  - `createUser(userData)`
  - `getFreelancers(serviceIds)`
  - `validatePassword(password)`
  - `hashPassword(password)`

### Service Model
- **Fields**: id, name, icon
- **Methods**:
  - `getAllServices()`
  - `getServiceById(id)`
  - `createService(serviceData)`

### FreelancerModel
- **Fields**: id, user_id, service_id, status
- **Methods**:
  - `createFreelancerService(userId, serviceId)`
  - `getFreelancerServices(userId)`
  - `updateServiceStatus(userId, serviceId, status)`
  - `syncFreelancerServices(userId, serviceIds)`

### Contact Model (New)
- **Fields**: id, user_id, name, phone, notes
- **Methods**:
  - `createContact(contactData)`
  - `findByPhone(phone)`
  - `getUserContacts(userId)`
  - `updateContact(id, userId, updateData)`
  - `deleteContact(id, userId)`

## Controller Structure

### AuthController
- `register(req, res)` - User registration with role-based setup
- `login(req, res)` - User authentication with JWT token
- `generateToken(user)` - JWT token generation

### UserController
- `getUser(req, res)` - Get freelancers with optional service filtering
- `getUserById(req, res)` - Get specific user details
- `updateUser(req, res)` - Update user information

### DashboardController
- `saveContact(req, res)` - Create new contact
- `getContacts(req, res)` - Get user's contacts
- `updateContact(req, res)` - Update existing contact
- `deleteContact(req, res)` - Delete contact

### ServiceController
- `getAllServices(req, res)` - Get all services
- `getServiceById(req, res)` - Get specific service
- `createService(req, res)` - Create new service
- `updateService(req, res)` - Update service
- `deleteService(req, res)` - Delete service

### FreelancerController
- `getFreelancerServices(req, res)` - Get freelancer's services
- `updateFreelancerServices(req, res)` - Bulk update services
- `addFreelancerService(req, res)` - Add single service
- `removeFreelancerService(req, res)` - Remove service

## Usage Examples

### Using Models
```javascript
const db = require('./models');

// Create a user
const user = await db.User.createUser({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'Freelancer'
});

// Find user by email
const user = await db.User.findByEmail('john@example.com');

// Get freelancers with specific services
const freelancers = await db.User.getFreelancers([1, 2, 3]);
```

### Using Controllers in Routes
```javascript
const AuthController = require('./src/controllers/auth/authController');

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
```

## Benefits of This Structure

1. **Better Organization**: Clear separation of concerns with class-based structure
2. **Reusability**: Static methods can be reused across different parts of the application
3. **Maintainability**: Easier to maintain and extend functionality
4. **Type Safety**: Better IDE support and error detection
5. **Consistency**: Uniform pattern across all models and controllers
6. **ORM Integration**: Proper use of Sequelize ORM features instead of raw SQL

## Migration Notes

- All existing functionality has been preserved
- Raw SQL queries have been replaced with Sequelize ORM methods
- Password hashing is now handled in the User model
- JWT token generation is centralized in AuthController
- Contact management has been properly implemented with the new Contact model

## API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Users & Freelancers
- `GET /user/get-users` - Get freelancers (with optional service filtering)
- `GET /user/get-user/:id` - Get specific user
- `PUT /user/update-user/:id` - Update user

### Contacts
- `POST /user/save-contact` - Create contact
- `GET /user/get-contacts` - Get user's contacts
- `POST /user/update-contact` - Update contact
- `DELETE /user/delete-contact/:id` - Delete contact

### Services
- `GET /user/services` - Get all services
- `GET /user/services/:id` - Get specific service
- `POST /user/services` - Create service
- `PUT /user/services/:id` - Update service
- `DELETE /user/services/:id` - Delete service

### Freelancer Services
- `GET /user/freelancer/services` - Get freelancer's services
- `PUT /user/freelancer/services` - Bulk update services
- `POST /user/freelancer/services` - Add service
- `DELETE /user/freelancer/services/:service_id` - Remove service