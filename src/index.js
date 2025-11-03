import dotenv from "dotenv";
dotenv.config();

import {Telegraf} from 'telegraf';
import { walletcommand } from './commands/import.js';
import { solbal } from "./commands/balance.js";
import { sendsol } from "./commands/send.js";
import { swapsolana } from "./commands/swap.js";
import { quotesol } from "./commands/quote.js";
import { helpcenter } from "./commands/help.js";
import { tokenprice } from "./commands/price.js";
import { history } from "./commands/history.js";

const bot=new Telegraf(process.env.TELEGRAM_TOKEN);

bot.start(async (ctx)=>{
  await ctx.reply(`🚀 Welcome to DexHunter, ${ctx.from.first_name}!
I’ll help you manage your Solana wallet directly from Telegram.

👉 Use /import <private_key> to connect your wallet.`);
});

walletcommand(bot);
solbal(bot);
sendsol(bot);
swapsolana(bot);
quotesol(bot);
helpcenter(bot);
tokenprice(bot);
history(bot);


if(bot.launch()){
    console.log('🤖 BonkBot is running...');
}else{
    console.error('Failed to launch bot:', err);
}