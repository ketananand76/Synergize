
import { GoogleGenAI, Type } from "@google/genai";
import { Project } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const projectSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'A catchy, professional title for the project.'
    },
    description: {
      type: Type.STRING,
      description: 'A detailed, 2-3 paragraph description of the project, its goals, and target audience.'
    },
    budget: {
      type: Type.INTEGER,
      description: 'A realistic project budget in USD, as a number.'
    },
    roles: {
      type: Type.ARRAY,
      description: 'An array of objects detailing required roles.',
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "The role type, must be one of: 'Designer', 'Developer', 'Marketer'.",
          },
          count: {
            type: Type.INTEGER,
            description: 'The number of freelancers needed for this role.'
          }
        },
        required: ['type', 'count']
      }
    },
    revenueSplit: {
      type: Type.ARRAY,
      description: 'An array of objects for revenue split. Percentages must sum to 100.',
      items: {
        type: Type.OBJECT,
        properties: {
          role: {
            type: Type.STRING,
            description: "The role type, must be one of: 'Designer', 'Developer', 'Marketer'."
          },
          percentage: {
            type: Type.INTEGER,
            description: 'The percentage of revenue for this role.'
          }
        },
        required: ['role', 'percentage']
      }
    }
  },
  required: ['title', 'description', 'budget', 'roles', 'revenueSplit']
};


export const generateProjectDetails = async (prompt: string): Promise<Omit<Project, 'id' | 'team'>> => {
  try {
    const fullPrompt = `
      You are an expert project manager for a freelance collaboration platform. Based on the user's idea, generate a detailed project plan.
      The output must be a single, valid JSON object that adheres to the provided schema. Do not include any markdown formatting like \`\`\`json.

      User's idea: "${prompt}"

      Generate the following details:
      1.  title: A catchy, professional title for the project.
      2.  description: A detailed, 2-3 paragraph description of the project, its goals, and target audience.
      3.  budget: A realistic project budget in USD. The value should be a number without currency symbols or commas.
      4.  roles: An array of objects, where each object has a type ('Designer', 'Developer', or 'Marketer') and a count of how many freelancers are needed for that role.
      5.  revenueSplit: An array of objects detailing the percentage of the project budget allocated to each role type. The percentages must sum up to 100. Each object should have a role ('Designer', 'Developer', or 'Marketer') and a percentage.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: projectSchema,
      },
    });

    const text = response.text.trim();
    const projectData = JSON.parse(text);

    // Basic validation
    if (!projectData.title || !projectData.description || !projectData.budget) {
      throw new Error("Generated data is missing required fields.");
    }
    
    return projectData;

  } catch (error) {
    console.error("Error generating project details:", error);
    throw new Error("Failed to generate project details from AI. Please try a different prompt.");
  }
};
