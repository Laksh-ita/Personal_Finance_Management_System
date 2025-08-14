import  mysql from "mysql2";
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Lita12345',
    database:'expenseTracer'
})


export default db;