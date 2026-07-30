import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface AICommandContextValue {
  command?: string;

  executeCommand(
    command: string
  ): void;

  clearCommand(): void;
}

const AICommandContext =
  createContext<
    AICommandContextValue | undefined
  >(undefined);

export function AICommandProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [command, setCommand] =
    useState<string>();

  const value = useMemo(
    () => ({
      command,

      executeCommand(
        nextCommand: string
      ) {
        setCommand(nextCommand);
      },

      clearCommand() {
        setCommand(undefined);
      },
    }),
    [command]
  );

  return (
    <AICommandContext.Provider
      value={value}
    >
      {children}
    </AICommandContext.Provider>
  );
}

export function useAICommand() {
  const context = useContext(
    AICommandContext
  );

  if (!context) {
    throw new Error(
      "useAICommand must be used within AICommandProvider."
    );
  }

  return context;
}