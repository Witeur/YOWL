import { hashPassword } from './script/src/routes/auth/hashPassword.mjs';
import mysql2 from 'mysql2/promise';


export async function test_recup_user(){
const connection = await mysql2.createConnection({
    host: '172.18.0.2',
    user: 'root',
    password: '98765',
    database: 'yowl_db',
    port: 6060
})}