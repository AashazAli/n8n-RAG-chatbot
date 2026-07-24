# Multi-Source Codebase RAG Orchestrator

An automated, event-driven AI agent workflow built on **n8n**, **Pinecone**, and **Google Gemini** that dynamically ingests, parses, chunks, and indexes complete codebases from **GitHub repositories** and **Google Drive folders** for deep retrieval-augmented codebase analysis.

---

## Key Features

- **Automated Source Routing**: Detects incoming user links via chat and routes processing between GitHub ZIP decompression pipelines and recursive Google Drive API queries.
- **Selective Extension Filtering**: Filters repository payloads to extract only relevant source code files across 40+ programming languages and configuration formats.
- **Sub-Workflow Orchestration**: Offloads chunking, embedding generation, and vector insertion to sub-workflows for scalability and concurrency.
- **Contextual Code Search**: Uses Pinecone vector embeddings (`Google Gemini Embedding`) to perform semantic retrieval over function definitions, classes, and architectural logic.
- **Conversational AI Agent**: Powered by Gemini LLM with windowed memory buffer to answer developer questions grounded in ingested codebase context.

---

## Tech Stack

- **Workflow Orchestration**: n8n (Docker local / hosted)
- **Vector Database**: Pinecone
- **Embeddings & LLM**: Google Gemini (`embeddingsGoogleGeminiPlus`, `lmChatGoogleGemini`)
- **Integrations**: GitHub API / Zip Archive, Google Drive v3 REST API
- **Language**: JavaScript (n8n Code Nodes / Node.js Buffer)

---

## Getting Started

### Prerequisites

1. An active [n8n](https://n8n.io/) instance.
2. A [Pinecone](https://www.pinecone.io/) account and active Index configured with 768 dimensions.
3. Google Gemini API credentials.
4. Google Drive OAuth2 credentials (for Drive ingestion).

### Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone [https://github.com/your-username/ai-codebase-rag-orchestrator.git](https://github.com/your-username/ai-codebase-rag-orchestrator.git)
   cd ai-codebase-rag-orchestrator