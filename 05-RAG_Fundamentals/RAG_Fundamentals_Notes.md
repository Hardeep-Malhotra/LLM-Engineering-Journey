# Retrieval Augmented Generation (RAG)

## Complete Fundamentals --- Easy English + Hinglish Notes

> **Learning goal:** Understand why RAG is needed, how it works, and how
> its core components fit together before implementing RAG with Node.js
> and TypeScript.

------------------------------------------------------------------------

## Table of Contents

1.  [What is an LLM?](#1-what-is-an-llm)
2.  [Why Do We Need RAG?](#2-why-do-we-need-rag)
3.  [Three Approaches: Fine-Tuning, ICL and
    RAG](#3-three-approaches-fine-tuning-icl-and-rag)
4.  [What is RAG?](#4-what-is-rag)
5.  [RAG Architecture: The Four Main
    Steps](#5-rag-architecture-the-four-main-steps)
6.  [Step 1 --- Indexing](#6-step-1--indexing)
7.  [Step 2 --- Retrieval](#7-step-2--retrieval)
8.  [Step 3 --- Augmentation](#8-step-3--augmentation)
9.  [Step 4 --- Generation](#9-step-4--generation)
10. [Offline Indexing vs Online
    Querying](#10-offline-indexing-vs-online-querying)
11. [Important RAG Concepts](#11-important-rag-concepts)
12. [Common RAG Failure Scenarios](#12-common-rag-failure-scenarios)
13. [RAG Security Basics](#13-rag-security-basics)
14. [RAG Glossary](#14-rag-glossary)
15. [Interview Questions](#15-interview-questions)
16. [Quick Revision](#16-quick-revision)

------------------------------------------------------------------------

# 1. What is an LLM?

**LLM = Large Language Model**

An LLM is an AI model trained on a large amount of text and other data.
It learns language patterns and uses those patterns to understand
prompts and generate responses.

Examples: - GPT - Gemini - Claude - Llama

### Simple example

User asks:

> What is Node.js?

An LLM can generate an explanation using knowledge and patterns learned
during training.

### Hinglish

LLM ek trained AI model hota hai. Isko training ke dauraan bahut saara
data diya jata hai. Model us data se language patterns aur information
ke relationships learn karta hai. Jab hum prompt dete hain, model apni
learned capabilities ke basis par response generate karta hai.

**Important:** An LLM does not automatically know every private, newly
created, or live piece of information. Its knowledge and capabilities
depend on its training, model design, and available tools.

------------------------------------------------------------------------

# 2. Why Do We Need RAG?

An LLM can be powerful, but relying only on its internal learned
knowledge creates some limitations.

## 2.1 Private Data

Imagine a company has internal documents:

-   `Employee_Policy.pdf`
-   `Salary_Structure.pdf`
-   `Company_Rules.pdf`

An employee asks:

> How many paid leaves does ABC company provide?

A general LLM may not know the answer because the company's private
policy was not part of its training data.

**Hinglish:** Company ka private data model ko automatically pata nahi
hota. Jab tak hum relevant information model ko provide nahi karte, woh
accurate company-specific answer nahi de sakta.

## 2.2 Outdated Information

A model's training knowledge may have a cutoff date.

Example:

-   The company had an old leave policy in 2025.
-   The company updates its policy in 2026.
-   An employee asks about the 2026 policy.

The model may not know the latest update.

**RAG solution:** Keep the external knowledge source updated and
retrieve information from that source when a question arrives.

> RAG does not automatically update itself from the internet. The
> documents or data sources connected to the RAG system must be updated.

## 2.3 Hallucinations

**Hallucination** means an AI model generates information that sounds
confident but is incorrect, unsupported, or invented.

Example:

Actual policy: 18 paid leaves per year.

LLM's unsupported answer:

> ABC company provides 30 paid leaves annually.

RAG can provide relevant evidence from the company's policy so the model
has a better basis for answering.

> **Important:** RAG can reduce hallucinations, but it cannot guarantee
> that every answer will be correct. Retrieval may be poor, context may
> be incomplete, or the model may misunderstand the evidence.

### Visual: Why RAG is useful

``` mermaid
flowchart TD
    A["User asks a company-specific question"] --> B{"Does the LLM have reliable, current information?"}
    B -->|"No / uncertain"| C["Retrieve relevant company documents"]
    B -->|"Yes"| D["LLM may answer using available knowledge"]
    C --> E["Provide retrieved evidence to the LLM"]
    E --> F["Generate an evidence-grounded answer"]
    F --> G["Return answer with source when available"]
    classDef problem fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D
    classDef process fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef success fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class B problem
    class C,E process
    class F,G success
```

------------------------------------------------------------------------

# 3. Three Approaches: Fine-Tuning, ICL and RAG

These approaches solve different problems. They are not always direct
replacements for one another.

## 3.1 Fine-Tuning

**Fine-tuning** means taking an already pretrained model and training it
further on a selected dataset to adapt its behavior or capabilities.

Example:

A company wants a model to follow a particular response format or
perform a specialized task consistently. It may fine-tune a suitable
model using high-quality examples.

``` mermaid
flowchart TD
    A["Pretrained LLM"] --> B["Additional training data"]
    B --> C["Fine-tuning process"]
    C --> D["Adapted model"]
    classDef a fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef b fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef c fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A a
    class B,C b
    class D c
```

### Limitations

-   Training can require compute, data, time, and expertise.
-   Frequently changing facts may be inconvenient to maintain through
    training.
-   Fine-tuning does not guarantee factual recall.
-   It does not automatically eliminate hallucinations.

**Hinglish:** Fine-tuning mein model ko additional examples par train
karte hain. Is process mein model ke weights update ho sakte hain. Ye
behavior aur task performance adapt karne ke liye useful hai, lekin har
naye document ko model mein train karna practical solution nahi hota.

## 3.2 In-Context Learning (ICL)

In-Context Learning means providing instructions, examples, or relevant
information inside the prompt so the model can perform a task without
updating its model weights.

Example:

``` text
You are a sentiment classifier.

Example 1:
Input: This product is amazing.
Output: Positive

Example 2:
Input: This product is terrible.
Output: Negative

Now classify:
Input: This product is good.
Output:
```

The model uses the examples in the prompt to understand the requested
task.

**Hinglish:** Hum model ko prompt ke andar examples dete hain. Model un
examples ko context ke roop mein use karke task perform karta hai. Model
ko dobara train nahi karte.

## 3.3 Retrieval Augmented Generation (RAG)

RAG extends the idea of providing useful context to the model.

Instead of manually adding all relevant information to every prompt, the
application retrieves relevant external information for the user's query
and adds it to the prompt.

``` mermaid
flowchart TD
    A["User question"] --> B["Search external knowledge"]
    B --> C["Retrieve relevant information"]
    C --> D["Add information to prompt"]
    D --> E["LLM generates response"]
    classDef input fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef retrieval fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A input
    class B,C,D retrieval
    class E output
```

### Comparison

  -----------------------------------------------------------------------
  Approach                Main purpose            Model weights updated?
  ----------------------- ----------------------- -----------------------
  Fine-tuning             Adapt model behavior or Yes, during training
                          capabilities            

  In-Context Learning     Give                    No
                          examples/instructions   
                          in the prompt           

  RAG                     Retrieve external       No, not during normal
                          knowledge and provide   RAG querying
                          it as context           
  -----------------------------------------------------------------------

**Remember:** - Fine-tuning → Adapt the model. - ICL → Give examples or
context in the prompt. - RAG → Retrieve relevant external knowledge for
the prompt.

------------------------------------------------------------------------

# 4. What is RAG?

**RAG = Retrieval Augmented Generation**

RAG is an AI application architecture that combines: 1. Retrieval ---
finding relevant information from an external knowledge source. 2.
Augmentation --- adding that information to the LLM's prompt. 3.
Generation --- using the LLM to generate a response based on the
augmented prompt.

### Simple definition

> RAG is a technique in which an application retrieves relevant
> information from an external knowledge source and provides it to an
> LLM as context before generating an answer.

### Hinglish definition

RAG mein user ke question ke basis par hum external documents ya
database se relevant information search karte hain. Phir retrieved
information ko user ke question ke saath LLM ke prompt mein add karte
hain. LLM us context ke basis par answer generate karta hai.

------------------------------------------------------------------------

# 5. RAG Architecture: The Four Main Steps

The four commonly described stages are:

1.  **Indexing** --- Prepare documents and make them searchable.
2.  **Retrieval** --- Find relevant information for a user query.
3.  **Augmentation** --- Add retrieved information to the prompt.
4.  **Generation** --- Ask the LLM to produce the response.

## Complete architecture

``` mermaid
flowchart TD
    subgraph INDEX["OFFLINE / BACKGROUND: INDEXING"]
        A["PDF / DOCX / TXT / Web data"] --> B["Document ingestion"]
        B --> C["Text extraction and cleaning"]
        C --> D["Chunking"]
        D --> E["Embedding model"]
        E --> F[("Vector database<br/>Vectors + Text + Metadata")]
    end

    subgraph QUERY["ONLINE: USER QUERY"]
        G["User question"] --> H["Create query embedding"]
        H --> I["Similarity / Hybrid search"]
        F --> I
        I --> J["Relevant chunks"]
        J --> K["Augment prompt with context"]
        G --> K
        K --> L["LLM"]
        L --> M["Grounded answer"]
    end

    classDef source fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef process fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef storage fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef result fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,G source
    class B,C,D,E,H,I,J,K process
    class F storage
    class L,M result
```

**Important:** Indexing is normally performed before a user asks a
question. Retrieval, augmentation, and generation happen when the query
is processed.

------------------------------------------------------------------------

# 6. Step 1 --- Indexing

## What is Indexing?

Indexing is the preparation process that converts source documents into
a searchable representation.

Imagine a company admin uploads:

`Employee_Policy_2026.pdf`

The document contains:

> All permanent employees are eligible for 18 paid leaves annually.
> Employees can apply for leave through the HR portal.

We cannot assume that the vector database can directly understand and
search the raw PDF in the way we need. We first process it.

## 6.1 Document Ingestion

**Document ingestion** means bringing documents or data into our
application so that they can be processed.

Possible sources:

-   PDF
-   DOCX
-   TXT
-   CSV
-   HTML
-   Web pages
-   Database records

Example flow:

``` text
Admin uploads PDF
       |
       v
Backend receives file
       |
       v
PDF parser extracts text
       |
       v
Extracted text is ready for processing
```

**Hinglish:** Document ingestion ka matlab source files ko application
mein lana aur unka content processing ke liye load karna.

## 6.2 Document Processing

After loading, we may need to: - Extract text. - Remove unwanted
characters or repeated headers. - Handle page breaks and formatting. -
Preserve headings and useful structure. - Attach metadata such as
filename, page number, document ID, and access scope.

Good document processing matters because poor extracted text leads to
poor chunks and poor retrieval.

## 6.3 Chunking

**Chunking** means dividing a large document into smaller text segments
called chunks.

Example original document:

``` text
All permanent employees are eligible for
18 paid leaves annually.

Employees can apply for leave through
the HR portal.

The company holiday calendar is published
at the beginning of each year.
```

Illustrative chunks:

``` text
Chunk 1:
All permanent employees are eligible for
18 paid leaves annually.

Chunk 2:
Employees can apply for leave through
the HR portal.

Chunk 3:
The company holiday calendar is published
at the beginning of each year.
```

### Visual: Chunking

``` mermaid
flowchart TD
    A["Large document<br/>100 pages"] --> B["Chunking strategy"]
    B --> C["Chunk 1<br/>Leave eligibility"]
    B --> D["Chunk 2<br/>Leave application"]
    B --> E["Chunk 3<br/>Holiday calendar"]
    classDef source fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef chunk fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,B source
    class C,D,E chunk
```

### Why do we use chunking?

-   Smaller pieces are easier to retrieve.
-   Search can return focused information rather than an entire large
    document.
-   It helps manage the amount of context sent to the LLM.
-   It can improve retrieval precision when chunk boundaries preserve
    meaning.

### Important clarification

Chunking does **not** mean every PDF page must become exactly one chunk.

A page may contain multiple chunks, and a chunk may sometimes span
multiple pages.

The right chunking strategy depends on document structure, content,
embedding model, retrieval needs, and context limits.

### Chunk size and overlap

-   **Chunk size:** How much text is placed in one chunk.
-   **Chunk overlap:** How much text is repeated between neighboring
    chunks.

Illustration:

``` text
Document text:
[A B C D E F G H I J]

Chunk 1:
[A B C D E]

Chunk 2:
        [D E F G H]

Chunk 3:
                [G H I J]
```

The repeated parts are overlap. This can preserve context near chunk
boundaries.

Too-small chunks may lose useful context. Too-large chunks may contain
unrelated information and make retrieval less focused.

## 6.4 Embeddings

### What are embeddings?

An embedding is a numerical vector representation of content, produced
by an embedding model.

Example text:

``` text
Employees get 18 paid leaves annually.
```

An embedding model may represent it with a vector such as:

``` javascript
[
  0.21,
  0.84,
  -0.32,
  0.57,
  0.19
]
```

These values are **illustrative only**. Real embedding vectors can have
hundreds or thousands of dimensions, depending on the model.

### Why do we need embeddings?

Computers can perform mathematical operations on numerical vectors.
Embeddings make semantic similarity search possible.

Consider:

``` text
Sentence A:
"I love programming."

Sentence B:
"I enjoy writing code."
```

The words differ, but the meanings are similar.

A suitable embedding model may map these sentences to nearby regions in
vector space.

### Visual: Semantic similarity

``` mermaid
flowchart TD
    A["Text: I love programming"] --> C["Embedding model"]
    B["Text: I enjoy writing code"] --> C
    C --> D["Numerical vectors"]
    D --> E["Compare vector similarity"]
    E --> F["Similar semantic meaning"]
    classDef text fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef vector fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef result fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,B text
    class C,D,E vector
    class F result
```

**Hinglish:** Embedding model text ke meaning ko numbers ke vector mein
represent karta hai. Similar meaning wale sentences ke vectors often
vector space mein paas ho sakte hain.

### Important

For reliable vector comparison, document and query embeddings should use
compatible embedding models and the same vector dimensions.

------------------------------------------------------------------------

## 6.5 Vector Database

### What is a Vector Database?

A vector database is designed to store vector representations and
efficiently search for similar vectors.

Examples: - MongoDB Atlas Vector Search - Qdrant - Pinecone - Chroma -
Weaviate

A record may contain:

``` javascript
{
  text: "All permanent employees get 18 paid leaves annually.",

  embedding: [0.21, 0.84, -0.32, 0.57],

  metadata: {
    document: "Employee_Policy_2026.pdf",
    page: 12,
    category: "leave-policy"
  }
}
```

The vector values above are illustrative.

### What should we store?

  Field                 Purpose
  --------------------- ------------------------------------------------
  Original chunk text   Gives the LLM readable content after retrieval
  Embedding vector      Enables vector similarity search
  Document ID           Identifies the source document
  Page number           Helps locate the source
  Metadata              Supports filtering, permissions, and citations

**Is storing only embeddings sufficient?**

Usually not for a practical RAG application. We also need access to the
corresponding text and useful metadata, either in the same record or
through a reliable reference to another store.

### Vector database vs normal database

  -----------------------------------------------------------------------
  Normal database                     Vector database / vector search
  ----------------------------------- -----------------------------------
  Stores structured records and data  Stores or indexes vector
                                      representations

  Often queried using exact values,   Can search by vector similarity
  filters, and indexes                

  Example: find employee with ID 101  Example: find chunks semantically
                                      similar to a query
  -----------------------------------------------------------------------

A database can support both traditional data queries and vector search.
MongoDB Atlas, for example, can combine document data, metadata filters,
and vector search.

------------------------------------------------------------------------

# 7. Step 2 --- Retrieval

## What is Retrieval?

Retrieval means finding the most relevant information from the indexed
knowledge source for a user's question.

Example user query:

> What is the annual paid leave entitlement?

## 7.1 Query Embedding

The application converts the user's query into an embedding using a
compatible embedding model.

``` javascript
const query = "What is the annual paid leave entitlement?";

// Illustrative only — not a real model output.
const queryEmbedding = [0.22, 0.81, -0.30, 0.59];
```

Why?

Because the database contains vector representations of document chunks.
We need a query vector to search for semantically similar chunks.

## 7.2 Similarity Search

The vector search system compares the query vector with indexed document
vectors and finds nearby or similar vectors according to the selected
search method.

Example results:

  Retrieved chunk                           Illustrative similarity
  --------------------------------------- -------------------------
  Employees get 18 paid leaves annually                        0.96
  Leave applications use the HR portal                         0.72
  Company holiday calendar                                     0.35

These values are only for understanding. Actual scores and their
interpretation depend on the database, metric, index, and embedding
model.

## 7.3 Top-K Retrieval

**Top-K** means selecting the K most relevant results returned by a
retrieval method.

Example:

If `K = 2`, the retriever returns the two selected top results.

``` text
User query
    |
    v
Query embedding
    |
    v
Vector search
    |
    v
Top-K results
    |
    +---- Chunk 1: 18 paid leaves
    |
    +---- Chunk 2: HR portal process
```

A higher K is not always better. Too many chunks may add irrelevant
context, increase token usage, and confuse the model.

## 7.4 Retrieval is not always perfect

Retrieval quality can be affected by: - Poor document extraction. - Bad
chunk boundaries. - Unsuitable chunk size. - Weak or mismatched
embeddings. - Incorrect metadata filters. - Poor query wording. - An
unsuitable Top-K value. - A search strategy that does not match the
question.

Later, we will study BM25, hybrid search, reranking, and query
transformation to improve retrieval quality.

------------------------------------------------------------------------

# 8. Step 3 --- Augmentation

## What is Augmentation?

Augmentation means combining the user's question with the retrieved
information and adding it to the LLM prompt.

Retrieved chunks are not automatically known to the LLM. Our application
must pass the relevant context to the model.

### Example augmented prompt

``` text
SYSTEM:

You are a helpful company policy assistant.

Answer using the provided context.
If the answer is not available in the context,
say that you do not know.

CONTEXT:

All permanent employees are eligible for
18 paid leaves annually.

Employees can apply for leave through
the HR portal.

USER QUESTION:

What is the annual paid leave entitlement?
```

### What happened?

1.  We provided instructions.
2.  We added the retrieved company information.
3.  We included the original user question.
4.  We prepared the prompt for the LLM.

**Hinglish:** Augmentation mein retrieved context aur user query ko
combine karke LLM ke prompt mein add karte hain.

### Retrieval vs Augmentation

  -----------------------------------------------------------------------
  Retrieval                           Augmentation
  ----------------------------------- -----------------------------------
  Finds relevant information          Adds retrieved information to the
                                      prompt

  Searches the knowledge source       Prepares the LLM input

  Returns relevant chunks             Combines context and question
  -----------------------------------------------------------------------

**Do not confuse augmentation with generation.** Augmentation prepares
the input; generation produces the answer.

------------------------------------------------------------------------

# 9. Step 4 --- Generation

## What is Generation?

After augmentation, the application sends the prepared prompt to the
LLM.

The LLM uses the prompt instructions and retrieved context to generate a
response.

Example:

**User:**

> What is the annual paid leave entitlement?

**AI Assistant:**

> According to the company policy, all permanent employees are eligible
> for 18 paid leaves annually.

**Source:** `Employee_Policy_2026.pdf`, page 12.

The application can return source information alongside the answer when
the retrieved chunks contain reliable source metadata.

### Important

A retrieved document does not guarantee a correct answer. The model may
still: - Misread the context. - Ignore instructions. - Combine unrelated
facts. - Generate unsupported information.

A good RAG system should use clear instructions, evidence checks,
citations where possible, and an abstention strategy when evidence is
insufficient.

------------------------------------------------------------------------

# 10. Offline Indexing vs Online Querying

This is one of the most important architecture concepts.

## 10.1 Offline / Background Indexing

Documents are processed before users ask questions.

``` mermaid
flowchart TD
    A["Upload 10,000 PDFs"] --> B["Document ingestion"]
    B --> C["Extract and clean text"]
    C --> D["Chunk documents"]
    D --> E["Generate embeddings"]
    E --> F[("Vector database")]
    classDef source fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef process fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef store fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A source
    class B,C,D,E process
    class F store
```

The indexing process can run when documents are uploaded, updated, or
scheduled for reprocessing.

## 10.2 Online / Query-Time Processing

When a user asks a question, we do not normally read and embed all
original PDFs again.

Instead:

``` mermaid
flowchart TD
    A["User question"] --> B["Create query embedding"]
    B --> C["Search vector index"]
    C --> D["Retrieve relevant chunks"]
    D --> E["Augment prompt"]
    E --> F["LLM generates answer"]
    F --> G["Return answer"]
    classDef input fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef process fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A input
    class B,C,D,E process
    class F,G output
```

### Why separate these processes?

-   Document processing can be expensive.
-   Embeddings do not need to be regenerated for every question.
-   Query handling becomes faster.
-   Background workers can process large uploads.
-   Updated documents can be re-indexed independently.

**Hinglish:** Documents ko pehle process karke vector database mein
store kar dete hain. User query aane par sirf query embedding banate
hain, relevant chunks retrieve karte hain aur LLM ko context dete hain.

------------------------------------------------------------------------

# 11. Important RAG Concepts

## 11.1 Embedding Model

A model that converts text or other supported content into vector
representations.

It is used during: - Document indexing. - Query embedding.

The document and query sides should use compatible embedding spaces.

## 11.2 Retriever

A retriever is the component responsible for finding and returning
relevant documents or chunks for a query.

It may use: - Vector similarity search. - Keyword search. - Hybrid
search. - Metadata filtering. - Other retrieval strategies.

## 11.3 Similarity Search

A search technique that finds items whose vector representations are
similar to the query vector.

Common distance or similarity measures include: - Cosine similarity. -
Dot product. - Euclidean distance.

The exact score interpretation depends on the selected metric and
implementation.

## 11.4 Metadata

Metadata is additional information associated with a document or chunk.

Example:

``` javascript
{
  documentId: "policy-2026",
  filename: "Employee_Policy_2026.pdf",
  page: 12,
  department: "HR",
  tenantId: "company-123"
}
```

Metadata helps with: - Source tracking. - Filtering. - Citations. -
Document management. - Access control when correctly enforced by the
application and retrieval layer.

------------------------------------------------------------------------

# 12. Common RAG Failure Scenarios

Understanding failure is essential for real-world RAG engineering.

## Scenario 1: Company policy is updated

**Problem:** The vector database still contains chunks from the old
policy.

**Solution:** 1. Upload the new version. 2. Process the updated
document. 3. Create new chunks. 4. Generate new embeddings. 5. Update or
replace the old indexed records. 6. Ensure retrieval excludes obsolete
versions.

This is called document re-indexing or index updating.

## Scenario 2: Irrelevant chunks are retrieved

Possible causes: - Poor chunking. - Poor text extraction. - Unsuitable
embedding model. - Incorrect query embedding. - Wrong metadata
filters. - Poor Top-K configuration. - Weak retrieval strategy.

Possible improvements: - Better chunking. - Hybrid search. - Query
transformation. - Reranking. - Better metadata filtering.

## Scenario 3: Correct chunks, wrong answer

Retrieval may have worked, but generation failed.

Debug by checking: 1. What chunks were retrieved? 2. Were they actually
relevant? 3. What exact context was sent to the LLM? 4. Were the prompt
instructions clear? 5. Did the model follow the evidence? 6. Was the
answer supported by the source?

Possible improvements: - Better prompts. - Clearer context formatting. -
Source citations. - Answer validation. - Abstention when evidence is
insufficient.

## Scenario 4: Too much irrelevant context

Retrieving too many chunks may: - Increase token usage. - Increase
latency. - Introduce unrelated information. - Make the answer less
focused.

Possible improvements: - Tune Top-K. - Rerank results. - Compress
context. - Use metadata filters.

------------------------------------------------------------------------

# 13. RAG Security Basics

RAG applications often access private documents, so retrieval must
respect user permissions.

### Example

Employee A asks:

> What is Employee B's salary?

The vector database may contain a matching salary record. But that does
not mean the user is authorized to see it.

### Correct security flow

``` mermaid
flowchart TD
    A["User asks a question"] --> B["Authenticate user"]
    B --> C["Check authorization and access scope"]
    C --> D["Apply tenant and document permission filters"]
    D --> E["Retrieve only authorized chunks"]
    E --> F["Send permitted context to LLM"]
    F --> G["Return authorized answer"]
    classDef security fill:#FEE2E2,stroke:#DC2626,color:#7F1D1D
    classDef process fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,B,C,D security
    class E,F process
    class G output
```

### Security principles

-   Authenticate users.
-   Enforce authorization on the backend.
-   Apply document-level and tenant-level access filters.
-   Do not rely only on prompt instructions for security.
-   Avoid exposing unauthorized retrieved content to the LLM.
-   Protect sensitive logs and stored documents.

**Important:** A prompt saying "Do not reveal private information" is
not a substitute for backend authorization.

------------------------------------------------------------------------

# 14. RAG Glossary

  -----------------------------------------------------------------------
  Term                                Easy meaning
  ----------------------------------- -----------------------------------
  LLM                                 Large Language Model

  RAG                                 Retrieval Augmented Generation

  Indexing                            Preparing data for search

  Ingestion                           Bringing documents into the
                                      application

  Chunk                               A smaller segment of a document

  Chunking                            Dividing text into smaller segments

  Embedding                           Numerical vector representation of
                                      content

  Vector                              An ordered collection of numerical
                                      values

  Vector Database                     System for storing/searching vector
                                      representations

  Similarity Search                   Finding semantically similar
                                      vectors

  Retrieval                           Finding relevant information

  Retriever                           Component that retrieves relevant
                                      documents

  Augmentation                        Adding retrieved context to the
                                      prompt

  Generation                          LLM produces the response

  Metadata                            Additional information about a
                                      document/chunk

  Top-K                               Number of top results selected

  Hallucination                       Unsupported or incorrect
                                      model-generated information

  Fine-tuning                         Additional model training to adapt
                                      behavior/capabilities

  In-Context Learning                 Using examples/instructions in the
                                      prompt

  Re-indexing                         Updating the searchable index after
                                      data changes
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 15. Interview Questions

## Basic

**Q1. What is RAG?**

RAG is an architecture that retrieves relevant external information and
provides it to an LLM as context before generating a response.

**Q2. Why is RAG needed?**

It helps applications answer questions using private, domain-specific,
or updated external information and can reduce unsupported answers.

**Q3. What are the four main stages of RAG?**

Indexing, Retrieval, Augmentation, and Generation.

**Q4. What is chunking?**

Chunking divides large documents into smaller text segments so relevant
pieces can be retrieved efficiently.

**Q5. What are embeddings?**

Embeddings are numerical vector representations of content that help
systems compare semantic similarity.

## Intermediate

**Q6. Why do we need a vector database?**

It stores or indexes vector representations and supports efficient
similarity search to retrieve relevant content.

**Q7. What is the difference between retrieval and augmentation?**

Retrieval finds relevant content. Augmentation adds that content to the
LLM prompt with the user's question.

**Q8. Does RAG eliminate hallucinations?**

No. It can reduce hallucinations by providing evidence, but retrieval
and generation can still fail.

**Q9. What happens when a source document is updated?**

The updated content should be processed, chunked, embedded, and
reflected in the searchable index. Old versions should be handled so
stale information is not returned.

**Q10. Why should documents not be re-embedded on every user query?**

Document embeddings can be generated during indexing and reused. At
query time, the application usually embeds only the user's query and
searches the existing index.

## Scenario-based

**Q11. The correct document was retrieved, but the answer is wrong. What
would you inspect?**

Inspect retrieved chunks, the final augmented prompt, model output,
prompt instructions, and evidence-grounding behavior.

**Q12. How do you prevent one employee from accessing another employee's
private records?**

Enforce authentication and authorization on the backend, apply
document-level and tenant-level filters, and retrieve only permitted
data.

**Q13. Why might a retriever return irrelevant chunks?**

Poor extraction, chunking, embeddings, query formulation, metadata
filters, or retrieval configuration can all cause poor results.

------------------------------------------------------------------------

# 16. Quick Revision

## RAG in one diagram

``` mermaid
flowchart TD
    A["Documents"] --> B["INGESTION"]
    B --> C["CHUNKING"]
    C --> D["EMBEDDINGS"]
    D --> E[("VECTOR DATABASE")]
    F["USER QUERY"] --> G["QUERY EMBEDDING"]
    G --> H["RETRIEVAL"]
    E --> H
    H --> I["AUGMENTATION"]
    F --> I
    I --> J["LLM GENERATION"]
    J --> K["FINAL ANSWER"]
    classDef input fill:#DBEAFE,stroke:#2563EB,color:#1E3A8A
    classDef process fill:#FEF3C7,stroke:#D97706,color:#78350F
    classDef store fill:#EDE9FE,stroke:#7C3AED,color:#4C1D95
    classDef output fill:#DCFCE7,stroke:#16A34A,color:#14532D
    class A,F input
    class B,C,D,G,H,I process
    class E store
    class J,K output
```

### Remember these 10 points

1.  LLMs are trained models that generate responses using learned
    patterns and available context.
2.  LLMs may not know private or newly updated information.
3.  Hallucinations are incorrect or unsupported generated claims.
4.  RAG retrieves external information and adds it to the prompt.
5.  Indexing prepares documents before query-time retrieval.
6.  Chunking divides large text into smaller segments.
7.  Embeddings represent content as numerical vectors.
8.  Vector search helps find semantically relevant chunks.
9.  Augmentation combines retrieved context with the user's question.
10. Generation produces the final answer using the prepared prompt.

## What to learn next

Now that the RAG fundamentals are clear, follow this order:

1.  **Document Ingestion** --- PDF, DOCX, TXT, CSV and web content.
2.  **Document Processing** --- extraction, cleaning, normalization and
    metadata.
3.  **Chunking Strategies** --- fixed-size, recursive, structure-aware
    and semantic chunking.
4.  **Embeddings Fundamentals** --- models, dimensions and vector
    spaces.
5.  **Similarity Search** --- cosine similarity, dot product and
    Euclidean distance.
6.  **Vector Databases** --- indexing, storage and ANN search.

After understanding the concepts, implement each component with
**Node.js + TypeScript**.

------------------------------------------------------------------------

> **Final learning principle:** Learn the concepts independently of the
> programming language. Then implement them in your chosen stack ---
> TypeScript and Node.js.

**Your goal is not just to use a RAG framework. Your goal is to
understand what happens inside the RAG pipeline.**
