# Fake Product Detection Using Barcode-Based Blockchain System

A full-stack web application that verifies product authenticity using blockchain technology and barcode/QR code verification.

## System Overview

This system enables manufacturers to register genuine products on a blockchain and allows customers to verify product authenticity by scanning QR codes or entering product IDs. The system combines modern web technologies with smart contract verification for tamper-proof product authentication.

## Tech Stack

### Frontend
- **React 18.3** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icon library
- **qrcode.react** - QR code generation
- **Axios** - HTTP client

### Backend
- **Node.js + Express** - API server
- **Supabase** - Database (PostgreSQL)
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Web3.js** - Blockchain integration

### Blockchain
- **Solidity** - Smart contracts
- **Ganache** - Local blockchain for development
- **Truffle** - Smart contract framework

### Database
- **PostgreSQL (Supabase)** - User and product data
- **Smart Contracts** - Blockchain verification

## Project Structure

```
project/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── ManufacturerDashboard.jsx
│   │   ├── ProductList.jsx
│   │   └── VerifyProduct.jsx
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── QRGenerator.jsx
│   │   ├── QRScanner.jsx
│   │   └── ProductCard.jsx
│   ├── App.tsx
│   ├── api.js
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── backend/
│   ├── blockchain/
│   │   ├── contracts/
│   │   │   └── FakeProductRegistry.sol
│   │   ├── migrations/
│   │   │   └── 1_deploy_contract.js
│   │   ├── FakeProductRegistryABI.json
│   │   ├── web3.js
│   │   └── truffle-config.js
│   ├── config/
│   │   └── supabase.js
│   ├── middleware/
│   │   └── auth.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## User Roles

### Manufacturer
- Register products with details (name, company, batch number, manufacturing date, expiry date)
- Automatically generates unique barcode/QR code for each product
- Product data stored on blockchain and database
- View all registered products
- Download QR codes for product packaging

### Customer
- Scan QR codes or enter product IDs to verify authenticity
- View product details from verified database
- Check blockchain verification status
- See manufacturer information

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Git
- Ganache CLI or Ganache GUI (for local blockchain)

### Frontend Setup

1. Clone the repository
```bash
cd project
npm install
```

2. Set up environment variables in `.env`:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Get Supabase credentials:
   - Create account at https://supabase.com
   - Create a new project
   - Copy the URL and Anon Key from project settings

### Backend Setup

1. Navigate to backend directory
```bash
cd backend
npm install
```

2. Set up environment variables in `.env`:
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_jwt_secret_key_change_in_production
GANACHE_URL=http://127.0.0.1:7545
CONTRACT_ADDRESS=your_deployed_contract_address
PORT=5000
```

### Blockchain Setup

1. Install Ganache CLI globally:
```bash
npm install -g ganache-cli
```

2. Start Ganache (opens blockchain on port 7545):
```bash
ganache-cli
```

3. In a new terminal, deploy smart contract:
```bash
cd backend/blockchain
npm install -g truffle
truffle migrate --reset
```

4. Copy the deployed contract address and update `.env` in backend

### Run Development Servers

**Frontend** (Terminal 1):
```bash
npm run dev
```
Access at http://localhost:5173

**Backend** (Terminal 2):
```bash
cd backend
npm run dev
```
API available at http://localhost:5000

**Ganache** (Terminal 3):
```bash
ganache-cli
```
Runs on http://127.0.0.1:7545

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Products (Manufacturer)
- `POST /api/products/add` - Add new product
- `GET /api/products/list` - Get manufacturer's products

### Verification (Public)
- `GET /api/products/verify/:productId` - Verify by product ID
- `GET /api/products/verify-barcode/:barcode` - Verify by barcode

## Database Schema

### users table
- `id` (uuid) - User identifier
- `name` (text) - Full name
- `email` (text) - Email address (unique)
- `password` (text) - Hashed password
- `role` (text) - 'manufacturer' or 'customer'
- `created_at` (timestamptz) - Account creation time

### products table
- `id` (uuid) - Record identifier
- `product_id` (text) - Blockchain-compatible ID
- `name` (text) - Product name
- `company` (text) - Company name
- `batch_number` (text) - Production batch
- `manufacture_date` (date) - Mfg date
- `expiry_date` (date) - Expiry date
- `barcode` (text) - Generated barcode
- `blockchain_hash` (text) - Transaction hash
- `manufacturer_id` (uuid) - Foreign key to users
- `created_at` (timestamptz) - Record creation time

## Smart Contract

### FakeProductRegistry

#### Functions
- `addProduct(productId, name, company, batchNumber, manufactureDate)` - Register product
- `verifyProduct(productId)` - Check product authenticity
- `productExists(productId)` - Verify product existence

#### Events
- `ProductAdded` - Emitted when product registered

## Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - bcryptjs with salt rounds
- **Row Level Security (RLS)** - Database-level access control
- **Role-Based Access** - Manufacturer vs Customer permissions
- **Blockchain Verification** - Immutable product records
- **CORS Protection** - Cross-origin request handling

## Testing

### Manual Testing Flows

**Manufacturer Flow:**
1. Sign up as manufacturer
2. Add product with details
3. Download QR code
4. View all products

**Customer Flow:**
1. Sign up as customer
2. Enter product ID or scan QR code
3. View verification result
4. See blockchain status

### Test Accounts (Create in App)
- Manufacturer: test@manufacturer.com / password123
- Customer: test@customer.com / password123

## Troubleshooting

### Backend Connection Error
- Ensure backend server is running on port 5000
- Check CORS settings in backend/server.js

### Blockchain Connection Error
- Verify Ganache is running on port 7545
- Check CONTRACT_ADDRESS in .env

### Database Connection Error
- Verify Supabase credentials in .env
- Check network connectivity

### QR Code Generation Issues
- Ensure qrcode.react is properly installed
- Check product ID format validity

## Build & Deployment

### Build Frontend
```bash
npm run build
```
Creates optimized build in `dist/` directory

### Build Backend
Backend runs directly from Node.js, no build needed

### Deploy to Production
1. Set up production Supabase project
2. Deploy smart contract to testnet/mainnet
3. Update environment variables
4. Deploy frontend to hosting service (Vercel, Netlify)
5. Deploy backend to hosting service (Heroku, AWS)

## Future Enhancements

- Mobile app development (React Native)
- Integration with RFID tags
- Multi-language support
- Advanced analytics dashboard
- SMS/Email notifications
- Bulk product registration
- Product recall system
- Supply chain tracking

## License

MIT License

## Support

For issues and questions, please check the documentation or create an issue in the repository.
