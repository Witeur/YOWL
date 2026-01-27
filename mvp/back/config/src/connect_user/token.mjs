import jwt from "jsonwebtoken";

export function token(id) {
    const secret = process.env.SECRET;
    console.log(secret);
    const tok = jwt.sign({user_id: id}, secret);
    console.log(tok);
}

token(2);