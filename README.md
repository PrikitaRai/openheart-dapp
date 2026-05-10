# CrowdFund DApp

A full-stack crowdfunding DApp project with:
- **Frontend**: React + Vite + Ethers
- **Backend**: Node.js + Express
- **Blockchain**: Solidity + Hardhat

## Project Structure

```bash
crowdfunding-dapp/
├── frontend/     # React client
├── backend/      # Express API
└── blockchain/   # Hardhat smart contract project
```

## Main Features
- Connect MetaMask wallet
- Create fundraising campaigns
- View all campaigns
- Donate ETH to campaigns
- Campaign owner can withdraw funds after deadline if target is reached
- Backend API to expose contract data in a simple REST format

---

## 1) Blockchain Setup

```bash
cd blockchain
npm install
cp .env.example .env
npx hardhat compile
npx hardhat node
```

Open a new terminal:

```bash
cd blockchain
npx hardhat run scripts/deploy.js --network localhost
```

After deployment, copy the deployed contract address.

---

## 2) Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `.env` with:
- `RPC_URL=http://127.0.0.1:8545`
- `CONTRACT_ADDRESS=<your deployed contract address>`

Then run:

```bash
npm run dev
```

Backend runs on:
- `http://localhost:5000`

---

## 3) Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Update `.env` with:
- `VITE_RPC_URL=http://127.0.0.1:8545`
- `VITE_CONTRACT_ADDRESS=<your deployed contract address>`
- `VITE_API_URL=http://localhost:5000/api`

Then run:

```bash
npm run dev
```

Frontend usually runs on:
- `http://localhost:5173`

---

## MetaMask Setup
1. Open MetaMask
2. Add local Hardhat network:
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`
3. Import one of the Hardhat test private keys shown in the terminal after running `npx hardhat node`

---

## Environment Notes
This project uses a local development chain. For production, you should:
- use IPFS or a database for richer campaign media
- add validation and authentication layers
- deploy the smart contract to Sepolia or another testnet
- store the ABI/address securely in environment configuration

---

## What is included
- Solidity smart contract
- Hardhat deploy script
- Frontend wallet integration with MetaMask
- Express backend with campaign REST endpoints
- Shared ABI export script
- Full project ready to zip and open in VS Code
