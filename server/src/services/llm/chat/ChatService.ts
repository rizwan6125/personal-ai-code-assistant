import type {
  AIContext,
  ChatRequest,
  ChatResponse,
  ChatServiceRequest,
} from "@personal-ai/shared";

import { llmConfig } from "../../../config";
import { ContextService } from "../../context";
import { LLMProviderFactory } from "../factory";
import { PromptBuilder } from "../prompt";
import type { LLMProvider } from "../providers";

export class ChatService {
  private readonly promptBuilder = new PromptBuilder();
  private readonly contextService = new ContextService();

  async chat(
    request: ChatServiceRequest
  ): Promise<ChatResponse> {
    this.validateRequest(request);

    const context = await this.buildContext(request);

    const prompt = this.buildPrompt(request, context);

    console.log("\n========== PROMPT DEBUG ==========");
console.log("Prompt Length:", prompt.length);
console.log(prompt.substring(0, 5000));
console.log("========== END PROMPT ==========\n");

    const provider = this.getProvider();

    return this.executeChat(provider, prompt);
  }

  /**
   * Validate the incoming chat request.
   */
  private validateRequest(
    request: ChatServiceRequest
  ): void {
    if (!request.question.trim()) {
      throw new Error("Question is required.");
    }
  }

  /**
 * Build repository-aware AI context.
 */
private async buildContext(
  request: ChatServiceRequest
): Promise<AIContext | undefined> {
  const context = await this.contextService.build(
    request.projectPath
  );

  console.log("\n========== CHAT DEBUG ==========");
  console.log("Project Path:", request.projectPath);
  console.log("Context Exists:", context !== undefined);
  console.log("Total Files:", context?.totalFiles ?? 0);
  console.log("================================\n");

  return context;
}

  /**
   * Build the final prompt sent to the LLM.
   */
  private buildPrompt(
    request: ChatServiceRequest,
    context?: AIContext
  ): string {
    return this.promptBuilder.build({
      question: request.question,
      context,
    });
  }

  /**
   * Get the configured LLM provider.
   */
  private getProvider(): LLMProvider {
    return LLMProviderFactory.create(llmConfig.provider);
  }

  /**
   * Execute the chat request using the selected provider.
   */
  private executeChat(
    provider: LLMProvider,
    prompt: string
  ): Promise<ChatResponse> {
    const chatRequest: ChatRequest = {
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    };

    return provider.chat(chatRequest);
  }
}