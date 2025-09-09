# Ecommerce Application

This is a full-stack ecommerce application built with Next.js for the frontend and Node.js with Express and Prisma for the backend.

## Project Structure

```
ecommerce-app
├── frontend
│   ├── src
│   │   ├── app
│   │   │   ├── page.tsx          # Main entry point for the Next.js application
│   │   │   ├── products
│   │   │   │   └── page.tsx      # Displays a list of products
│   │   │   ├── cart
│   │   │   │   └── page.tsx      # Shopping cart page
│   │   │   └── checkout
│   │   │       └── page.tsx      # Checkout process page
│   │   ├── components
│   │   │   ├── Header.tsx         # Header component
│   │   │   ├── Footer.tsx         # Footer component
│   │   │   ├── ProductCard.tsx    # Product card component
│   │   │   └── CartItem.tsx       # Cart item component
│   │   └── lib
│   │       └── api.ts             # API interaction functions
│   ├── package.json                # Frontend dependencies and scripts
│   ├── next.config.js              # Next.js configuration
│   └── tsconfig.json               # TypeScript configuration
├── backend
│   ├── src
│   │   ├── app.ts                  # Entry point for the Express application
│   │   ├── controllers
│   │   │   ├── productController.ts # Product-related request handlers
│   │   │   ├── userController.ts   # User-related request handlers
│   │   │   └── orderController.ts   # Order-related request handlers
│   │   ├── routes
│   │   │   ├── products.ts         # Product API routes
│   │   │   ├── users.ts            # User API routes
│   │   │   └── orders.ts           # Order API routes
│   │   ├── middleware
│   │   │   └── auth.ts             # Authentication middleware
│   │   └── types
│   │       └── index.ts            # TypeScript interfaces and types
│   ├── prisma
│   │   └── schema.prisma           # Prisma database schema
│   ├── package.json                 # Backend dependencies and scripts
│   └── tsconfig.json                # TypeScript configuration
└── README.md                       # Project documentation
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn
- PostgreSQL (or any other database supported by Prisma)

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ecommerce-app
   ```

2. Install dependencies for the frontend:
   ```
   cd frontend
   npm install
   ```

3. Install dependencies for the backend:
   ```
   cd ../backend
   npm install
   ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   npm run dev
   ```

2. Start the frontend application:
   ```
   cd frontend
   npm run dev
   ```

### API Endpoints

- **Products**
  - `GET /api/products` - Fetch all products
  - `POST /api/products` - Add a new product

- **Users**
  - `GET /api/users` - Fetch all users
  - `POST /api/users` - Register a new user

- **Orders**
  - `GET /api/orders` - Fetch all orders
  - `POST /api/orders` - Create a new order

### License

This project is licensed under the MIT License.