const express=require("express");
const router=express.Router();
const db=require("../utils/dbConnection");
const{success,error}=require("../utils/apiResponse");

// 1. ADD MODULE
router.post("/add",async(req,res)=>{
const{courseId,moduleName,description,plannedHours,status}=req.body;
const sql="INSERT INTO modules(course_id,module_name,description,planned_hours,status) VALUES(?,?,?,?,?)";
const[result]=await db.execute(sql,[courseId,moduleName,description,plannedHours,status]);
res.json(success({moduleId:result.insertId}));
});

// 2. GET MODULES BY COURSE
router.get("/course/:courseId",async(req,res)=>{
const sql="SELECT * FROM modules WHERE course_id=?";
const[rows]=await db.execute(sql,[req.params.courseId]);
res.json(success(rows));
});

// 3. GET MODULE BY ID
router.get("/:moduleId",async(req,res)=>{
const sql="SELECT * FROM modules WHERE module_id=?";
const[rows]=await db.execute(sql,[req.params.moduleId]);
res.json(success(rows[0]||{}));
});

// 4. UPDATE MODULE
router.put("/:moduleId",async(req,res)=>{
const{moduleName,description,plannedHours,status}=req.body;
const sql="UPDATE modules SET module_name=?,description=?,planned_hours=?,status=? WHERE module_id=?";
const[result]=await db.execute(sql,[moduleName,description,plannedHours,status,req.params.moduleId]);
res.json(success({count:result.affectedRows}));
});

// 5. DELETE MODULE
router.delete("/:moduleId",async(req,res)=>{
const sql="DELETE FROM modules WHERE module_id=?";
const[result]=await db.execute(sql,[req.params.moduleId]);
res.json(success({count:result.affectedRows}));
});

module.exports=router;