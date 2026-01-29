import { dbconnect } from "./connect.mjs";
<<<<<<< HEAD
import { userToken } from "./token.mjs";
=======
import { token } from "./token.mjs";
>>>>>>> 656521b (Fixed the router pathing)
import bcrypt from "bcrypt";

export async function loginUser(req, res) {
    try {
        const data = req.body;
        const connect = await dbconnect();

        const querySQL = "SELECT email FROM user WHERE email= ?";
        const email = [data.email];
        console.log(email);
        const [resultSQL] = await connect.execute(querySQL, email);

        if (resultSQL[0] === "") {
            const resultJSON = { "succes": false, "msg": "missing input this field, error login" };
            return res.status(400).json(resultJSON);
        } else {
            const querySQL2 = "SELECT password FROM user WHERE email= ?";
            const [result] = await connect.execute(querySQL2, email);
            const passCompare = await bcrypt.compare(data.password, result[0].password);
            if (passCompare) {
                const querySQL3 = "SELECT id FROM user WHERE email= ?";
                const result2 = await connect.execute(querySQL3, email);
                const tok = userToken(result2[0].id);
                const resultJSON = { "token": tok, ...result2[0], "success": true };
                return res.status(200).json(resultJSON);
            } else {
                resultJSON = { "msg": "erreur login" };
                return res.status(400).json(resultJSON);
            }
        }


    } catch (error) {
        console.error("Register error:", error)
        const resultJSON = { "success": false, "msg": "error" };
        return res.status(500).json(resultJSON);
    }
}