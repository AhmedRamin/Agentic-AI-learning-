import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const ai = new GoogleGenAI({});

try {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Explain how AI works in a few words",
  });
  console.log(interaction.outputs.at(-1).text);
} catch (error) {
  console.log("API Error:", error.message);
}

// listening server
const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log("Server Started at ", port);
});
