# Pizza Azura - Node.js API Server (Railway)

Backend API server untuk Pizza Azura, di-deploy di Railway dan terhubung ke database MySQL di shared hosting.

## 🚀 Tech Stack
- Node.js + Express
- MySQL2 (Database client)
- ExcelJS (Export Excel)
- PDFKit (Export PDF)

## 📦 Files di Repository Ini
```
├── server.js          # Express API server
├── db.js              # MySQL connection handler
├── package.json       # Dependencies
└── public/            # Static files (images)
```

## 🔧 Environment Variables (Railway)

Tambahkan di Railway dashboard:

```
DB_HOST=your-shared-hosting-domain.com
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=pizza_azura
DB_PORT=3306
NODE_ENV=production
```

## 🌐 API Endpoints

### Auth
- POST `/api/auth/login` - Login admin
- GET `/api/auth/check` - Check token
- POST `/api/auth/logout` - Logout

### Admin Management (Super Admin)
- GET `/api/admins` - List admins
- POST `/api/admins` - Create admin
- PUT `/api/admins/:id` - Update admin
- DELETE `/api/admins/:id` - Delete admin

### Menu
- GET `/api/menu` - Get menu items
- POST `/api/menu` - Add menu (auth)
- PUT `/api/menu/:id` - Update menu (auth)
- DELETE `/api/menu/:id` - Delete menu (auth)

### Orders
- POST `/api/orders` - Create order (public)
- GET `/api/orders` - List all orders (auth)
- GET `/api/orders/:id` - Get order status (public)
- PUT `/api/orders/:id/status` - Update status (auth)
- DELETE `/api/orders/:id` - Delete order (auth)

### Stats & Export
- GET `/api/stats` - Dashboard statistics (auth)
- GET `/api/export/orders/excel` - Export to Excel (auth)
- GET `/api/export/orders/pdf` - Export to PDF (auth)

### Settings
- GET `/api/settings` - Get settings
- PUT `/api/settings` - Update settings (auth)

### Toppings
- GET `/api/toppings` - Get toppings

## 🔗 Integration dengan Shared Hosting

Frontend CodeIgniter di shared hosting akan menghubungi API Railway dengan:

```javascript
const API_URL = 'https://your-railway-app.up.railway.app/api';
```

## 📝 Notes
- Database berada di shared hosting
- Railway perlu akses remote MySQL (pastikan allowed remote connections)
- Token auth disimpan in-memory (hilang saat restart, production pakai Redis/DB)

## 🏗️ Deploy to Railway

1. Push ke GitHub
2. Connect repository di Railway
3. Set environment variables
4. Railway auto-detect Node.js dan deploy
