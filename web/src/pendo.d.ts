// Pendo agent (installed by the Pendo snippet). Optional, because the snippet may not
// be loaded, for example in local development or when it is blocked.
interface PendoAgent {
  trackAgent: (
    eventType: "prompt" | "agent_response" | "user_reaction",
    metadata: {
      agentId: string;
      conversationId: string;
      messageId: string;
      content: string;
      modelUsed?: string;
      suggestedPrompt?: boolean;
      toolsUsed?: string[];
      fileUploaded?: boolean;
    },
  ) => void;
}

interface Window {
  pendo?: PendoAgent;
}
