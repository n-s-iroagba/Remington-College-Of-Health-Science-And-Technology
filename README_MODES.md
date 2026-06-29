# 🚀 SDLC Pipeline Orchestrator: Developer's Mode Guide

This guide details the two operating modes of the Zero-Trust, Deterministic Software Development Lifecycle (SDLC) orchestrator.

---

## 1. Forward Mode (New Software Generation)
Use this mode to construct a compliant, audited project and generate codebase files entirely from scratch based on a set of target stakeholder specifications.

### How to Run
- **Via Local Script (`agent.sh`)**:
  ```bash
  ./agent.sh run
  ```
- **Via Docker Command**:
  ```bash
  docker run --rm \
    -v $(pwd):/software_development_pipeline_template \
    -v $(pwd):/app/project_root \
    -e OPENAI_API_KEY=$OPENAI_API_KEY \
    -e PIPELINE_MODE=forward \
    software_development_pipeline_orchestrator:latest
  ```
- **Via Native Python (Local Development)**:
  ```bash
  python3 main.py --mode forward
  ```

### Data to Provide & Where to Keep It
- **Immutable Inputs**: Set in `.agent/inputs.json`. You must define:
  - `project_metadata`: Name, compliance standards, repository type.
  - `stakeholder_matrix`: Users, roles, and approval tiers.
  - `technical_constraints`: Languages, decomposition preferences (monolith/microservices), database types, styling frameworks.
  - `compliance_goals`: ISO 15288/27001 targets.
- **Workflow Schema/Blueprint**: Waterfall phase list and documents defined in `data/waterfall_document_structure.json` in the orchestrator.
- **Prompt Templates**: Prompt injection instructions located in `prompts/` directory.

### Where to View Outputs
- **SDLC Document Artifacts**: Sequentially authored JSON files are outputted to `artifacts/forward/phase_0/` through `artifacts/forward/phase_8/` (e.g. `artifacts/forward/phase_1/12_SRS_artifact.json`).
- **Glossary Lexicon**: Updates to terminology are appended directly to `lexicon/glossary.json`.
- **Target Codebase**: Generates functional codebase (source code files), configurations (such as linting and pre-commit hooks), and test specifications inside the directory mapped to `/app/project_root`. When running `./agent.sh run`, this defaults to the root of the template repository. If a custom folder is provided (via `PROJECT_ROOT` environment variable or volume mount mapping), files will be generated there.

---

## 2. Mutate Mode (Existing Project Compliance Updates)
Use this mode to propagate modifications made to requirements, designs, or configuration templates down to the design docs, database schemas, and codebase.

### How to Run
- **Via Local Script (`agent.sh`)**:
  ```bash
  ./agent.sh mutate
  ```
- **Via Docker Command**:
  ```bash
  docker run --rm \
    -v $(pwd):/software_development_pipeline_template \
    -v $(pwd):/app/project_root \
    -e OPENAI_API_KEY=$OPENAI_API_KEY \
    -e PIPELINE_MODE=mutate \
    software_development_pipeline_orchestrator:latest
  ```
- **Via Native Python (Local Development)**:
  ```bash
  python3 main.py --mode mutate
  ```

### Data to Provide & Where to Keep It
- **Document Revisions (`/changes`)**: Drop changed `.docx` (or raw `.json` compliance files) directly into the `changes/` directory.
  - *Naming Constraint*: Filenames must start with the document ID to update (e.g., `12_SRS_Update.docx` or `12_SRS_Update.json`).
- **Direct Artifact Editing**: Edit any JSON artifact file directly inside the active `artifacts/forward/` folder (e.g., modifying `artifacts/forward/phase_1/12_SRS_artifact.json` on disk).
- **Persistent Baseline**: The baseline state is kept in `artifacts/forward/.pipeline_state.json`.

### Where to View Outputs
- **Updated Artifacts**: The modified artifact is validated and overwrites the master file inside `artifacts/forward/phase_X/`.
- **Downstream Mutation Propagation**: Re-drafted downstream documents impacted by the mutation are overwritten in their respective subdirectories.
- **Codebase Mutations**: Functional implementation changes are propagated directly to the target codebase directory mapped to `/app/project_root`.
- **Mutation Summary**: Review the final output console logs or check the active checkpoint (`artifacts/forward/.pipeline_state.json`) for the full history of mutations.


