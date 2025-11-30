const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Fresh Cart API',
      version: '1.0.0',
      description:
        'A comprehensive REST API for Fresh Cart grocery store application with user authentication, product management, shopping cart, and order processing.',
      contact: {
        name: 'Fresh Cart API Support',
        email: 'support@freshcart.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:5001/api',
        description: 'Development server',
      },
      {
        url: 'https://api.freshcart.com/api',
        description: 'Production server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'user@example.com' },
            phone: { type: 'string', example: '1234567890' },
            role: { type: 'string', enum: ['user', 'admin'], example: 'user' },
            avatar: {
              type: 'object',
              properties: {
                public_id: { type: 'string' },
                url: { type: 'string' },
              },
            },
            addresses: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  addressType: {
                    type: 'string',
                    enum: ['home', 'work', 'other'],
                  },
                  street: { type: 'string' },
                  city: { type: 'string' },
                  state: { type: 'string' },
                  postalCode: { type: 'string' },
                  country: { type: 'string' },
                  isDefault: { type: 'boolean' },
                },
              },
            },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Category: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            name: { type: 'string', example: 'Fruits & Vegetables' },
            slug: { type: 'string', example: 'fruits-vegetables' },
            description: { type: 'string' },
            image: {
              type: 'object',
              properties: {
                public_id: { type: 'string' },
                url: { type: 'string' },
              },
            },
            isActive: { type: 'boolean' },
            parentCategory: { type: 'string', nullable: true },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Product: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '507f1f77bcf86cd799439011' },
            name: { type: 'string', example: 'Fresh Apples' },
            slug: { type: 'string', example: 'fresh-apples' },
            description: { type: 'string' },
            price: { type: 'number', example: 3.99 },
            discountPrice: { type: 'number', example: 2.99 },
            category: { type: 'string' },
            images: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  public_id: { type: 'string' },
                  url: { type: 'string' },
                },
              },
            },
            brand: { type: 'string', example: 'Fresh Farm' },
            unit: { type: 'string', example: 'lb' },
            unitValue: { type: 'number', example: 1 },
            stock: { type: 'number', example: 100 },
            lowStockThreshold: { type: 'number', example: 10 },
            rating: { type: 'number', example: 4.5 },
            numReviews: { type: 'number', example: 25 },
            isFeatured: { type: 'boolean' },
            isActive: { type: 'boolean' },
            tags: { type: 'array', items: { type: 'string' } },
            reviews: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  user: { type: 'string' },
                  name: { type: 'string' },
                  rating: { type: 'number' },
                  comment: { type: 'string' },
                  createdAt: { type: 'string', format: 'date-time' },
                },
              },
            },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Cart: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  product: { type: 'string' },
                  quantity: { type: 'number' },
                  price: { type: 'number' },
                },
              },
            },
            totalPrice: { type: 'number' },
            totalItems: { type: 'number' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Order: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            orderItems: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  product: { type: 'string' },
                  name: { type: 'string' },
                  quantity: { type: 'number' },
                  price: { type: 'number' },
                  image: { type: 'string' },
                },
              },
            },
            shippingAddress: {
              type: 'object',
              properties: {
                street: { type: 'string' },
                city: { type: 'string' },
                state: { type: 'string' },
                postalCode: { type: 'string' },
                country: { type: 'string' },
                phone: { type: 'string' },
              },
            },
            paymentMethod: {
              type: 'string',
              enum: ['COD', 'Card', 'UPI', 'NetBanking', 'Wallet'],
            },
            itemsPrice: { type: 'number' },
            taxPrice: { type: 'number' },
            shippingPrice: { type: 'number' },
            discountPrice: { type: 'number' },
            totalPrice: { type: 'number' },
            isPaid: { type: 'boolean' },
            paidAt: { type: 'string', format: 'date-time' },
            orderStatus: {
              type: 'string',
              enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
            },
            isDelivered: { type: 'boolean' },
            deliveredAt: { type: 'string', format: 'date-time' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Error message' },
          },
        },
      },
    },
    tags: [
      {
        name: 'Authentication',
        description: 'User authentication and profile management',
      },
      {
        name: 'Products',
        description: 'Product catalog management',
      },
      {
        name: 'Categories',
        description: 'Product category management',
      },
      {
        name: 'Cart',
        description: 'Shopping cart operations',
      },
      {
        name: 'Orders',
        description: 'Order management',
      },
      {
        name: 'Users',
        description: 'User management (Admin only)',
      },
    ],
  },
  apis: ['./routes/*.js'], // Path to API route files with Swagger comments
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
