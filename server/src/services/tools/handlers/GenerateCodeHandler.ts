import { generationService } from "../../generation/GenerationService";

/**
 * Handles AI code generation
 * requests.
 */
export class GenerateCodeHandler {
  /**
   * Generates source code from
   * a natural-language request.
   */
  async handle(
    question: string
  ): Promise<string> {
    return generationService.generate(
      question
    );
  }
}