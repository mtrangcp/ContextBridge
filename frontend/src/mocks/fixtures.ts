import { demoPackageId, demoWorkspace } from "./demoIds";
import type {
  ContextPackage,
  ContextRequest,
  DemoUser,
  DocumentChunk,
  KnowledgeDocument,
  RetrievalCandidate,
  Workspace,
} from "./types";

const user: DemoUser = {
  id: "demo-user",
  displayName: "Alex Morgan",
  email: "alex.morgan@example.test",
};

const workspace: Workspace = {
  ...demoWorkspace,
  ownerId: user.id,
  description: "Workspace mẫu về thiết kế và nền tảng kỹ thuật ContextBridge.",
};

const documents: readonly KnowledgeDocument[] = [
  {
    id: "tech-stack",
    workspaceId: workspace.id,
    title: "TECH_STACK.md",
    sourcePath: "docs/00-project/TECH_STACK.md",
    type: "Architecture",
    version: "v2.1",
    updatedAt: "2026-12-29",
    processingStatus: "Ready",
    approvalStatus: "Approved",
    lifecycleStatus: "Active",
  },
  {
    id: "decision-log",
    workspaceId: workspace.id,
    title: "DECISION_LOG.md",
    sourcePath: "docs/adr/DECISION_LOG.md",
    type: "Decision",
    version: "v1.8",
    updatedAt: "2026-12-29",
    processingStatus: "Ready",
    approvalStatus: "Approved",
    lifecycleStatus: "Active",
  },
  {
    id: "agent-rules",
    workspaceId: workspace.id,
    title: "AGENTS.md",
    sourcePath: "AGENTS.md",
    type: "Rule",
    version: "v1.4",
    updatedAt: "2026-12-28",
    processingStatus: "Ready",
    approvalStatus: "Approved",
    lifecycleStatus: "Active",
  },
  {
    id: "project-scope",
    workspaceId: workspace.id,
    title: "PROJECT_SCOPE.md",
    sourcePath: "docs/00-project/PROJECT_SCOPE.md",
    type: "Requirement",
    version: "v1.2-draft",
    updatedAt: "2026-12-28",
    processingStatus: "Ready",
    approvalStatus: "Draft",
    lifecycleStatus: "Active",
  },
  {
    id: "project-vision",
    workspaceId: workspace.id,
    title: "PROJECT_VISION.md",
    sourcePath: "docs/00-project/PROJECT_VISION.md",
    type: "General",
    version: "v1.1-draft",
    updatedAt: "2026-12-30",
    processingStatus: "Pending",
    approvalStatus: "Draft",
    lifecycleStatus: "Active",
  },
  {
    id: "project-status",
    workspaceId: workspace.id,
    title: "PROJECT_STATUS.md",
    sourcePath: "docs/00-project/PROJECT_STATUS.md",
    type: "General",
    version: "v1.2-draft",
    updatedAt: "2026-12-31",
    processingStatus: "Processing",
    approvalStatus: "Approved",
    lifecycleStatus: "Active",
  },
  {
    id: "failed-api-notes",
    workspaceId: workspace.id,
    title: "API_NOTES.md",
    sourcePath: "demo/API_NOTES.md",
    type: "Rule",
    version: "v0.1-draft",
    updatedAt: "2026-12-31",
    processingStatus: "Failed",
    approvalStatus: "Draft",
    lifecycleStatus: "Active",
  },
  {
    id: "legacy-backend-notes",
    workspaceId: workspace.id,
    title: "OLD_BACKEND_NOTES.md",
    sourcePath: "demo/OLD_BACKEND_NOTES.md",
    type: "Architecture",
    version: "v0.9",
    updatedAt: "2026-12-17",
    processingStatus: "Ready",
    approvalStatus: "Approved",
    lifecycleStatus: "Superseded",
  },
  {
    id: "archived-planning",
    workspaceId: workspace.id,
    title: "EARLY_PLANNING.md",
    sourcePath: "demo/EARLY_PLANNING.md",
    type: "General",
    version: "v0.1",
    updatedAt: "2026-12-16",
    processingStatus: "Ready",
    approvalStatus: "Approved",
    lifecycleStatus: "Archived",
  },
];

const stackChunk: DocumentChunk = {
  id: "approved-backend-stack",
  documentId: "tech-stack",
  heading: "Nền tảng backend đã phê duyệt",
  excerpt:
    "Dùng Java 21, Spring Boot, Gradle Kotlin DSL và Gradle Wrapper. Bắt đầu với Gradle single-project build theo định hướng Modular Monolith.",
  illustrativeTokens: 420,
};

const decisionsChunk: DocumentChunk = {
  id: "gradle-decision",
  documentId: "decision-log",
  heading: "Quyết định chọn Gradle",
  excerpt:
    "Project Owner phê duyệt Gradle thay Maven. Chỉ xem xét multi-project build khi có nhu cầu thực tế. Kiểm tra tương thích Java 21, Spring Boot và hướng tích hợp Spring AI trước CB-002C.",
  illustrativeTokens: 580,
};

const agentsChunk: DocumentChunk = {
  id: "agent-working-rules",
  documentId: "agent-rules",
  heading: "Ràng buộc làm việc trong repository",
  excerpt:
    "Kiểm tra Git trước khi sửa. Bảo toàn thay đổi hiện có và giới hạn công việc trong phạm vi được giao. Không tự thay đổi database schema hoặc thêm dependency ngoài phạm vi.",
  illustrativeTokens: 300,
};

const pendingValidationChunk: DocumentChunk = {
  id: "technology-to-validate",
  documentId: "tech-stack",
  heading: "Các lựa chọn còn chờ xác minh",
  excerpt:
    "PostgreSQL, pgvector, Flyway và Spring AI vẫn là đề xuất trong các phần tương ứng. Chưa chốt phiên bản Gradle và Spring Boot cho CB-002C trong tài liệu dự án.",
  illustrativeTokens: 900,
};

const chunks: readonly DocumentChunk[] = [
  stackChunk,
  decisionsChunk,
  agentsChunk,
  pendingValidationChunk,
  {
    id: "core-mvp-scope",
    documentId: "project-scope",
    heading: "Phạm vi ưu tiên",
    excerpt:
      "Core MVP gồm F01–F08. F09, F10 và F16 chỉ mở rộng khi đủ nguồn lực.",
    illustrativeTokens: 180,
  },
  {
    id: "superseded-build-note",
    documentId: "legacy-backend-notes",
    heading: "Ghi chú build cũ",
    excerpt:
      "Ghi chú minh họa từng xem xét Maven, đã được quyết định Gradle thay thế.",
    illustrativeTokens: 120,
  },
  {
    id: "archived-project-note",
    documentId: "archived-planning",
    heading: "Ghi chú khảo sát đã lưu trữ",
    excerpt: "Ghi chú minh họa cho trạng thái Archived trong Knowledge Hub.",
    illustrativeTokens: 80,
  },
];

export const proposedPrototypeMinimum = {
  tokens: 100,
  status: "proposed",
} as const;

const request: ContextRequest = {
  id: "prepare-backend-foundation",
  workspaceId: workspace.id,
  task: "Chuẩn bị Backend Foundation theo các quyết định đã duyệt về Java 21, Spring Boot và Gradle Kotlin DSL.",
  budget: { limit: 2000 },
  approvedAndCurrentOnly: true,
};

export function isApprovedAndCurrent(document: KnowledgeDocument) {
  return (
    document.processingStatus === "Ready" &&
    document.approvalStatus === "Approved" &&
    document.lifecycleStatus === "Active"
  );
}

function summarizeKnowledge(input: readonly KnowledgeDocument[]) {
  return {
    total: input.length,
    ready: input.filter((document) => document.processingStatus === "Ready")
      .length,
    approvedAndCurrent: input.filter(isApprovedAndCurrent).length,
    superseded: input.filter(
      (document) => document.lifecycleStatus === "Superseded",
    ).length,
  };
}

const eligibleDocumentIds = new Set(
  documents.filter(isApprovedAndCurrent).map(({ id }) => id),
);

// This fixed order is a sample retrieval response for the demo request.
const rankedChunks = [
  { chunk: stackChunk, mandatory: true, illustrativeRelevance: 0.96 },
  { chunk: decisionsChunk, mandatory: false, illustrativeRelevance: 0.91 },
  { chunk: agentsChunk, mandatory: true, illustrativeRelevance: 0.87 },
  {
    chunk: pendingValidationChunk,
    mandatory: false,
    illustrativeRelevance: 0.78,
  },
].filter(({ chunk }) => eligibleDocumentIds.has(chunk.documentId));

const candidates: readonly RetrievalCandidate[] = rankedChunks.map(
  ({ chunk, mandatory, illustrativeRelevance }, index) => ({
    chunkId: chunk.id,
    documentId: chunk.documentId,
    mandatory,
    rank: index + 1,
    illustrativeRelevance,
  }),
);

function makePackageExample(
  id: string,
  selected: typeof rankedChunks,
  userNotes = "",
): ContextPackage {
  const overheadTokens = 120;
  const sourceTokens = selected.reduce(
    (total, { chunk }) => total + chunk.illustrativeTokens,
    0,
  );
  const totalTokens = sourceTokens + overheadTokens;
  const status = userNotes
    ? "needs-recompute"
    : totalTokens > request.budget.limit
      ? "over-budget"
      : "within-budget";

  return {
    id,
    requestId: request.id,
    citations: selected.map(({ chunk, mandatory }) => ({
      documentId: chunk.documentId,
      chunkId: chunk.id,
      mandatory,
    })),
    userNotes,
    // New notes in the needs-recompute example are outside this last estimate.
    lastComputedUsage: {
      measurement: "illustrative",
      sourceTokens,
      overheadTokens,
      totalTokens,
    },
    status,
    canCopyOrExport: status === "within-budget",
  };
}

const selectedChunks = rankedChunks.filter(
  ({ chunk }) => chunk.id !== pendingValidationChunk.id,
);
const demoPackage = makePackageExample(demoPackageId, selectedChunks);
const emptyDocuments: readonly KnowledgeDocument[] = [];
const noResultsCandidates: readonly RetrievalCandidate[] = [];

export const demoFixtures = {
  user,
  workspace,
  documents,
  chunks,
  request,
  candidates,
  package: demoPackage,
  knowledgeSummary: summarizeKnowledge(documents),
} as const;

export const mockScenarios = {
  normal: demoFixtures,
  empty: {
    workspace,
    documents: emptyDocuments,
    knowledgeSummary: summarizeKnowledge(emptyDocuments),
  },
  processing: { documentId: "project-status" },
  error: {
    documentId: "failed-api-notes",
    message: "Không thể đọc nội dung mẫu. Kiểm tra tài liệu và thử lại.",
  },
  noResults: {
    request: {
      ...request,
      id: "backend-request-no-results",
      task: "Tìm hướng dẫn vận hành máy chủ tự động chưa xuất hiện trong workspace mẫu.",
    } satisfies ContextRequest,
    candidates: noResultsCandidates,
    package: null,
  },
  overBudget: {
    package: makePackageExample("demo-package-over-budget", rankedChunks),
  },
  needsRecompute: {
    package: makePackageExample(
      "demo-package-needs-recompute",
      selectedChunks,
      "Ghi chú người dùng: ưu tiên thiết lập Gradle Wrapper trước khi xem xét các lựa chọn lưu trữ.",
    ),
  },
} as const;
