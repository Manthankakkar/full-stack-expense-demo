const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken")

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("resquest body:" ,req.body)

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({ message: "User registered successfully", user: newUser })
    ;
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.loginUser=async (req,res)=>{

  try{
    const {email,password}=req.body
    const existing=await User.findOne({where:{email}})
    if (!existing){
     return  res.status(400).json({mess:"user does not exists"})
    }

const passmatch=await bcrypt.compare(password,existing.password)
if (!passmatch){
  return res.status(400).json({mess:"password mismatch"})


    }

    const token=jwt.sign({id:existing.id},"secret_key",{expiresIn:"1h"})

    res.status(200).json({mess:"user login succesfull",token})
      
    

  }catch(err){
    
    res.status(500).json({mess:err.message})
  }
  }



  exports.user = async (req, res) => {
  try {
    const user1 = await User.findByPk(req.user.id); 
    if (!user1) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ id:user1.id,
      name:user1.name,
      email:user1.email,
      isPremium:user1.isPremium
     });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
