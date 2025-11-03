import { getuserhistory } from "../services/walletServices.js";

export function history(bot) {
  bot.command("history", async (ctx) => {
    const userid = ctx.from.id;
    const history = getuserhistory(userid) || [];

    if (history.length === 0) {
      return ctx.reply("📄 You have no recorded transactions yet.");
    }

    const sorted = [...history].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    let message = "📄 *Your Recent Transactions:*\n\n";

    sorted.slice(0, 10).forEach((tx) => {
      const shortTxid = tx.txnid.length > 10 ? tx.txnid.slice(0, 8) + "..." : tx.txnid;
      const displayAmount = tx.token.toUpperCase() === "SOL" ? (tx.amount / 1e9).toFixed(4) : tx.amount;

    message += `[Type: ${tx.type.toUpperCase()}]
    Amount: ${displayAmount} ${tx.token.toUpperCase()}
    From: ${tx.to || tx.from}
    TxID: ${shortTxid}
    Time: ${new Date(tx.timestamp).toLocaleString()}

    `;
    });

    ctx.replyWithMarkdown(message);
  });
}
