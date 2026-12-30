
const express = require("express");
const db = require("../utils/dbConnection");
const { success, error } = require("../utils/apiResponse");

const router = express.Router();


//2.GET ALL COURSES
router.get("/",async(req,res)=>{
const sql="SELECT * FROM courses";
const[rows]=await db.execute(sql);
res.json(success(rows));
});

//1.Add Course
router.post("/",async(req,res)=>{
const{courseName,description,startDate,endDate,totalPlannedHours}=req.body;
const sql="INSERT INTO courses(course_name,description,start_date,end_date,total_planned_hours) VALUES(?,?,?,?,?)";
const[result]=await db.execute(sql,[courseName,description,startDate,endDate,totalPlannedHours]);
if(result.affectedRows===1)
res.json(success({courseId:result.insertId}));
else
res.json(error("Course not added"));
});



//3.GET COURSE BY ID
router.get("/:courseId",async(req,res)=>{
const sql="SELECT * FROM courses WHERE course_id=?";
const[rows]=await db.execute(sql,[req.params.courseId]);
if(rows[0])
res.json(success(rows[0]));
else
res.json(error("Course not found"));
});


//4. UPDATE COURSE
router.put("/:courseId",async(req,res)=>{
const{courseName,description,startDate,endDate,totalPlannedHours}=req.body;
const sql="UPDATE courses SET course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=? WHERE course_id=?";
const[result]=await db.execute(sql,[courseName,description,startDate,endDate,totalPlannedHours,req.params.courseId]);
if(result.affectedRows===1)
res.json(success("Course updated successfully"));
else
res.json(error("Course not found"));
});

//5. DELETE COURSE
router.delete("/:courseId", async (req, res) => {
    try {
        const courseId = req.params.courseId;

        console.log("Course ID:", courseId);

        if (!courseId) {
            return res.status(400).json({
                status: "error",
                message: "Course ID is required"
            });
        }

        const sql = "DELETE FROM courses WHERE course_id = ?";

        const [result] = await db.execute(sql, [courseId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Course not found"
            });
        }

        res.json({
            status: "success",
            message: "Course deleted successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

module.exports = router;
