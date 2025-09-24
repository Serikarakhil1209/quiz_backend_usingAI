const axios = require("axios");
require("dotenv").config();

async function runGemini(prompt) {
    console.log("from gemini",prompt)
  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        contents: [{ parts: [{ text: prompt }] }]
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.api_key
        }
      }
    );

    let rawText = response.data.candidates[0].content.parts[0].text;
     
    
    // console.log(rawText)
    rawText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
    // console.log(rawText)

    const jsonData = JSON.parse(rawText);
     console.log(jsonData)

    return jsonData;
  } catch (err) {

    console.error("Gemini API Error:", err);
    
  }
}

module.exports = { runGemini };
