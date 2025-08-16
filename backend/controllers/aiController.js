import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import { questionAnswerPrompt, conceptExplanationPrompt } from "../utils/prompts.js";

dotenv.config();

const ai = new GoogleGenerativeAI(process.env.GOOGLE_GENAI_API_KEY);
const model = ai.getGenerativeModel({ model: "gemini-2.0-flash-lite" });

// @desc Generate interview questions
// @route POST /api/ai/generate-questions
// @access Private
const generateInterviewQuestions = async (req, res) => {
  try {
    const { role, experience, topicsToFocus, numberofQuestions } = req.body;

    if (!role || !experience || !topicsToFocus || !numberofQuestions) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const prompt = questionAnswerPrompt(role, experience, topicsToFocus, numberofQuestions);

    const response = await model.generateContent(prompt);

    let rawText = response.response.candidates[0].content.parts[0].text;

    // Clean output
    const cleanedText = rawText.replace(/^```json\s*/, "").replace(/```$/, "").trim();
    const data = JSON.parse(cleanedText);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to generate interview questions",
      details: error.message,
    });
  }
};

// @desc Generate concept explanation
// @route POST /api/ai/generate-explanation
// @access Private
const generateConceptExplanation = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const prompt = conceptExplanationPrompt(question);
    const response = await model.generateContent(prompt);

    let rawText = response.response.candidates[0].content.parts[0].text;

    let cleanedText = rawText
      .replace(/```json\s*/i, "")
      .replace(/```/g, "")
      .trim();

    cleanedText = cleanedText.replace(/\*\*/g, "").replace(/#+\s*/g, "");

    const data = JSON.parse(cleanedText);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to generate concept explanation",
      details: error.message,
    });
  }
};


export { generateInterviewQuestions, generateConceptExplanation };
