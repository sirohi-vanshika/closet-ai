require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const OpenAI = require('openai');

app.use(cors()); // allows front end to call backend
app.use(express.json()); //parse JSON request body


app.get('/',(req,res)=>{  // test route to check if server is running
    res.send('Api is running');
})



const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post('/generate', async (req, res) => {
  try {
    const { outfit } = req.body;

    const prompt = `
    User outfit: ${outfit}

    1. Suggest a better outfit combination
    2. Write a short aesthetic Instagram caption (witty, not sad)
    `;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({
      result: response.choices[0].message.content,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000,()=>{ // start server on port 5000
    console.log(`Server is running on port 5000`);
});

