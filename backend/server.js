const express=require("express")
const app=express()
const port=3000
const bodyParser=require("body-parser")
const db=require("./config/db")
const userRoute=require("./routes/userRoutes")
const cors=require("cors")
const expenseRoute=require("./routes/expenseRoutes")

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cors())

app.use("/api/user",userRoute)
app.use("/api/expense",expenseRoute)


db.sync({force: true})
.then(()=>{
    console.log("db is synced");
    app.listen(port,()=>{
        console.log("app is running on the port 3000")
    })
})
.catch((err)=>{
    console.log("some error occured")
})





