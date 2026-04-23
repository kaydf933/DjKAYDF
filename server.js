
const express = require("express")
const multer = require("multer")
const fs = require("fs")

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static("public"))
app.use("/uploads", express.static("uploads"))

const storage = multer.diskStorage({
destination:(req,file,cb)=>cb(null,"uploads"),
filename:(req,file,cb)=>cb(null,Date.now()+"-"+file.originalname)
})

const upload = multer({storage})

app.get("/api/mixes",(req,res)=>{
const data = fs.readFileSync("./data/mixes.json")
res.json(JSON.parse(data))
})

app.post("/upload",upload.single("mix"),(req,res)=>{

const mixes = JSON.parse(fs.readFileSync("./data/mixes.json"))

const newMix = {
title:req.body.title,
dj:req.body.dj,
cover:req.body.cover || "https://via.placeholder.com/400",
file:req.file.filename
}

mixes.push(newMix)

fs.writeFileSync("./data/mixes.json",JSON.stringify(mixes,null,2))

res.redirect("/")

})

app.listen(3000,()=>{
console.log("Server running on http://localhost:3000")
})
