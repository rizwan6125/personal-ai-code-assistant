export class FakePromptBuilder {
  public lastOptions: unknown;

  constructor(
    private readonly prompt =
      "FAKE PROMPT"
  ) {}

  build(options: unknown): string {
    this.lastOptions = options;
    return this.prompt;
  }
}