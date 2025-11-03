
import { priceservice } from "../services/priceService.js";


export function tokenprice(bot){

    bot.command("price", async (ctx)=>{

        try{
            const input=ctx.message.text.split(" ");
    
            if(input.length!==2){
                return ctx.reply("Wrong Command. Use /help to know more.");
            }
            const symbol=input[1];

            const result=await priceservice(symbol);

            if(result.success){
                ctx.reply(`1 ${result.symbol.toUpperCase()} -> $${result.price} USD `);
            }
            else{
                ctx.reply(result.error);
            }
        }catch(e){
            ctx.reply("Failed to fetch price..!!!");
        }
    
            
        
    })
}