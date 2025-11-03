import axios from "axios";
import { TOKEN_MAP } from "../config/token.js";


export async function priceservice(symbol){

    try{
        const tokeninfo=TOKEN_MAP[symbol.toLowerCase()];
        
        if(!tokeninfo){
            return {success:false, error:`Sorry, ${symbol} not supported`};
        }

        const mintaddress=tokeninfo.address;
        
        const url=`https://lite-api.jup.ag/price/v3?ids=${mintaddress}`;
    
        const response = await axios.get(url);
        
        const data = response.data[mintaddress];

        // Handle invalid response
        if (!data || !data.usdPrice) {
        return { success: false, error: "Price data not available." };
        }

        return {
        success: true,
        price: parseFloat(data.usdPrice).toFixed(4),
        symbol:symbol.toUpperCase()
        };

    }
        catch (err) {
            return { success: false, error: "Failed to fetch price." };
        }

}