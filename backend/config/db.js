import  mysql from "mysql2";
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:process.env.DB_PASSWORD,
    database:'expenseTracer'
})


export default db;
