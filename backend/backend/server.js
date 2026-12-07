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
    poza: String,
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
        res.status(200).json({ name: user.name, email: user.email, poza: user.poza })
    } else {
        res.status(401).send()
    }
})

app.post("/user-edit", async (req, res) => {
    const user = await userModel.findOne({ email: req.body.email })
    user.name = req.body.name
    if (req.body.poza !== "") {
        user.poza = req.body.poza
    }
    await user.save()
    res.status(200).json({ name: user.name, poza: user.poza })
})

const vlogSchema = new mongoose.Schema({
    titlu: String,
    descriere: String,
    tags: String,
    link: String,
    autor: String,
    vizualizari: Number,
})

const vlogModel = mongoose.model("vlogs", vlogSchema)

app.post("/vlog-post", async (req, res) => {
    console.log(req.body)

    await vlogModel.create({
        titlu: req.body.titlu,
        descriere: req.body.descriere,
        tags: req.body.tags,
        link: req.body.link,
        autor: req.body.autor,
        vizualizari: 0,
    })

    res.status(200).send()
})

app.post("/vlogs-user", async (req, res) => {
    const vlogs = await vlogModel.find({ autor: req.body.autor })
    res.status(200).json(vlogs)
})

app.post("/vlog-delete", async (req, res) => {
    await vlogModel.findByIdAndDelete(req.body.id)
    res.status(200).send()
})

app.listen(PORT, () => {
    console.log("Serverul merge pe portul " + PORT)
})
