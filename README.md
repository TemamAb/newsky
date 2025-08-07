# Newsky Cross-Chain Arbitrage Flash Loan App

## Overview
Commercial-grade arbitrage flash loan app supporting cross-chain operations with gasless transactions via Biconomy.

## Setup
1. Add `.env` with your keys.
2. Run `npm install`.
3. Run `npm start` to launch the app and dashboard.

## Project Structure
- src/app.ts : unified app server + arbitrage engine
- src/dashboard.html : UI dashboard
- contracts/FlashLoan.sol : smart contract (optional)
- scripts/deploy.ts : deployment scripts (optional)
