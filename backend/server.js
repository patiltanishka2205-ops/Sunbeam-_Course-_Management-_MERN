const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const coursesRouter = require("./routes/coursesRoutes");
const staffRouter=require("./routes/staffRoutes");
const moduleRouter=require("./routes/moduleRoutes");

const app = express();

app.use(express.json());

app.use("/courses", coursesRouter);
app.use("/staff",staffRouter);
app.use("/module",moduleRouter);

const PORT = process.env.PORT || 4444;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started at port ${PORT}`);
});
app.use("/module",moduleRouter);
