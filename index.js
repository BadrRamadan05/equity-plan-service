require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const generatePrompt = require('./generatePrompt');
const renderPDF = require('./renderPDF');
const uploadToS3 = require('./uploadToS3');
const { OpenAI } = require('openai');

const app = express();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
app.use(bodyParser.json());

app.post('/generate-plan', async (req, res) => {
  try {
    const data = req.body;
    const prompt = generatePrompt(data);

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }]
    });

    const planText = completion.choices[0].message.content;

    const htmlTemplate = fs.readFileSync('./template.html', 'utf-8');
    const filledHTML = htmlTemplate
      .replace('{{organization_name}}', data.organization_name)
      .replace('{{plan_body}}', planText.replace(/\n/g, '<br>'));

    const pdfBuffer = await renderPDF(filledHTML);
    const pdfUrl = await uploadToS3(pdfBuffer, data.organization_name);

    res.json({ status: "success", pdf_url: pdfUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
