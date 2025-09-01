import express from 'express'
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path'

const app=express();

import {v2 as cloudinary} from 'cloudinary';

cloudinary.config({ 
  cloud_name: 'dbalzgrrn', 
  api_key: '127294279371777', 
  api_secret: 'Lr1LBa9HW2JIwqcm1YLpHzMbjSM',
});

mongoose.connect
("mongodb+srv://durgathapa2058_db_user:Gle0F3ArmdD02HfZ@cluster0.i7bscu5.mongodb.net/", {dbName:'NodeJs'}).then(()=>console.log("MongoDb Connected..!")).catch((err)=>console.log(err))

// Rendering ejs file
app.get('/', (req, res)=>{
    res.render('index.ejs', {url:null} )
})

const storage = multer.diskStorage({
//   destination:'./public/uploads',
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname)
    cb(null, file.fieldname + "-" + uniqueSuffix)
  },
})

const upload = multer({ storage: storage })

const imageSchema =new mongoose.Schema({
    filename:String,
    public_id:String,
    image_url:String
});

const File= mongoose.model('cloudinary', imageSchema)

app.post('/upload', upload.single('file'), async (req, res)=> {
const file=req.file.path

const cloudinaryRes = await cloudinary.uploader.upload(file,{
    folder:'Nodejs'
})

// save to database

const db=await File.create({
    filename:file.originalname,
    public_id:cloudinaryRes.public_id,
    image_url:cloudinaryRes.secure_url,
})

res.render("index.ejs", {url:cloudinaryRes.secure_url})
// res.json({message:"File uploaded Successfully", cloudinaryRes})

})

const port=5000
app.listen(port, ()=>console.log(`Server is starting at port ${port}`))