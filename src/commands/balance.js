import { solBalance } from "../services/walletServices.js";

export function solbal(bot){
    

    bot.command("balance",async (ctx)=>{

        const result=await solBalance(ctx.from.id);

        if(result.success){
            ctx.reply(`Your Balance: ${result.balance} SOL`);
        }
        else{
            ctx.reply(result.error);
        }
        
    })
}