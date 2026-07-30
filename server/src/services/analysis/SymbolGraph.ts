export interface SymbolNode {
  name: string;
  kind: string;
  file: string;
  exported: boolean;
  line: number;
}

export interface SymbolGraph {
  symbols: SymbolNode[];
}