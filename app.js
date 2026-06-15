require("dotenv").config();
const { databaseConnectionCheck } = require("./Database/db.config");

const express = require("express");

const router = express.Router();

const app = express();

const PORT = process.env.PORT || 7000;

app.use(express.json());

require("./Router/employee.router")(router);

app.use("/", router);

app.get("/",(req, res)=>{
    res.send("Backend application is running...");
})

async function startServer(){
        await databaseConnectionCheck;

        app.listen(PORT, ()=>{
        console.log(`Server is running on http://localhost:${PORT}`);
    })
}

startServer();