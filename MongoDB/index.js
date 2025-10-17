const express = require("express");
const Data = require("./model/mongo");
const DB = require("./config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
const port = 4000;
const jwt_key = "ecommerce";
const authMiddleware=require('./middlewere/authMiddleware');
const Product=require("./model/Product");
const cors = require("cors")


app.use(express.json());
app.use(cors());


//POST

app.post("/users/add",authMiddleware(["admin"]), async (req, res) => {
  try {
    const datum = await Data.create(req.body);
    res.status(201).json({ message: "User Added Successfully" });
  } catch (e) {
    console.log(e);
  }
});


app.post("/products/add",authMiddleware(["admin"]), async (req, res) => {
  try {
    const newProduct= await Product.create(req.body);
    res.status(201).json({ message: "Product Added",newProduct });
  } catch (e) {
    console.log(e);
  }
});

//GET

app.get("/users", authMiddleware(["admin","user"]),async (req, res) => {
  try {
    const getdata = await Data.find();
    res.status(200).json(getdata);
  } catch (e) {
    console.log(e);
  }
});

//PUT

app.put("/updateUser/:id", async (req, res) => {
  try {
    const updateData = await Data.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({ message: "Data updated Successfully" });
  } catch (err) {
    console.log(err);
  }
});

//DELETE

app.delete("/deleteUser/:id",authMiddleware(["admin"]), async (req, res) => {
  try {
    await Data.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User Deleted Successfully" });
  } catch (err) {
    console.log(err);
  }
});

//Authentication

app.post("/auth/register", async (req, res) => {
  const { username, password, role } = req.body;
  try {
    const emailCheck = await Data.findOne({ username });
    if (emailCheck) {
      return res.status(400).json({ message: "User Already Registered" });
    }

    const hashPwd = await bcrypt.hash(password, 10);

    const datum = new Data({ username, password: hashPwd, role });
    await datum.save();
    res.status(201).json({ message: "User Register Successfully" });
  } 
  catch (err) {
    console.log(err);
  }
});

//  Login Page

app.post("/auth/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await Data.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User Not Found Register First" });
    }

    const passwordmatch = await bcrypt.compare(password, user.password);
    if (!passwordmatch) {
      return res.status(400).json({ message: "Password Mismatch" });
    }

    //JWT Token

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      jwt_key,
      { expiresIn: "24h"}
    );

    res.status(200).json({message:"Login Successful",token})
    
  } catch (err) {
    console.log(err);
  }
});

DB()

app.listen(port, () => {
  console.log(`Server running - http://localhost:${port}`);
});