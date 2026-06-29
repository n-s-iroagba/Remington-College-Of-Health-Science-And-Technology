#!/bin/bash

# 1. Load Tokens/Secrets from local .env
# This allows your raw editor to pass engine-specific tokens without hardcoding.
if [ -f .env ]; then
  # Load environment variables line-by-line supporting spaces and quotes (Bug #17 Fix)
  while IFS= read -r line || [ -n "$line" ]; do
    if [[ ! "$line" =~ ^# ]] && [[ ! "$line" =~ ^$ ]]; then
      eval "export $line"
    fi
  done < .env
fi

# 2. Command Router
case "$1" in
  validate)
    echo "🔍 [Protocol] Running deterministic schema validation..."
    # Points strictly to the .agent hidden directory.
    # Uses the engine image to ensure validation is unbribable.
    docker run --rm \
      -v $(pwd):/software_development_pipeline_template \
      -v $(pwd):/app/project_root \
      -e OPENAI_API_KEY=$OPENAI_API_KEY \
      -e PIPELINE_MODE=${PIPELINE_MODE:-forward} \
      -e PROJECT_ROOT=/app/project_root \
      software_development_pipeline_orchestrator:latest  \
      python router.py forward validate

    if [ $? -eq 0 ]; then
        echo "✅ [Protocol] Inputs validated. Safe to proceed."
    else
        echo "❌ [Protocol] FATAL: Schema validation failed. Correct .agent/inputs.json."
        exit 1
    fi
    ;;

  sync)
    echo "🔄 [Protocol] Synchronizing RTM state and tracing requirements..."
    if [ -f "./scripts/update_rtm_state.py" ]; then
      python3 ./scripts/update_rtm_state.py
    fi
    if [ -f "./scripts/generate_rtm_matrix.py" ]; then
      python3 ./scripts/generate_rtm_matrix.py
    fi
    ;;

  run)
    echo "🚀 [Protocol] Engaging Phase Gate Execution (Forward Pipeline)..."
    docker run --rm \
      -v $(pwd):/software_development_pipeline_template \
      -v $(pwd):/app/project_root \
      -e OPENAI_API_KEY=$OPENAI_API_KEY \
      -e AUTO_APPROVE=1 \
      -e PIPELINE_MODE=forward \
      -e PROJECT_ROOT=/app/project_root \
      -e STITCH_MCP_URL="$STITCH_MCP_URL" \
      -e STITCH_MCP_API_KEY="$STITCH_MCP_API_KEY" \
      software_development_pipeline_orchestrator:latest \
      python router.py forward "${@:2}"
    ;;

  mutate)
    echo "🔁 [Protocol] Engaging Mutation Propagation Pipeline..."
    echo "   This re-drafts all artifacts impacted by upstream changes."
    docker run --rm \
      -v $(pwd):/software_development_pipeline_template \
      -v $(pwd):/app/project_root \
      -e OPENAI_API_KEY=$OPENAI_API_KEY \
      -e ANTHROPIC_API_KEY="$ANTHROPIC_API_KEY" \
      -e DEEPSEEK_API_KEY="$DEEPSEEK_API_KEY" \
      -e LLM_PROVIDER="${LLM_PROVIDER:-openai}" \
      -e LLM_MODEL="${LLM_MODEL:-gpt-4o}" \
      -e LLM_TEMPERATURE="${LLM_TEMPERATURE:-0.0}" \
      -e AUTO_APPROVE="${AUTO_APPROVE:-0}" \
      -e PIPELINE_MODE=mutate \
      -e PROJECT_ROOT=/app/project_root \
      -e STITCH_MCP_URL="$STITCH_MCP_URL" \
      -e STITCH_MCP_API_KEY="$STITCH_MCP_API_KEY" \
      software_development_pipeline_orchestrator:latest \
      python router.py mutate "${@:2}"
    ;;

  reverse)
    echo "⚠️  The Reverse Engineering Pipeline is not yet implemented."
    echo "   The reverse engine (code → documentation recovery) is planned but not built."
    echo ""
    echo "   Workaround: Use the helper script to generate forward artifacts from"
    echo "   an existing codebase analysis:"
    echo "     python scripts/generate_forward_from_reverse.py"
    exit 1
    ;;

  *)
    echo "Usage: ./agent.sh {validate|sync|run|mutate}"
    echo ""
    echo "  validate             : Checks inputs.json against the mandatory schema."
    echo "  sync                 : Updates local RTM state for the active Agent."
    echo "  run                  : Executes the forward pipeline for code generation."
    echo "  mutate               : Detects and propagates changes to downstream artifacts."
    exit 1
    ;;
esac