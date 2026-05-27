import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly ollamaBaseUrl: string;

  constructor(private readonly prisma: PrismaService) {
    this.ollamaBaseUrl = process.env.OLLAMA_BASE_URL ?? 'http://ollama:11434';
  }

  async chat(conversationId: string | undefined, studentId: string, message: string, courseId?: string) {
    const ollamaResp = await fetch(`${this.ollamaBaseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL ?? 'qwen2.5:7b-instruct',
        messages: [{ role: 'user', content: message }],
        stream: false,
      }),
    });

    const data = await ollamaResp.json() as { message?: { content: string } };
    const response = data.message?.content ?? 'Désolé, je n\'ai pas pu traiter votre demande.';

    if (conversationId) {
      await this.prisma.aIMessage.create({
        data: {
          conversationId,
          role: 'user',
          content: message,
        },
      });
      await this.prisma.aIMessage.create({
        data: {
          conversationId,
          role: 'assistant',
          content: response,
        },
      });
    }

    return {
      response,
      conversationId,
      model: process.env.OLLAMA_MODEL ?? 'qwen2.5:7b-instruct',
    };
  }

  async generateQuiz(courseId: string, topic: string, difficulty = 'NORMAL', count = 5) {
    const prompt = `Generate ${count} quiz questions about "${topic}" at ${difficulty} level. Return JSON array with: question, options (array of 4), correctAnswer, explanation.`;

    const ollamaResp = await fetch(`${this.ollamaBaseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL ?? 'qwen2.5:7b-instruct',
        messages: [{ role: 'user', content: prompt }],
        stream: false,
      }),
    });

    const data = await ollamaResp.json() as { message?: { content: string } };
    const content = data.message?.content ?? '[]';

    try {
      const questions = JSON.parse(content);
      return { courseId, topic, difficulty, questions };
    } catch {
      return { courseId, topic, difficulty, questions: [], raw: content };
    }
  }

  async summarize(text: string) {
    const ollamaResp = await fetch(`${this.ollamaBaseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL ?? 'qwen2.5:7b-instruct',
        messages: [{ role: 'user', content: `Résume le texte suivant en français de manière concise:\n\n${text}` }],
        stream: false,
      }),
    });

    const data = await ollamaResp.json() as { message?: { content: string } };
    return { summary: data.message?.content ?? 'Résumé non disponible' };
  }

  async getConversations(studentId: string) {
    return this.prisma.aIConversation.findMany({
      where: { studentId },
      include: {
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          select: { content: true, role: true, createdAt: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }
}
