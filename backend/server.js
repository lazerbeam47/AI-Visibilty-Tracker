import 'dotenv/config';
import express from 'express';
import scanRouter from './routes/scan.js';
import cors from 'cors';

const app=express();
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

app.get("/health",(req,res)=>{
    res.json({status:"ok"});
})
app.use("/scan",scanRouter);
const PORT=3001;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})