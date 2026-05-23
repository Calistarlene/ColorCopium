import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI  from 'openai';
import apiRouter from './routes/api.js';

dotenv.config();

const app = express();
//This allows React FE to communicate with the BE without CORS issues
app.use(cors());
//This allows express to read JSO data sent in request bodies
app.use(express.json());
//Mount our organized endpoints from routers
app.use('/api', apiRouter);

//DB Connection -> MongoDB using Mongoose
mongoose.connect(process.env.MONGO_URI)
    .then(()=> console.log('Successfully Connected to MongoDB'))
    .catch((err)=> console.error('MongoDB Connection Error: ', err));

//AI Client Initialization
const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

//GenAI Endpoint
app.post('/api/colorcopium', async(req, res) => {
    try{
        const {keyword} = req.body;
        //Strict prompting to ensure we only get match back, not conversation.
        const prompt = `Act as a color theorist. Generate a 5-color pallete representing the vibe: '${keyword}'. Return ONLY a JSON array of 5 rgb hex codes (e.g., ["#FFFFFF", "#000000", "#111111", "#222222", "#333333", "#444444"]), ordered from lightest to darkest. Do not include any markdown formatting, backticsk, or extra text.`;

        const completion = await groq.chat.completion.create({
            model: "llama-3.3-70b-versatile",
            messages: [{role: "user", content: prompt}],
            temperature: 0.7,
        });

        const hexArray = JSON.parse(completion.choices[0].message.content);

        res.json({ pallete: hexArray });

    } catch (error){
        console.error("AI Generation Error: ", error);
        res.status(500).json({error: "Failed to generate requested pallete"});
    }
});

//Server Ignition
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});