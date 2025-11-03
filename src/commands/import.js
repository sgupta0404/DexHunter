import { importWallet } from "../services/walletServices.js";


export function walletcommand(bot){

    bot.command("import",(ctx)=>{
        const input=ctx.message.text.split(" ");

        if(input.length<2){
           return ctx.reply("Please provide the correct private wallet key. Eg: /import <your_private_key> ")
        }

        const privatekeystring=input[1];

        const result=importWallet(ctx.from.id,privatekeystring);

        if(result.success){
            ctx.reply(`Wallet Imported Successfully. Your public key is ${result.publicKey}`);
        }else{
            ctx.reply('Wallet Import Failed...XXX');
        }

    });
}