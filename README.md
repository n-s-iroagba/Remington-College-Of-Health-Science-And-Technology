# 🪐 Agent Project Workspace

This is a Zero-Trust, Deterministic Software Development Lifecycle (SDLC) environment. This workspace is designed to be Agent-Agnostic: the rules, schemas, and folder structures are unchangeable "laws" that any AI Agent (internal or external) must follow to maintain compliance with ISO 15288 and ISO 27001.

## 🏗️ Repository Structure

This repository uses a Monorepo pattern to ensure a single source of truth between the Agent's generated documentation and the Human's implementation.

```text
├── .agent/                 # 🔒 HIDDEN: Agent Execution Rules & Constraints
│   ├── dag_manifest.yaml         # The 8-Phase SDLC Master Index (Forward + Reverse)
│   ├── inputs.schema.json        # The mathematical gate for the Agent's context
│   └── inputs.json               # 🟢 ACTION: Human-defined variables for the Agent
│
├── artifacts/                    # 🤖 GENERATED: Agent-authored JSON artifacts
│   ├── phase_0/                  # SEMP, ISMS, CMP...
│   ├── phase_1/                  # ConOps, StRS, SyRS, SRS...
│   └── ...
│
├── services/                     # 🟢 ACTION: Human Implementation (Microservices)
│   ├── auth-service/                 
│   └── api-gateway/                 
│
├── lexicon/                      # 📖 LEXICON: Shared project glossary
│   └── glossary.json
│
├── docker-compose.yml            # Docker setup to run the SDLC orchestrator
└── agent.sh                      # Local Protocol Enforcer (Requires Docker)
```

---

## 🔧 Environment Variables — Complete Reference

The orchestrator is configured entirely through environment variables. Below is the authoritative list of every variable, what it controls, and how to set it for each execution mode.

### Execution Mode Summary

| Mode | Description | Requires LLM? |
|------|-------------|----------------|
| **Antigravity** | Run inside an agentic AI session (e.g., Antigravity). No API key needed. The engine outputs the full drafting prompt and halts — the hosting agent fulfills the LLM call. | ❌ No |
| **API Key (Automated)** | Run standalone via Docker. The engine calls the LLM directly via `litellm`. Requires at least one API key. | ✅ Yes |

### Core Pipeline Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `PIPELINE_MODE` | No | `forward` | Which pipeline engine to run. Values: `forward`, `mutate`. Set in `docker-compose.yml` or `-e` flag. |
| `PROJECT_ROOT` | No | `/app/project_root` | Absolute path (inside the container) to the target codebase directory where generated source code is written. |
| `PROJECT_ROOT_HOST` | No | `.` (current directory) | Host-machine path mounted as `PROJECT_ROOT` inside the container. Used in `docker-compose.yml` volume mapping. |
| `AUTO_APPROVE` | No | _(unset)_ | Set to `1` to skip human approval gates. When unset, the pipeline pauses after each document for manual review. **Only applies to the Forward Engine.** |

### LLM Provider Variables

These control which LLM provider and model the engine uses for artifact drafting and auditing. They are read by `core/llm_gateway.py` via the `litellm` library.

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `LLM_PROVIDER` | No | `openai` | The LLM provider. Values: `openai`, `anthropic`, `deepseek`, or any `litellm`-supported provider. |
| `LLM_MODEL` | No | `gpt-4o` | The model identifier. Examples: `gpt-4o`, `claude-3-5-sonnet-20240620`, `deepseek-coder`. |
| `LLM_TEMPERATURE` | No | `0.0` | Temperature for LLM generation. Keep at `0.0` for deterministic output. |

### API Key Variables

**At least one** of these must be set for automated LLM execution. If **none** are set, the engine enters **Agent-Bypass (Dry Run)** mode.

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | Conditional | _(unset)_ | Your OpenAI API key. Required if `LLM_PROVIDER=openai`. |
| `ANTHROPIC_API_KEY` | Conditional | _(unset)_ | Your Anthropic API key. Required if `LLM_PROVIDER=anthropic`. |
| `DEEPSEEK_API_KEY` | Conditional | _(unset)_ | Your DeepSeek API key. Required if `LLM_PROVIDER=deepseek`. |

### Path Resolution Variables (Advanced / Docker)

These are typically set in the Dockerfile and should not need modification unless you change the mount layout.

| Variable | Required | Default (Dockerfile) | Description |
|----------|----------|----------------------|-------------|
| `DATA_DIR` | No | `/app/data` | Path to the orchestrator's data directory containing `waterfall_document_structure.json`, `language_framework_matrix.json`, etc. |
| `GLOSSARY_PATH` | No | `/software_development_pipeline_template/lexicon/glossary.json` | Path to the project glossary file. |
| `ARTIFACTS_DIR` | No | `/software_development_pipeline_template/artifacts` | Base path for generated artifacts. Engine appends `/forward` or `/reverse` automatically. |
| `INPUTS_PATH` | No | `/software_development_pipeline_template/.agent/inputs.json` | Path to the project's global inputs JSON file. |
| `STRUCTURE_PATH` | No | _(auto-resolved)_ | Path to `waterfall_document_structure.json`. Resolved by the engine at runtime. |
| `PROMPTS_DIR` | No | _(auto-resolved)_ | Path to the prompt config directory. Resolved by the engine at runtime. |

### Google Stitch MCP Integration Variables

These control the optional UI/UX generation integration with Google Stitch via the Model Context Protocol (MCP).

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `STITCH_MCP_URL` | No | `https://stitch.googleapis.com/mcp` | URL of the remote Stitch MCP server (SSE transport). Set to empty to use local stdio transport instead. |
| `STITCH_MCP_API_KEY` | No | _(none — must be provided)_ | Google API key for authenticating with the remote Stitch MCP server. **Must be set explicitly if using remote Stitch.** |
| `STITCH_MCP_CMD` | No | `npx` | Command to launch the local Stitch MCP server (stdio transport). Only used when `STITCH_MCP_URL` is empty. |
| `STITCH_MCP_ARGS` | No | `-y @google/stitch-mcp` | Arguments for the local Stitch MCP command. Only used when `STITCH_MCP_URL` is empty. |

---

## 🚀 Day 1: The Ignition Protocol

### Option A: Using Antigravity (No API Key Required)

If you are running the orchestrator within an Antigravity agentic session, no LLM API key is needed. The engine operates in **Agent-Bypass** mode.

**Step 1: Set up your `.env` file (minimal)**

Create a `.env` file in the root of this template directory:

```bash
# .env — Antigravity Mode (No API Key)
# Leave all API key variables UNSET or empty.
# OPENAI_API_KEY=
# ANTHROPIC_API_KEY=
# DEEPSEEK_API_KEY=

# Optional: Skip approval gates for faster iteration
AUTO_APPROVE=1
```

**Step 2: Configure `.agent/inputs.json`**

Edit `.agent/inputs.json` with your project parameters:
- `project_metadata` — Project name, domain (`web`, `mobile`, `iot`, `embedded systems`), regulatory domain
- `governance_and_planning` — Stakeholders, risk appetite, budget
- `technical_constraints` — Languages, decomposition preference (`monolith` / `microservices`), service list
- `design_specifications` — Brand guidelines, auth mechanisms, API style

**Step 3: Run natively**

```bash
python router.py forward
```

The engine will:
1. Load your `inputs.json`
2. Build the drafting prompt for the current Phase Gate document
3. Print the full prompt to the terminal and **halt** (`sys.exit(0)`)
4. The Antigravity agent reads the prompt, generates the JSON artifact, and saves it to the correct path in `artifacts/`
5. Restart: `python router.py forward` — the engine detects the new artifact and advances to the next document

> **Note:** In Antigravity mode, the engine resolves paths relative to its own directory structure (no Docker needed). Ensure both repos (`software_development_pipeline_orchestrator` and `software_development_pipeline_template`) are siblings in the same parent directory.

---

### Option B: Automated LLM Execution (API Key Required)

For fully autonomous execution where the engine calls the LLM directly.

**Step 1: Set up your `.env` file (full)**

Create a `.env` file in the root of this template directory:

```bash
# .env — Full Automated Mode

# ── LLM Provider (pick ONE set) ──────────────────
# Option 1: OpenAI (default)
OPENAI_API_KEY=sk-your-openai-key-here
LLM_PROVIDER=openai
LLM_MODEL=gpt-4o

# Option 2: Anthropic
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# LLM_PROVIDER=anthropic
# LLM_MODEL=claude-3-5-sonnet-20240620

# Option 3: DeepSeek
# DEEPSEEK_API_KEY=your-deepseek-key-here
# LLM_PROVIDER=deepseek
# LLM_MODEL=deepseek-coder

# ── Pipeline Control ─────────────────────────────
AUTO_APPROVE=1
# PIPELINE_MODE=forward   # Set by agent.sh automatically

# ── Google Stitch MCP (Optional UI Generation) ───
# STITCH_MCP_URL=https://stitch.googleapis.com/mcp
# STITCH_MCP_API_KEY=your-stitch-api-key-here
```

**Step 2: Build the Docker image**

From the orchestrator repo:
```bash
cd ../software_development_pipeline_orchestrator
docker build -t software_development_pipeline_orchestrator:latest .
cd ../software_development_pipeline_template
```

**Step 3: Run**

```bash
chmod +x agent.sh
./agent.sh validate   # Pre-flight schema check
./agent.sh run        # Start forward pipeline
```

Or via Docker Compose directly:
```bash
docker-compose up
```

The pipeline will:
- Read your `inputs.json`
- Perform schema validation
- Draft Governance (Phase 0) and Requirements (Phase 1)
- Write artifacts to the `artifacts/` folder
- Auto-advance through all 52 documents if `AUTO_APPROVE=1`

---

## 🔁 Mutation Propagation & Change Management

For managing updates and modifications to requirements or design specifications, the orchestrator implements a structured change flow:

```mermaid
graph TD
    A["[Human Write DOCX]\nHuman edits spec in Word"] --> B["[Convert to JSON]\nTranslate to JSON format"]
    B --> C["[Drop in /changes]\nPlace file in template changes/ directory"]
    C --> D["[AI Overwrites Master File]\nEngine parses newer version & overwrites master artifact"]
    D --> E["[AI Triggers Downstream Updates]\nImpact analysis flags stale downstream files & updates them"]
```

### Detailed Execution Steps:
1. **[Human Write DOCX]**: The human writes/edits a specification document in Word format (`.docx`) using structured metadata tables.
2. **[Convert to JSON]**: The updated `.docx` is converted to a JSON format (or the human drafts the JSON representation directly). *Note: The engine can do this conversion automatically if the `.docx` is dropped directly into the `/changes` folder.*
3. **[Drop in /changes]**: Drop the updated `.docx` or `.json` file into the `/changes` directory at the root of the template. The filename **must** start with the target document ID (e.g. `12_SRS_Update.docx` or `12_SRS_Update.json`).
4. **[AI Overwrites Master File]**: Upon running `./agent.sh run` or `./agent.sh mutate`, the AI checks `/changes`, verifies if the version is newer than the last processed version stored in `agent_state.json`, and overwrites the master file inside `artifacts/`.
5. **[AI Triggers Downstream Updates]**: The impact analysis tool flags downstream dependencies as `STALE` and triggers the mutation propagation process to rebuild/update all affected downstream files and source code.

### Running Mutations:

```bash
./agent.sh mutate                             # Auto-detect changes from /changes dir
python router.py mutate --docs 10,11          # Target specific document IDs
```

---

## 🔄 State Synchronization

If you are using external tools or AI assistants that need to know the active Phase Gate status of the pipeline, synchronize the pipeline state to your local workspace:

```bash
./agent.sh sync
```

This runs `scripts/update_rtm_state.py` to extract the current orchestrator status from the checkpoint and output a clean, human-and-machine-readable `RTM_STATE.md` file in the root of the workspace.

---

## ⚠️ Agent Directives & Guardrails

- **Zero Hallucination Policy:** Every field in `artifacts/` must be sourced from `inputs.json` or an upstream artifact. If an Agent invents data, it will be caught by the validations.
- **Code-to-Doc Traceability:** All code in `services/` must include the `@satisfies` annotation mapping back to the Software Design Document.
- **Requirements Mutation:** If you need to change a requirement, modify the upstream artifact or `inputs.json`. The orchestrator's Impact Analysis skill will automatically detect this and flag downstream artifacts as `STALE` for redrafting.

## 🛠️ Required Edits for Your Setup

Before you deploy this:

- **Registry URL:** In `agent.sh`, the image is currently set to `software_development_pipeline_orchestrator:latest`. If you push this to a remote registry, update `agent.sh` and `docker-compose.yml` to point to your hosted image.
- **Phase 3 Mapping:** Ensure your ADR (Architectural Decision Record) templates in the engine are updated to reflect the Monorepo structure for microservices.
- **Claude Code Config:** If using Claude Code, you must provide a `.claudecode.json` (or equivalent) that explicitly points the Agent to `.agent/dag_manifest.yaml` as its primary instruction set.