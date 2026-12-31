// Frontend prototype models for the shared demo fixtures.
export type DemoUser = {
  id: string;
  displayName: string;
  email: string;
};

export type Workspace = {
  id: string;
  name: string;
  ownerId: string;
  description: string;
};

export type KnowledgeDocument = {
  id: string;
  workspaceId: string;
  title: string;
  sourcePath: string;
  type: "Architecture" | "Decision" | "Rule" | "Requirement" | "General";
  version: string;
  updatedAt: string;
  processingStatus: "Pending" | "Processing" | "Ready" | "Failed";
  approvalStatus: "Draft" | "Approved";
  lifecycleStatus: "Active" | "Superseded" | "Archived";
};

export type DocumentChunk = {
  id: string;
  documentId: string;
  heading: string;
  excerpt: string;
  illustrativeTokens: number;
};

export type TokenBudget = {
  limit: number;
};

export type TokenUsage = {
  measurement: "illustrative";
  sourceTokens: number;
  overheadTokens: number;
  totalTokens: number;
};

export type ContextRequest = {
  id: string;
  workspaceId: string;
  task: string;
  budget: TokenBudget;
  approvedAndCurrentOnly: boolean;
};

export type SourceCitation = {
  documentId: string;
  chunkId: string;
  mandatory: boolean;
};

export type RetrievalCandidate = SourceCitation & {
  rank: number;
  illustrativeRelevance: number;
};

export type ContextPackage = {
  id: string;
  requestId: string;
  citations: readonly SourceCitation[];
  userNotes: string;
  lastComputedUsage: TokenUsage;
  status: "within-budget" | "over-budget" | "needs-recompute";
  canCopyOrExport: boolean;
};
