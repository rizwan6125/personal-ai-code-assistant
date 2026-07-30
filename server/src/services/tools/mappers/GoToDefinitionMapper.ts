import type { Symbol } from "../../code-intelligence/Symbol";

import type { GoToDefinitionResult } from "../results";export class GoToDefinitionMapper {
  toResult(
    symbol: Symbol
  ): GoToDefinitionResult {
    return {
      type: "goto-definition",

      symbolName: symbol.name,

      filePath: symbol.filePath,

      line: symbol.line,

      column: symbol.column,
    };
  }
}

export const goToDefinitionMapper =
  new GoToDefinitionMapper();