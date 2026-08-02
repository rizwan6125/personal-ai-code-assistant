import type { DefinitionLocation } from "@personal-ai/shared";

export type DefinitionNavigationHandler = (
  definition: DefinitionLocation
) => Promise<void>;

class NavigationService {
  private handler?: DefinitionNavigationHandler;

  register(
    handler: DefinitionNavigationHandler
  ) {
    console.log(
      "✅ NavigationService registered"
    );

    this.handler = handler;
  }

  unregister() {
    console.log(
      "🗑 NavigationService unregistered"
    );

    this.handler = undefined;
  }

  async navigate(
    definition: DefinitionLocation
  ) {
    console.log(
      "===================================="
    );
    console.log(
      "🧭 NavigationService.navigate()"
    );
    console.log(definition);
    console.log(
      "===================================="
    );

    if (!this.handler) {
      console.warn(
        "❌ No navigation handler registered."
      );
      return;
    }

    await this.handler(definition);
  }
}

export const navigationService =
  new NavigationService();