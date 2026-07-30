import { describe, expect, it } from "vitest";

import { AssistantIntent } from "./AssistantIntent";
import { assistantIntentClassifier } from "./AssistantIntentClassifier";

describe(
  "AssistantIntentClassifier",
  () => {
    it(
      "classifies generate requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "generate a login page"
          )
        ).toBe(
          AssistantIntent.GENERATE
        );

        expect(
          assistantIntentClassifier.classify(
            "create a REST API"
          )
        ).toBe(
          AssistantIntent.GENERATE
        );
      }
    );

    it(
      "classifies review requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "review auth module"
          )
        ).toBe(
          AssistantIntent.REVIEW
        );
      }
    );

    it(
      "classifies refactor requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "refactor this service"
          )
        ).toBe(
          AssistantIntent.REFACTOR
        );
      }
    );

    it(
      "classifies fix requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "fix login bug"
          )
        ).toBe(
          AssistantIntent.FIX
        );
      }
    );

    it(
      "classifies test requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "test authentication"
          )
        ).toBe(
          AssistantIntent.TEST
        );
      }
    );

    it(
      "classifies analyse/analyze as agent",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "analyse repository"
          )
        ).toBe(
          AssistantIntent.AGENT
        );

        expect(
          assistantIntentClassifier.classify(
            "analyze repository"
          )
        ).toBe(
          AssistantIntent.AGENT
        );
      }
    );

    it(
      "supports conversational prefixes",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "please review auth"
          )
        ).toBe(
          AssistantIntent.REVIEW
        );

        expect(
          assistantIntentClassifier.classify(
            "can you generate a service"
          )
        ).toBe(
          AssistantIntent.GENERATE
        );

        expect(
          assistantIntentClassifier.classify(
            "could you fix this"
          )
        ).toBe(
          AssistantIntent.FIX
        );
      }
    );

    it(
      "returns CHAT for unknown requests",
      () => {
        expect(
          assistantIntentClassifier.classify(
            "hello"
          )
        ).toBe(
          AssistantIntent.CHAT
        );

        expect(
          assistantIntentClassifier.classify(
            ""
          )
        ).toBe(
          AssistantIntent.CHAT
        );

        expect(
          assistantIntentClassifier.classify(
            "      "
          )
        ).toBe(
          AssistantIntent.CHAT
        );
      }
    );
  }
);