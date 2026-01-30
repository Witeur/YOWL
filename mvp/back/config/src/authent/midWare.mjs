import jwt from "jsonwebtoken";

export async function midWare(req, res, next) {
    let token = req.header("Authorization");
    const id = req.header("id");
    console.log(id);
    const secret = process.env.SECRET;

    if(!token) {
        const resultJSON = {"success": false, "msg": "No token"};
        return res.status(400).json(resultJSON);
    }
    if(token.startsWith("Bearer ")) {
        token = token.slice(7);
    }
    try {
        const decode = jwt.verify(token, secret);
        if(!decode || !decode.user_id) {
            const resultJSON = {"succes": false, "msg": "token not valid1"}
            return res.status(400).json(resultJSON);
        }
        console.log(parseInt(id, 10));
        console.log(decode.user_id);
        if(parseInt(id, 10) === decode.user_id) {
            next();
        } else {
            const resultJSON = {"succes": false, "msg": "token not valid2"}
            return res.status(400).json(resultJSON);
        }

    } catch(error) {
        const resultJSON = {"succes": true,"msg": "token not valid"}
        return res.status(500).json(resultJSON);
    }

}