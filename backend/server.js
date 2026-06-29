import app from "./app.js";
import connectDB from "./config/db.js";

// Connect to Database
connectDB();

// localhost :
app.listen(process.env.PORT, () => {
  console.log(`localhost running at port ${process.env.PORT}`);
});