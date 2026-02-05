import { GoogleGenAI } from "@google/genai";

/**
 * Generate a professional cover letter using Gemini
 * @param {Object} data
 * @param {string} data.name
 * @param {string} data.role
 * @param {string} data.company
 * @param {string} data.skills
 */
export async function generateCoverLetter(data) {
  try {
    const { name, role, company, skills } = data;

    const prompt = `
Write a professional cover letter.

Candidate Name: ${name}
Job Role: ${role}
Company Name: ${company}
Key Skills: ${skills}

Use a professional tone.
Use proper paragraphs.
Do not include placeholders.
`;

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    //  Safe access
    const text =
      response?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      throw new Error("Empty Gemini response");
    }

    return text;
  } catch (error) {
    console.error(" Gemini Error:", error.message);

  }
}








// import { GoogleGenAI } from "@google/genai";

// export async function generateCoverLetter(data) {
//   try {
//     const { name, role, company, skills, resumeText } = data;

//     const prompt = `
// Write a professional, well-formatted cover letter with multiple paragraphs.

// Candidate Name: ${name}
// Job Role: ${role}
// Company Name: ${company}
// Key Skills: ${skills}

// Resume Content:
// ${resumeText}

// Guidelines:
// - Use 3–4 short paragraphs
// - Do NOT write in one block
// - Professional tone
// - Tailor the content to the resume and job role
// `;

//     const ai = new GoogleGenAI({
//       apiKey: process.env.GEMINI_API_KEY
//     });

//     const response = await ai.models.generateContent({
//       model: "gemini-2.5-flash",
//       contents: [
//         {
//           role: "user",
//           parts: [{ text: prompt }]
//         }
//       ]
//     });

//     const text =
//       response?.candidates?.[0]?.content?.parts?.[0]?.text;

//     if (!text) throw new Error("Empty Gemini response");

//     return text;
//   } catch (error) {
//     console.error("Gemini Error:", error.message);
//   }
// }
