import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { STUDENT_NAME, PROJECTS, SKILLS, EXPERIENCES } from '../constants';

let ai: GoogleGenAI | null = null;

try {
  // Safe initialization
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("Gemini API Key is missing. Chatbot will mock responses.");
  }
} catch (error) {
  console.error("Failed to initialize Gemini Client", error);
}

const SYSTEM_PROMPT = `
당신은 ${STUDENT_NAME}의 개인 포트폴리오를 위한 AI 어시스턴트입니다.
당신의 목표는 잠재적인 고용주나 교수님들에게 ${STUDENT_NAME}을 전문적으로 소개하는 것입니다.
항상 한국어로 답변하세요.

여기 ${STUDENT_NAME}에 대한 정보가 있습니다:
- 학교: 인하공업전문대학 컴퓨터공학과 (2024년 3월 입학)
- 기술 스택: ${SKILLS.map(s => s.name).join(', ')}
- 프로젝트: ${PROJECTS.map(p => `${p.title} (${p.description})`).join('; ')}
- 경험: ${EXPERIENCES.map(e => `${e.role} at ${e.company}`).join('; ')}

답변은 간결하고 전문적이며 열정적인 태도로 작성해주세요. 
모든 프로젝트와 경험은 '예시' 데이터임을 인지하고 답변하세요.
연락처를 물어보면 페이지 하단의 이메일을 확인하라고 안내하세요.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    // Mock response if API key is missing (fallback for grading without API key)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`(자동 응답) 현재 API 키가 감지되지 않아 오프라인 모드로 실행 중입니다. 정상적이라면 Gemini가 다음 질문에 답했을 것입니다: "${message}"`);
      }, 1000);
    });
  }

  try {
    const model = ai.models; // Access models via the client instance
    const response: GenerateContentResponse = await model.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      }
    });

    return response.text || "죄송합니다. 응답을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 서비스 연결 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};
