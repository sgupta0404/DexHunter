import { swapsol } from "../services/swapService.js";


export function swapsolana(bot){

    bot.command("swap",async (ctx)=>{

        const args=ctx.message.text.split(" ");

        if(args.length !== 5){
            return ctx.reply("Wrong usage..XXX, Correct Usage: /swap <amount> <symbol1> to <symbol2>. Eg: /swap 1 SOL to USDC")
        }
        const amount=args[1];
        const from_token=args[2];
        const to_token=args[4];

        const result= await swapsol(ctx.from.id,amount,from_token,to_token);

        if(result.success){
            ctx.reply(result.message);
        }
        else{
            ctx.reply(result.error);
        }
    })
}