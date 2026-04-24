# Admin Dashboard

A modern React-based admin dashboard for managing an e-commerce platform with user roles, product management, order processing, and analytics.

## Features

- **User Authentication**: Login/Register with role-based access (Admin/User)
- **Product Management**: Full CRUD operations for products
- **Order Management**: Create, view, and update order statuses
- **User Management**: Admin can view and manage all users
- **Dashboard Analytics**: Statistics and charts for overview
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Search & Filters**: Advanced filtering and sorting capabilities
- **Notifications**: Toast notifications for user feedback
- **Theme Support**: Light/dark theme toggle

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Routing**: React Router v6
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Chart.js
- **Build Tool**: Vite
- **Data Storage**: LocalStorage (mock API)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd admin-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

### For Admin Users:
- Register with role "Admin" or login with existing admin credentials
- Access full dashboard with product, order, and user management
- View analytics and statistics

### For Regular Users:
- Register with role "User" or login
- Create and manage your own products
- Place orders for available products
- View your order history

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── DashboardLayout.tsx
│   └── UI/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── LoadingSpinner.tsx
├── pages/
│   ├── Admin/
│   │   └── AdminProfile.tsx
│   ├── Products/
│   │   ├── ProductList.tsx
│   │   ├── ProductDetail.tsx
│   │   └── ProductForm.tsx
│   ├── Dashboard.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Orders.tsx
│   ├── Profile.tsx
│   ├── Register.tsx
│   ├── Settings.tsx
│   └── Users/
│       └── UserList.tsx
├── services/
│   ├── api.ts
│   ├── authService.ts
│   ├── orderService.ts
│   ├── productService.ts
│   └── userService.ts
├── store/
│   ├── useStore.ts
│   └── useThemeStore.ts
├── hooks/
│   └── useTheme.ts
├── utils/
│   └── cn.ts
└── App.tsx
```

## API Endpoints

The application uses a mock API with localStorage. Key endpoints include:

- `GET /products` - Get all products
- `POST /products` - Create a new product
- `PUT /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product
- `GET /orders` - Get orders (filtered by user role)
- `POST /orders` - Create an order
- `PUT /orders/:id/status` - Update order status

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with React and TypeScript
- Styled with Tailwind CSS
- Icons from Lucide React
- Charts powered by Chart.js
