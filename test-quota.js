const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const fs = require("fs");

async function testModels() {
  const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const modelsToTest = [
    "gemini-1.5-flash", // Even if not in list, let's try
    "gemini-2.0-flash",
    "gemini-flash-latest",
    "gemini-pro-latest",
    "gemini-2.0-flash-lite"
  ];

  let results = {};

  for (const modelName of modelsToTest) {
    try {
      console.log(`Testing ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("Hi");
      const response = await result.response;
      results[modelName] = { status: "success", text: response.text().substring(0, 50) };
      console.log(`${modelName} success!`);
    } catch (error) {
      results[modelName] = { status: "error", message: error.message };
      console.log(`${modelName} failed: ${error.message.substring(0, 100)}...`);
    }
  }


  fs.writeFileSync("test-results.json", JSON.stringify(results, null, 2));
}

testModels();
