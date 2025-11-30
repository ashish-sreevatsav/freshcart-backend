# 🛒 FreshCart Backend API

RESTful API for FreshCart grocery shopping application built with Node.js, Express, and MongoDB.

## 📖 About

FreshCart Backend is a complete RESTful API that powers the FreshCart grocery e-commerce application. It provides secure user authentication, product management, shopping cart functionality, order processing, and more—all backed by MongoDB for data persistence.

## 🌟 Features

- **Authentication & Authorization** - JWT-based with role-based access control
- **User Management** - Registration, login, profile updates, addresses
- **Product Management** - CRUD operations with image upload support
- **Category Management** - Hierarchical product categories
- **Shopping Cart** - Persistent cart management
- **Order Management** - Order creation, tracking, and history
- **Reviews & Ratings** - Product review and rating system
- **Email Notifications** - Order confirmations and password reset
- **API Documentation** - Interactive Swagger/OpenAPI docs
- **Security Features** - Rate limiting, helmet, CORS protection

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Installation & Run

```bash
# Clone the repository
git clone <repository-url>
cd fresh-cart-back-end

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your configuration (see below)

# Seed database
node createAdmin.js  # Create admin user
node seed.js         # Add sample products

# Run development server
npm start
```

The API will be available at **http://localhost:5001**

### Environment Configuration

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/freshcart
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=30d
NODE_ENV=development
```

### Default Admin Credentials

After running `node seed.js`:
- **Email**: admin@freshcart.com
- **Password**: admin123

## 📦 Production Deployment

### Prepare for Production

```bash
# Set environment
export NODE_ENV=production

# Start server
npm start
```

### Production Best Practices

1. **Database** - Use MongoDB Atlas or managed MongoDB service
2. **Environment** - Set secure `JWT_SECRET` and credentials
3. **Process Manager** - Use PM2 for reliability:
   ```bash
   npm install -g pm2
   pm2 start server.js --name freshcart-api
   pm2 save
   pm2 startup
   ```
4. **Reverse Proxy** - Use Nginx for production
5. **SSL/TLS** - Enable HTTPS with Let's Encrypt
6. **Monitoring** - Set up logging and error monitoring
7. **Backups** - Configure automatic MongoDB backups

## 📚 API Documentation

Interactive Swagger documentation available at:
**http://localhost:5001/api-docs**

### Key Endpoints

**Authentication**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile

**Products**
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin only)

**Cart**
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update quantity
- `DELETE /api/cart/:itemId` - Remove item

**Orders**
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get order details

**Categories**
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (admin only)

## 🏗️ Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for auth
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Image storage service
- **Nodemailer** - Email service
- **Swagger** - API documentation
- **Express Rate Limit** - Rate limiting middleware

## 📚 Documentation

For detailed documentation, see the parent `mark3` folder:
- **API Reference**: `../API_DOCUMENTATION.md`
- **Architecture**: `../ARCHITECTURE.md`
- **MongoDB Setup**: `../MONGODB_SETUP_GUIDE.md`
- **Quick Start**: `../QUICK_START.md`
- **Swagger Guide**: `../SWAGGER_GUIDE.md`

## 📄 License

MIT License
