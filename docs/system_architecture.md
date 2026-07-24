# System Architecture & Flow

1. **Ingestion Layer**:
   - Webhook/Chat Trigger intercepts incoming queries.
   - Regex routes requests to GitHub ZIP extraction or Google Drive REST API traversal.

2. **Processing Layer**:
   - In-memory binary buffering converts multi-format code files into standard UTF-8 string buffers.
   - Recursive character text splitting chunks code ($3000$ characters per chunk, $100$ character overlap) while attaching source metadata (`fileName`, `path`/`fileID`).

3. **Embedding & Storage**:
   - `Google Gemini Embeddings Plus` projects vectors into 768 dimensions.
   - Upserted into Pinecone Vector database under namespace indexes.

4. **Retrieval & Conversational Layer**:
   - AI Agent invokes Pinecone as a vector tool to perform top-K ($50$) similarity search.
   - Grounded prompt context combined with 50-turn memory buffer feeds `Google Gemini` LLM to render precise code explanations.