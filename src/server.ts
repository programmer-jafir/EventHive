import app from "./app";
import config from "./config/env";

const startServer = () => {
  
  try {
    app.listen(config.port, ()=>{
console.log(`Server is running: ${config.port}`)
})
  } catch (error) {
    console.error("Faild to connect server", error)
  }  
};

startServer()