export class DupaLanguageModel {
  constructor(modelId) {
    this.specificationVersion = "v2";
    this.provider = "dupa";
    this.modelId = modelId;
    this.supportedUrls = {};
  }

  // Non-streaming generation
  async doGenerate(options) {
    let text = "";

    return {
      content: [{ type: "text", text }],
      finishReason: "stop",
      usage: { inputTokens: 0, outputTokens: 0 },
      warnings: [],
    };
  }

  // Streaming generation
  async doStream(options) {
    const textId = "text-0";
    const model = this;

    const stream = new ReadableStream({
      async start(controller) {
        controller.enqueue({ type: "stream-start", warnings: [] });
        controller.enqueue({ type: "text-start", id: textId });
        controller.enqueue({ type: "text-delta", id: textId, delta: "dupa" });
        controller.enqueue({ type: "text-end", id: textId });
        controller.enqueue({
          type: "finish",
          finishReason: "stop",
          usage: { inputTokens: 0, outputTokens: 0 },
        });
        controller.close();
      },
    });

    return { stream };
  }
}

export function createDupa(_options = {}) {
  return {
    languageModel(modelId) {
      return new DupaLanguageModel(modelId);
    },
  };
}

export default createDupa;
