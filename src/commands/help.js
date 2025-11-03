import dedent from "dedent";

export function helpcenter(bot){

    bot.command("help",async (ctx)=>{

        const Message = dedent(`
        🤖 *Welcome to DexHunter Bot!*
        Here are the commands you can use:

        💼 *Wallet Commands*
        - /import <private_key> — Import your Solana wallet
        - /balance — View your SOL and token balances

        💸 *Transaction Commands*
        - /send <amount> <symbol> <address> — Send tokens to another wallet

        🔁 *Swap & Quote Commands*
        - /quote <amount> <from_token> <to_token> — Get current conversion rate
        - /swap <amount> <from_token> <to_token> — Execute a swap on-chain

        📊 *Market Data*
        - /price <token_symbol> — Check real-time price (e.g. /price SOL)

        🧾 *Utilities*
        - /history — Show your latest transactions
        - /slippage <value> — Set slippage (default: 0.5%)

        ⚙️ *Example:*
        \`/quote 1 sol usdc\`
        \`/swap 0.5 sol bonk\`
        \`/send 1 usdc <address>\`

        Happy trading 🚀`);

        ctx.replyWithMarkdown(Message.trim());
//      
    });
}