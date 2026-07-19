export interface ProviderCapabilities {
  streaming: boolean;

  vision: boolean;

  embeddings: boolean;

  functionCalling: boolean;

  jsonMode: boolean;

  localModel: boolean;
}