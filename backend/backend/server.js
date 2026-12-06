import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express()
const PORT = 9999

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://smekeru:eLfaAmElFUQl0upw@cluster0.sjg5zcf.mongodb.net/").then(() => {
    console.log("Conectat la MongoDB")
}).catch((e) => {
    console.log(e)
})

const userSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    parola: String,
})

const userModel = mongoose.model("users", userSchema)

app.post("/user-post", async (req, res) => {
    console.log(req.body)

    const userExistent = await userModel.findOne({ email: req.body.email })
    if (userExistent) {
        res.status(400).send()
        return
    }

    await userModel.create({
        name: req.body.name,
        phone: req.body.phone,
        email: req.body.email,
        parola: req.body.parola,
    })

    res.status(200).send()
})

app.post("/login", async (req, res) => {
    console.log(req.body)

    const user = await userModel.findOne({
        email: req.body.email,
        parola: req.body.parola,
    })

    if (user) {
        res.status(200).json({ name: user.name })
    } else {
        res.status(401).send()
    }
})

app.listen(PORT, () => {
    console.log("Serverul merge pe portul " + PORT)
})
