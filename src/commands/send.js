import { sendsolana } from "../services/sendService.js";


export function sendsol(bot){

    bot.command("send",async (ctx)=>{

        const input=ctx.message.text.split(" ");

        if(input.length<5 || input[3].toLowerCase()!=='to'){
            return ctx.reply("Incorrect format. Use Format: /send <amount> <symbol> to <publickey>. Eg: /send 1 sol to 42rn3f....");
        }

        const amount=parseFloat(input[1]);
        const token=input[2];
        const toaddress=input[4];

        const result=await sendsolana(ctx.from.id,amount, token,toaddress);

        if(result.success){
            return ctx.reply(result.message);
        }
        else{
            return ctx.reply(result.error);
        }

    })
}