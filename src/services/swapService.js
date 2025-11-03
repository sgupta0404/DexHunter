import axios from "axios";
import { TOKEN_MAP } from "../config/token.js";
import { addTransaction, getuserwallet } from "./walletServices.js";
import { Connection, Keypair, VersionedTransaction } from "@solana/web3.js";

const connection=new Connection("https://api.mainnet-beta.solana.com");

export async function swapsol(userid,amount,from_token, to_token){

    const wallet=await getuserwallet(userid);
    
    if(!wallet){
        return {
            success:false, error:"Wallet not found !!. Use /import first and try again."
        }
    }
    const keypair = Keypair.fromSecretKey(Uint8Array.from(wallet.secretKey));

    const token_addr1= await TOKEN_MAP[from_token.toLowerCase()];
    const token_addr2= await TOKEN_MAP[to_token.toLowerCase()];

    if(!token_addr1){
        return {success:false, error: `Token ${from_token} not supported.`}
    }
    if(!token_addr2){
        return {success:false, error: `Token ${to_token} not supported.`}
    }

    const decimals=token_addr1.decimals;
    const rawamount=Math.floor(amount * 10**decimals);

    try{
        //getting current quote
        const response=await axios.get("https://lite-api.jup.ag/swap/v1/quote",{
            params:{
                inputMint:token_addr1.address,
                outputMint:token_addr2.address,
                amount: rawamount,
                slippageBps:50 //0.5% slippage
            }
        });

        const quoteResponse=response.data;
        console.log("Quote Response:", JSON.stringify(quoteResponse, null, 2));


        const {data}=await axios.post("https://lite-api.jup.ag/swap/v1/swap",{
            quoteResponse,
            userPublicKey:keypair.publicKey.toString(),
            wrapAndUnwrapSol: true
        });

        const swaptransaction=data.swapTransaction;

        const swapTransactionBuf=Buffer.from(swaptransaction,"base64");
        const transaction=VersionedTransaction.deserialize(swapTransactionBuf);

        //sign transaction
        transaction.sign([keypair]);
        const latestBlockHash=await connection.getLatestBlockhash();

        const rawTransaction = transaction.serialize();
        const txid = await connection.sendRawTransaction(rawTransaction, {
            skipPreflight: true,
            maxRetries: 2,
        });

        await connection.confirmTransaction({
            blockhash: latestBlockHash.blockhash,
            lastValidBlockHeight: latestBlockHash.lastValidBlockHeight,
            signature: txid,
        });

        await addTransaction(userid,"swap",keypair.publicKey,rawamount,from_token.toUpperCase(),txid);
        
        return{
            success:true,
            message:`Swaping ${amount} ${from_token.toUpperCase()} from ${wallet_new.publicKey.toBase58()}`
        }
    }catch(e){
        return{
            success:false,
            error:"Transaction Failed, Try again..!!"
        }
    }

}