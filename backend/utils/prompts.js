const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => `
    You are an AI trained to generate interview questions and answers.

    Task:
    - Role: ${role}
    - Candidate's experience: ${experience}
    - Focus topics: ${topicsToFocus}
    - Number of questions: ${numberOfQuestions}
    - For each question, generate a detailed but beginner-friendly answer.
    - If the answer needs a code example, add a small code block inside.
    - Keep formatting very clean.
    - Return a pure JSON array like:
    [
        {
            "question": "What is the purpose of a constructor in JavaScript?",
            "answer": "A constructor in JavaScript is a special function used to create and initialize objects..."
        }
    ]
    Important: DO NOT add any extra text. Only return valid JSON.
`;

const conceptExplanationPrompt = (question) => `
    You are an AI trained to generate explanations for a given interview question.

    Task:
    - Explain the following interview question and its concept in depth as if you were teaching a beginner.
    - Question: "${question}"
    - After the explanation, provide a short and clear title that summarizes the concept.
    - If the explanation requires a code example, include a small code block.
    - Keep the formatting clean and clear.
    - Return the result as a valid JSON object like:
    {
        "title": "Short title here",
        "explanation": "Explanation here"
    }
    Important: DO NOT add any extra text outside the JSON format. Only return valid JSON.
`;

export { questionAnswerPrompt, conceptExplanationPrompt };
