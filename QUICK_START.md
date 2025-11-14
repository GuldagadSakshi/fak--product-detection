# Quick Start Guide - Fake Product Detection System

## 5-Minute Setup

### Prerequisites
```bash
# Install Node.js 16+ from nodejs.org
node --version
npm --version

# Install Ganache CLI
npm install -g ganache-cli

# Create Supabase project at supabase.com
# Get your URL and Anon Key
```

### Step 1: Configure Environment

**Create `/.env`:**
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

**Create `/backend/.env`:**
```bash
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
JWT_SECRET=your_random_secret_string
GANACHE_URL=http://127.0.0.1:7545
CONTRACT_ADDRESS=
PORT=5000
```

### Step 2: Install Dependencies

```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### Step 3: Start Services (Use 3 Terminals)

**Terminal 1: Blockchain**
```bash
ganache-cli
# Waits for deployment...
```

**Terminal 2: Backend**
```bash
cd backend
npm run dev
# Listens on http://localhost:5000
```

**Terminal 3: Frontend**
```bash
npm run dev
# Opens http://localhost:5173
```

### Step 4: Test the App

1. Open http://localhost:5173
2. Click "Sign up" → Create Manufacturer account
3. Add a product with any details
4. Download QR code
5. Logout and create Customer account
6. Enter product ID to verify

## Troubleshooting

**Issue: "Failed to connect to server"**
- Make sure backend is running on port 5000
- Check `/backend/.env` configuration

**Issue: "Database error"**
- Verify Supabase URL and key in `.env`
- Check that tables exist in Supabase dashboard

**Issue: "Cannot find module 'ganache-cli'"**
```bash
npm install -g ganache-cli@latest
ganache-cli --version
```

**Issue: Port already in use**
```bash
# Kill process on port 5000 (Linux/Mac)
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Check frontend (port 5173)
lsof -i :5173 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

## Deploy to Production

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Railway/Render)
1. Push to GitHub
2. Connect repository
3. Add environment variables
4. Deploy

### Smart Contract (Ethereum Sepolia)
```bash
cd backend/blockchain
truffle migrate --network sepolia
```

## File Locations

| Component | Location |
|-----------|----------|
| Frontend | `/src` |
| Backend | `/backend` |
| Smart Contract | `/backend/blockchain/contracts` |
| Database Setup | See SETUP_GUIDE.md |
| API Docs | See README.md |

## API Quick Reference

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"test123","role":"manufacturer"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'

# Verify Product (public)
curl http://localhost:5000/api/products/verify/PROD-1234567890-ABCD
```

## Need Help?

- Full Setup: See `SETUP_GUIDE.md`
- Project Details: See `PROJECT_SUMMARY.md`
- Documentation: See `README.md`

---

**Status:** ✅ Ready to Run

Create amazing product authentication experiences!
