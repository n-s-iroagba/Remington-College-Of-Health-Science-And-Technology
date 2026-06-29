import os
import json

def main():
    # Detect template directory (run from local workspace)
    template_dir = "."
    if not os.path.exists(os.path.join(template_dir, ".agent")):
        print("⚠️ Run this script from the software_development_pipeline_template directory.")
        return
    
    checkpoint_file = os.path.join(template_dir, "artifacts", ".pipeline_state.json")
    if not os.path.exists(checkpoint_file):
        checkpoint_file = os.path.join(template_dir, "reverse_artifacts", ".pipeline_state.json")
        
    if not os.path.exists(checkpoint_file):
        print("⚠️ No active pipeline state checkpoint found.")
        with open(os.path.join(template_dir, "RTM_STATE.md"), "w") as f:
            f.write("# RTM Pipeline State\n\n**Current Status:** Idle / Not Started.\n")
        return

    try:
        with open(checkpoint_file, "r") as f:
            state = json.load(f)
            
        phase = state.get("phase", 0)
        doc_id = state.get("current_document_id", "N/A")
        run_mode = state.get("run_mode", "full_run")
        stale = state.get("stale_documents", [])
        
        md_content = f"""# RTM Pipeline State

- **Current Phase:** {phase}
- **Current Document ID:** {doc_id}
- **Run Mode:** {run_mode}
- **Stale Documents:** {stale}
- **Last Sync Timestamp:** {state.get('_checkpoint_timestamp', 'N/A')}

*This file is updated dynamically to sync status with the local workspace.*
"""
        with open(os.path.join(template_dir, "RTM_STATE.md"), "w") as f:
            f.write(md_content)
        print("✅ Pipeline state successfully synchronized to RTM_STATE.md")
    except Exception as e:
        print(f"❌ Failed to synchronize pipeline state: {e}")

if __name__ == "__main__":
    main()
