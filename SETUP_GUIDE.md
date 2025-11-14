# Fake Product Detection System - Complete Setup Guide

This guide walks you through setting up the entire full-stack application from scratch.

## Part 1: Supabase Database Setup

### Step 1: Create Supabase Project

1. Go to https://supabase.com and sign up/login
2. Click "New Project" and fill in the details:
   - Project Name: `product-authentication`
   - Database Password: Create a strong password
   - Region: Choose closest to you
3. Wait for project to be created (2-3 minutes)

### Step 2: Get Connection Credentials

1. Go to Project Settings → API
2. Copy these values:
   - `VITE_SUPABASE_URL` (Project URL)
   - `VITE_SUPABASE_ANON_KEY` (anon public key)
3. Save these for later

### Step 3: Database Schema

The database tables are created automatically via the migration we set up. You can verify in Supabase Dashboard:
- Go to SQL Editor
- You should see `users` and `products` tables

## Part 2: Frontend Setup

### Step 1: Install Dependencies

```bash
# Navigate to project root
cd /path/to/project

# Install frontend dependencies
npm install
```

### Step 2: Configure Environment

Create or update `.env` file in project root:

```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 3: Build Frontend

```bash
npm run build
```

Output will be in `dist/` directory, ready for deployment.

## Part 3: Backend Setup

### Step 1: Install Dependencies

```bash
# Navigate to backend directory
cd backend

# Install backend dependencies
npm install
```

### Step 2: Configure Environment

Create `.env` file in `backend/` directory:

```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_secure_random_secret_here
GANACHE_URL=http://127.0.0.1:7545
CONTRACT_ADDRESS=0x0000000000000000000000000000000000000000
PORT=5000
```

### Step 3: Start Backend Server

```bash
# Option 1: Production mode
npm start

# Option 2: Development mode with auto-reload
npm run dev
```

Expected output:
```
Server running on port 5000
API available at http://localhost:5000
```

## Part 4: Blockchain Setup

### Step 1: Install Ganache

```bash
# Install Ganache CLI globally
npm install -g ganache-cli

# Or use Ganache Desktop: https://trufflesuite.com/ganache/
```

### Step 2: Start Ganache

```bash
# Terminal 1: Start local blockchain
ganache-cli

# Expected output:
# Ganache CLI v6.12.2 (ganache-core: 2.13.2)
# (listening on 127.0.0.1:7545)
```

Ganache will generate 10 test accounts with 100 ETH each.

### Step 3: Deploy Smart Contract

```bash
# Terminal 2: Navigate to blockchain directory
cd backend/blockchain

# Install Truffle globally (if not already installed)
npm install -g truffle

# Deploy contract to Ganache
truffle migrate --reset

# Expected output:
# Deploying 'FakeProductRegistry'
# ...
# 0x... (contract address)
```

### Step 4: Update Backend Configuration

1. Copy the deployed contract address from Step 3
2. Update `backend/.env`:

```bash
CONTRACT_ADDRESS=0x... (paste the address from Step 3)
```

## Part 5: Frontend Dev Server Setup

### Option A: Run Dev Server

```bash
# Terminal 3: Start frontend dev server
npm run dev

# Expected output:
# VITE v5.4.8  ready in xxx ms
# Local: http://localhost:5173/
```

Access at http://localhost:5173

### Option B: Preview Production Build

```bash
# Build for production
npm run build

# Preview the build
npm run preview

# Access at http://localhost:4173/
```

## Part 6: Running the Complete System

You now need 3 terminals running simultaneously:

```bash
# Terminal 1: Ganache (Blockchain)
ganache-cli

# Terminal 2: Backend API
cd backend
npm run dev

# Terminal 3: Frontend
npm run dev
```

## Part 7: Testing the Application

### Create Test Accounts

1. Open http://localhost:5173
2. Click "Sign up"
3. Create two accounts:

**Manufacturer Account:**
- Name: John Manufacturer
- Email: mfg@test.com
- Password: test123456
- Role: Manufacturer

**Customer Account:**
- Name: Jane Customer
- Email: customer@test.com
- Password: test123456
- Role: Customer

### Test Manufacturer Flow

1. Login as manufacturer (mfg@test.com)
2. Navigate to Dashboard
3. Add a product:
   - Product Name: Test Honey
   - Company: Nature's Best
   - Batch Number: BATCH-2024-001
   - Manufacturing Date: 2024-01-01
   - Expiry Date: 2025-12-31
4. Click "Add Product"
5. View generated QR code
6. Click "Download QR Code"
7. Go to "My Products" to see all products

### Test Customer Flow

1. Logout as manufacturer
2. Login as customer (customer@test.com)
3. Navigate to "Verify Product"
4. Enter a product ID from earlier
5. Click "Verify Product"
6. See verification result

## Part 8: API Testing with cURL

### Test Authentication

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "manufacturer"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Test Products

```bash
# Replace TOKEN with JWT from login
TOKEN="your_jwt_token_here"

# Add Product
curl -X POST http://localhost:5000/api/products/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Test Product",
    "company": "Test Company",
    "batchNumber": "BATCH-001",
    "manufactureDate": "2024-01-01",
    "expiryDate": "2025-12-31"
  }'

# Get Products (manufacturer only)
curl http://localhost:5000/api/products/list \
  -H "Authorization: Bearer $TOKEN"

# Verify Product (public)
curl http://localhost:5000/api/products/verify/PROD-1234567890-ABCD
```

## Part 9: Troubleshooting

### Issue: "Failed to connect to server"
**Solution:**
- Ensure backend is running on port 5000
- Check `backend/.env` configuration
- Check browser console for CORS errors

### Issue: "Database connection failed"
**Solution:**
- Verify Supabase URL and key in `.env`
- Check network connectivity
- Ensure tables exist in Supabase dashboard

### Issue: "Ganache not found"
**Solution:**
```bash
npm install -g ganache-cli
ganache-cli --version  # Verify installation
```

### Issue: "Contract deployment failed"
**Solution:**
```bash
# Ensure Ganache is running
ganache-cli

# Try deploying again
cd backend/blockchain
truffle migrate --reset
```

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Kill process using port 5000
# Linux/Mac:
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: QR Code not generating
**Solution:**
- Ensure qrcode.react is installed: `npm install`
- Clear browser cache
- Check browser console for errors

## Part 10: Production Deployment

### Deploy Frontend

1. Build the project:
```bash
npm run build
```

2. Deploy `dist/` folder to:
   - Vercel (recommended): `vercel deploy`
   - Netlify: Drag and drop `dist/` folder
   - AWS S3 + CloudFront
   - Any static hosting service

### Deploy Backend

1. Deploy to service like:
   - Heroku: `git push heroku main`
   - Railway: Connect GitHub repository
   - AWS EC2: SSH and run `npm start`
   - DigitalOcean: SSH and run `npm start`

2. Set production environment variables on hosting platform

### Deploy Smart Contract

1. Compile contract:
```bash
cd backend/blockchain
truffle compile
```

2. Deploy to Ethereum testnet (Sepolia):
```bash
truffle migrate --network sepolia
```

Note: Requires testnet ETH and proper configuration

## File Structure Summary

```
project/
├── src/                           # Frontend source
│   ├── pages/                    # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── ManufacturerDashboard.jsx
│   │   ├── ProductList.jsx
│   │   └── VerifyProduct.jsx
│   ├── components/               # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── QRGenerator.jsx
│   │   ├── QRScanner.jsx
│   │   └── ProductCard.jsx
│   ├── App.tsx                   # Main app component
│   ├── api.js                    # API client
│   └── main.tsx                  # Entry point
├── backend/                       # Backend source
│   ├── blockchain/               # Smart contracts
│   │   ├── contracts/
│   │   │   └── FakeProductRegistry.sol
│   │   ├── migrations/
│   │   ├── web3.js              # Web3 integration
│   │   └── truffle-config.js    # Truffle config
│   ├── config/                   # Configuration
│   │   └── supabase.js          # Supabase client
│   ├── middleware/               # Express middleware
│   │   └── auth.js              # JWT auth
│   ├── controllers/              # Business logic
│   │   ├── authController.js
│   │   └── productController.js
│   ├── routes/                   # API routes
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── server.js                 # Express server
│   ├── package.json              # Backend dependencies
│   └── .env                      # Environment config
├── dist/                         # Built frontend
├── package.json                  # Frontend dependencies
├── README.md                     # Main documentation
└── SETUP_GUIDE.md               # This file
```

## Next Steps

1. Customize the application with your branding
2. Add email notifications for product verification
3. Implement product recall functionality
4. Create admin dashboard for analytics
5. Add mobile app using React Native
6. Implement batch product registration
7. Add supply chain tracking features
8. Integrate with real barcode scanners

## Support & Documentation

- **Frontend Framework:** https://react.dev/
- **Supabase:** https://supabase.com/docs
- **Solidity Smart Contracts:** https://docs.soliditylang.org/
- **Web3.js:** https://web3js.org/docs/
- **Express.js:** https://expressjs.com/
- **Vite:** https://vitejs.dev/

## License

MIT License - See LICENSE file for details
