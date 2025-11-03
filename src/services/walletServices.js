import bs58 from "bs58";
import { clusterApiUrl, Connection, Keypair, LAMPORTS_PER_SOL } from "@solana/web3.js";

//Temporary in-memory storage
const UserWallet=new Map();

export function importWallet(userid,privatekey){

    try{
        const secretkey=bs58.decode(privatekey);
        const wallet=Keypair.fromSecretKey(secretkey);

        UserWallet.set(userid,wallet);

        return {
            success:true,
            publicKey:wallet.publicKey.toBase58()
        };
    }catch(e){

         return {
            success:false,
            error: "Invalid private key format"
        };
    }
}

export function getuserwallet(userid){
    return UserWallet.get(userid);
}

//New function to find balance

const connection=new Connection(clusterApiUrl('devnet'),'confirmed');

export async function solBalance(userid){

    const wallet=UserWallet.get(userid);

    if(!wallet){
        return {success:false, error:"Wallet not found. Use /import first..."}
    }

    try{
        const balance=await connection.getBalance(wallet.publicKey);
        return {
            success:true,
            balance:balance/LAMPORTS_PER_SOL
        }
    }catch(e){
        return{
            success:false, error:"Failed to fetch Balance"
        }
    }
}

//Function to store transaction history

const userhistory={};

export async function addTransaction(userid,txntype,from, amount, token, txnid){

    if(!userhistory[userid]) userhistory[userid]=[];
    userhistory[userid].push({
        type:txntype, //'swap' or 'send'
        from, //wallet publickey
        amount,
        token,
        txnid,
        timestamp: new Date().toISOString()
    });

}


export function getuserhistory(userid){
    return userhistory[userid] || [];
}