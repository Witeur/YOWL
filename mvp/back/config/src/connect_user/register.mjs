import { token } from "./token.mjs";
import { dbconnect } from "./connect.mjs";
import { hashpassword } from "./hashpassword.mjs";

export async function register(req, res) {
    const data = req.body();
    const connect = await dbconnect();
    
    
}