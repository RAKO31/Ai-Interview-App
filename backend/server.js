import express from "express"
import cors from "cors"
import path from "path"
import dotenv from "dotenv"
import { fileURLToPath } from "url";
import { dirname } from "path";
import connectDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js"
import questionRoutes from "./routes/questionRoutes.js";
import { generateInterviewQuestions, generateConceptExplanation } from "./controllers/aiController.js";
import { protect } from "./middlewares/authMiddleware.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config()
const app = express()
const PORT = process.env.PORT || 5000

//middleware
app.use(
    cors({
        origin:"*",
        methods: ["GET","POST","PUT","DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
)

connectDB()

//middleware
app.use(express.json())


//Routes
app.use("/api/auth",authRoutes)
app.use("/api/sessions",sessionRoutes)
app.use("/api/questions",questionRoutes);

app.use("/api/ai/generate-questions",protect,generateInterviewQuestions);
app.use("/api/ai/generate-explanation",protect,generateConceptExplanation)

//serve upload folder
app.use("/uploads",express.static(path.join(__dirname,"uploads"),{}))

//connecting to server
app.listen(PORT,()=>{
    console.log(`the server is started on ${PORT}`)
})