import { token } from "./token.mjs";
import { dbconnect } from "./connect.mjs";
import { hashpassword } from "./hashpassword.mjs";
import { verify } from "jsonwebtoken";

export async function register(req, res) {
    try {
        const data = req.body();
        const connect = await dbconnect();

        if (data.possword === "") {
            const result = { "sucess": false, "msg": "No password" };
            return res.status(400).json(result);
        }

        const query1 = "SELECT COUNT(email) AS countEmail FROM user WHERE email= ?";
        const email = [data.email];
        const [count] = await connect.execute(query1, email);
        const nb = count[0].email

        if (nb > 0) {
            result = { "success": false, "mesg": "This user is already register" };
            return res.status(400).json(result);
        } else {
            const query2 = "INSERT INTO user (email, username, password) Values (?, ?, ?)";
            const hash = await hashpassword(data.password);
            const elem = [data.email, hash, data.username];
            await connect.execute(query2, elem);

            const selectId = "SELECT id FROM user WHERE email = ?"
            const [exec] = await connect.execute(selectId, email);

            const token = token(exec[0].id);
            const resultJSON = [{ "succes": true, ...exec[0], "token": token }];
            return res.status(200).json(resultJSON);
        }
    } catch (error) {
        const resultJSON = { "succes": false, "msg": "error serv" };
        return res.status(500).json(resultJSON);

    }

}