import axios from "axios";
import { TOKEN_MAP } from "../config/token.js";

export async function quoterate(amount, fromaddr,toaddr){

    try{

        const token_addr1=await TOKEN_MAP[fromaddr.toLowerCase()]
        const token_addr2=await TOKEN_MAP[toaddr.toLowerCase()]

        if(!token_addr1){
        return {success:false, error: `Token ${fromaddr} not supported.`}
        }

        if(!token_addr2){
            return {success:false, error: `Token ${toaddr} not supported.`}
        }

        // Convert amount to smallest unit
        const decimals = await token_addr1.decimals; // store decimals in TOKEN_MAP
        const rawAmount = Math.floor(amount * 10 ** decimals);

        const response = await axios.get("https://lite-api.jup.ag/swap/v1/quote", {
        params: {
            inputMint: token_addr1.address,
            outputMint: token_addr2.address,
            amount: rawAmount,
            slippageBps: 50, // 0.5%
        },
        });

        const quote = await response.data;
        console.log(quote);

        if (!quote.outAmount) {
        return { success: false, error: "⚠️ No routes found for this swap." };
        }

        const outAmount =quote.outAmount / 10 ** token_addr2.decimals;

        return {
        success: true,
        message: `💱 Quote:\n${amount} ${fromaddr.toUpperCase()} → ${outAmount} ${toaddr.toUpperCase()}\n(0.5% slippage applied)`
        };
    }
    catch(e){
        return { success:false, error:"Failed to get the quote...!!"}
    }

}