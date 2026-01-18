
import { GoogleGenAI, Type } from "@google/genai";
import { AccessArrangementData, ExtraTimeReason } from "../types";

// Always use process.env.API_KEY directly as per GenAI coding guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ACCESS_ARRANGEMENT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    learnerName: { type: Type.STRING, description: "Full name of the student" },
    dateOfBirth: { type: Type.STRING, description: "DOB if available" },
    candidateNumber: { type: Type.STRING, description: "Candidate ID if available" },
    extraTime: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List reasons for extra time: 'Slow Writing', 'Slow Reading', 'Processing', or 'Not Required'"
    },
    scribe: { type: Type.BOOLEAN },
    reader: { type: Type.BOOLEAN },
    colouredBackground: { type: Type.BOOLEAN },
    modifiedExamPaper: { type: Type.BOOLEAN },
    restBreaks: { type: Type.BOOLEAN },
    prompt: { type: Type.BOOLEAN },
    alternativeRooming: { type: Type.BOOLEAN },
    evidenceSummary: { type: Type.STRING, description: "Technical summary of test scores and percentile ranks." },
    justification: { type: Type.STRING, description: "Short summary justifying why the arrangements are needed." },
    impactOnLearning: { type: Type.STRING, description: "Detailed description of how the disability impacts teaching, learning, and assessments." },
    usualWayOfWorking: { type: Type.STRING, description: "Description of the learner's usual way of working and current classroom adjustments." },
    additionalInformation: { type: Type.STRING, description: "Any other relevant or essential information about the learner's needs." },
    specialistComments: { type: Type.STRING, description: "Professional concluding comments or specialist observations." },
  },
  required: [
    "learnerName", "extraTime", "scribe", "reader", "colouredBackground", 
    "modifiedExamPaper", "restBreaks", "prompt", "alternativeRooming", 
    "impactOnLearning", "usualWayOfWorking", "additionalInformation", "specialistComments"
  ],
};

export const analyzeDocuments = async (files: { base64: string; type: string }[]): Promise<AccessArrangementData> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          ...files.map(f => ({
            inlineData: {
              data: f.base64.split(',')[1] || f.base64,
              mimeType: f.type
            }
          })),
          { text: `Analyze these educational assessment documents. Extract details to populate a professional Access Arrangement Report. 
          
          Specific focus for narrative sections:
          1. Impact on Learning: How does their disability affect them in class and during timed tasks?
          2. Usual Way of Working: What support do they ALREADY get in class?
          3. Additional Info: Any other history of need or relevant background.
          4. Specialist Comments: Concluding professional summary.
          
          Also identify specific arrangements like Extra Time (and why), Scribe, Reader, etc.` }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: ACCESS_ARRANGEMENT_SCHEMA,
      temperature: 0.1,
    }
  });

  const result = JSON.parse(response.text || '{}');
  return result as AccessArrangementData;
};
