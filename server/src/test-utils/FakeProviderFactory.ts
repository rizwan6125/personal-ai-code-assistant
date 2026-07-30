import { FakeStreamingProvider } from "./FakeStreamingProvider";

export class FakeProviderFactory {
  create() {
    return new FakeStreamingProvider();
  }
}