import { clusterApiUrl, Connection, LAMPORTS_PER_SOL, PublicKey, sendAndConfirmTransaction, SystemProgram, Transaction } from "@solana/web3.js";
import { addTransaction, getuserwallet } from "./walletServices.js";
import { message } from "telegraf/filters";

const connection=new Connection(clusterApiUrl('devnet'),"confirmed");

export async function sendsolana(userid,amount,token,toaddress){

    const wallet=await getuserwallet(userid);

    if(!wallet){
        return {success:false, message:"Wallet not found. Use /import first...!!"};
    }

    if(token.toLowerCase()!=='sol'){
        return {success:false, message:'Sorry, right now only SOLANA transfers are supported.'};
    }

    try{
        
        const recipient= new PublicKey(toaddress);
        const lamports= amount*LAMPORTS_PER_SOL;
    
        const transaction=new Transaction().add(
             SystemProgram.transfer({
                fromPubkey:wallet.publicKey,
                toPubkey:recipient,
                lamports
            })
        );
    
        const signature= await sendAndConfirmTransaction(connection,transaction, [wallet]);
        await addTransaction(userid,"send",wallet.publicKey,lamports,token,signature);

        return {success:true , message: `Successfully sent ${amount} SOL to ${toaddress}`};
        
    } catch(e){
        return {success:true, error:"Transaction Failed.Try again..."}
    }

}