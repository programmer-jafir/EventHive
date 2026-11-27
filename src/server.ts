import app from "./app";
import { pool } from "./config/db";
import config from "./config/env";
import { initDatabase } from "./config/initdb";

const startServer = async() => {
  
  try {

    const time = await pool.query("SELECT NOW()")
    console.log("DB connected",time.rows[0].now)

    initDatabase();
    
    app.listen(config.port, ()=>{
console.log(`Server is running: ${config.port}`)
})
  } catch (error) {
    console.error("Faild to connect server", error)
  }  
};

startServer()