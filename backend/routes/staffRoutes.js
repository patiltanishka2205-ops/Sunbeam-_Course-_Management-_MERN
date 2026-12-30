const express=require("express");
const router=express.Router();
const db=require("../utils/dbConnection");
const bcrypt=require("bcrypt");
const{success,error}=require("../utils/apiResponse");

// 1. ADD STAFF
router.post("/add",async(req,res)=>{
const{name,email,password,phone,designation}=req.body;
const hashedPassword=await bcrypt.hash(password,10);
const sql="INSERT INTO users(name,email,password,phone,designation,role) VALUES(?,?,?,?,?,?)";
const[result]=await db.execute(sql,[name,email,hashedPassword,phone,designation,"Staff"]);
res.json(success({staffId:result.insertId}));
});

// 2. GET ALL STAFF
router.get("/all",async(req,res)=>{
const[rows]=await db.execute("SELECT user_id,name,email,phone,designation,status FROM users WHERE role='Staff'");
res.json(success(rows));
});

// 3. GET STAFF BY ID
router.get("/:staffId",async(req,res)=>{
const[rows]=await db.execute("SELECT user_id,name,email,phone,designation,status FROM users WHERE user_id=? AND role='Staff'",[req.params.staffId]);
res.json(success(rows[0]||{}));
});

// 4. UPDATE STAFF
router.put("/update/:staffId",async(req,res)=>{
const{name,email,phone,designation}=req.body;
const sql="UPDATE users SET name=?,email=?,phone=?,designation=? WHERE user_id=? AND role='Staff'";
const[result]=await db.execute(sql,[name,email,phone,designation,req.params.staffId]);
res.json(success({count:result.affectedRows}));
});

// 5. DEACTIVATE STAFF
router.delete("/deactivate/:staffId",async(req,res)=>{
const[result]=await db.execute("UPDATE users SET status='inactive' WHERE user_id=? AND role='Staff'",[req.params.staffId]);
res.json(success({count:result.affectedRows}));
});

// 6. ACTIVATE STAFF
router.put("/activate/:staffId",async(req,res)=>{
const[result]=await db.execute("UPDATE users SET status='active' WHERE user_id=? AND role='Staff'",[req.params.staffId]);
res.json(success({count:result.affectedRows}));
});

module.exports=router;