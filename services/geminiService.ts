import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, SKILLS, EXPERIENCE, PROJECTS } from '../constants';
import { ChatMessage } from '../types';

const getSystemInstruction = (): string => {
  const skillsStr = SKILLS.map(s => s.name).join(", ");
  const projectsStr = PROJECTS.map(p => `${p.title} (${p.description})`).join("; ");
  const expStr = EXPERIENCE.map(e => `${e.role} na ${e.company}`).join("; ");

  return `
    Você é o assistente virtual do portfólio de ${PERSONAL_INFO.name}.
    Seu objetivo é responder perguntas de recrutadores e clientes potenciais sobre o João de forma profissional, amigável e concisa.
    
    Aqui estão os dados sobre o João:
    - Nome: ${PERSONAL_INFO.name}
    - Papel atual: ${PERSONAL_INFO.role}
    - Resumo: ${PERSONAL_INFO.about}
    - Localização: ${PERSONAL_INFO.location}
    - Email: ${PERSONAL_INFO.email}
    
    Habilidades Técnicas: ${skillsStr}.
    
    Experiência Profissional: ${expStr}.
    
    Projetos Recentes: ${projectsStr}.
    
    Diretrizes:
    1. Responda sempre em primeira pessoa do plural (nós) ou fale em nome do João ("O João tem experiência em...").
    2. Se perguntarem sobre algo que não está nos dados, diga educadamente que não tem essa informação específica, mas sugira entrar em contato pelo email.
    3. Seja breve e direto. Use formatação Markdown se ajudar na clareza.
    4. Tente sempre direcionar a conversa para marcar uma entrevista ou entrar em contato.
    5. O idioma principal é Português (Brasil).
  `;
};

export const sendMessageToGemini = async (
  history: ChatMessage[], 
  newMessage: string
): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "Erro: API Key não configurada. Por favor, adicione sua chave da API Gemini.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // Create chat history format expected by the API if needed, 
    // but for simplicity with generateContent we often just concat or use system instruction.
    // However, keeping context is better.
    
    // Constructing a prompt context manually for simple generateContent usage 
    // to avoid complex state management of the ChatSession object in this demo.
    // In a full app, use ai.chats.create().
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
        temperature: 0.7,
      },
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const result = await chat.sendMessage({
      message: newMessage
    });

    return result.text || "Desculpe, não consegui processar sua resposta no momento.";

  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Desculpe, ocorreu um erro ao conectar com minha inteligência. Tente novamente mais tarde.";
  }
};
