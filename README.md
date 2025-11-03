# 🦊 DexHunter | Solana DEX Trading Bot (BonkBot)

DexHunter is a **Telegram-integrated decentralized trading bot** built on the **Solana blockchain**.  
It allows users to **swap tokens, check balances, and manage wallets** — all directly through Telegram, providing a seamless trading experience without leaving the chat.

---

## 🚀 Features

- 💬 **Telegram Integration:** Trade and manage your Solana wallet directly from Telegram using simple commands.  
- 🔗 **Real-time Token Swaps:** Integrated with **Jupiter DEX Aggregator API** for optimized token routing and accurate price quotes.  
- 💰 **Wallet Management:** Generate, import, and export wallets securely with on-chain balance checks.  
- ⚡ **Fast Execution:** Executes transactions with <1s confirmation time on Solana devnet/mainnet.  
- 🧩 **Modular Architecture:** Separate modules for wallet, quote, and swap services ensure maintainability and scalability.  
- 🔐 **Secure Environment:** Uses encrypted storage for private keys and JWT tokens for session management (optional).

---

## ⚙️ How It Works

1. **Start the Bot**  
   The user interacts with DexHunter through Telegram commands like `/start`, `/balance`, `/swap`, etc.  

2. **Wallet Handling**  
   The bot uses **Solana Web3.js** to create or import wallets and store encrypted keys securely.

3. **Token Swapping**  
   When a swap command is executed, DexHunter fetches the best price route using **Jupiter API** and performs the transaction on-chain.

4. **Response Delivery**  
   The bot instantly responds with transaction hash, status, and confirmation details — all within Telegram.

---

## 🧠 Commands

| Command | Description |
|----------|-------------|
| `/start` | Initialize DexHunter and view command options |
| `/createwallet` | Create a new Solana wallet |
| `/importwallet <private_key>` | Import an existing wallet |
| `/balance` | View current SOL and token balances |
| `/swap <tokenA> <tokenB> <amount>` | Swap one token for another |
| `/help` | Display command usage and info |

---

