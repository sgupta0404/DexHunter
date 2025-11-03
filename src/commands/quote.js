import { quoterate } from "../services/quoteService.js";

export function quotesol(bot){

    bot.command("quote",async (ctx)=>{

        const input=ctx.message.text.split(" ");

        if(input.length!==4){
            return ctx.reply('Wrong command usage. Try again in format: /quote <amount> <symbol1> <symbol2>. Eg: /quote 1 sol usdc')
        }

        const amount= parseFloat(input[1]);
        const fromaddr=input[2].toLowerCase();
        const toaddr=input[3].toLowerCase();

        const result= await quoterate(amount,fromaddr,toaddr);

        if(result.success){
            ctx.reply(result.message);
        }
        else{
            ctx.reply(result.error);
        }
    })
}