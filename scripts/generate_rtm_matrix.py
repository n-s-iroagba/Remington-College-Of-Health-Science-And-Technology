import os
import json
import re
import sys
from datetime import datetime

def resolve_path(env_var, docker_default, host_default):
    val = os.getenv(env_var)
    if val:
        return val
    # Check if we are running in docker container
    if os.path.exists("/.dockerenv") or os.path.exists("/app"):
        return docker_default
    return host_default

def scan_codebase_for_satisfies(project_root):
    """
    Scans the codebase for occurrences of '@satisfies ID' in source files.
    Returns a dict mapping ID -> list of dicts: {'file': relative_path, 'line': line_number, 'context': line_content}
    """
    satisfies_map = {}
    pattern = re.compile(r'@satisfies\s+([A-Za-z0-9\-\_]+)')
    
    # Exclude directories that do not contain codebase source files
    exclude_dirs = {'.git', 'node_modules', 'artifacts', 'changes', 'lexicon', 'scripts'}
    exclude_files = {'RTM_STATE.md', 'README.md', 'README_MODES.md', 'package.json', 'package-lock.json'}
    
    for root, dirs, files in os.walk(project_root):
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for file in files:
            if file in exclude_files:
                continue
            
            # Check source extensions
            ext = os.path.splitext(file)[1].lower()
            if ext not in ['.js', '.ts', '.jsx', '.tsx', '.py', '.sql', '.json', '.go', '.java', '.c', '.cpp', '.h', '.sh']:
                continue
                
            abs_path = os.path.join(root, file)
            rel_path = os.path.relpath(abs_path, project_root)
            
            try:
                with open(abs_path, 'r', encoding='utf-8', errors='ignore') as f:
                    for line_num, line in enumerate(f, 1):
                        matches = pattern.findall(line)
                        for match in matches:
                            req_id = match.strip()
                            if req_id not in satisfies_map:
                                satisfies_map[req_id] = []
                            satisfies_map[req_id].append({
                                'file': rel_path,
                                'line': line_num,
                                'context': line.strip()
                            })
            except Exception as e:
                print(f"⚠️ Error reading file {rel_path}: {e}")
                
    return satisfies_map

def main():
    # Setup path context
    template_dir = "."
    if not os.path.exists(os.path.join(template_dir, ".agent")):
        print("⚠️ Run this script from the software_development_pipeline_template directory.")
        sys.exit(1)
        
    project_root = resolve_path("PROJECT_ROOT", "/app/project_root", template_dir)
    if project_root == template_dir and os.path.exists(os.path.join(template_dir, "../rmcohst-application-web-app")):
        project_root = os.path.abspath(os.path.join(template_dir, "../rmcohst-application-web-app"))
    base_artifacts_dir = resolve_path("ARTIFACTS_DIR", "/software_development_pipeline_template/artifacts", os.path.join(template_dir, "artifacts"))
    
    # Determine active artifacts folder (forward by default)
    forward_dir = os.path.join(base_artifacts_dir, "forward")
    reverse_dir = os.path.join(base_artifacts_dir, "reverse")
    
    artifacts_dir = forward_dir
    # Fallback to reverse if it's the only one with contents
    if not os.path.exists(forward_dir) and os.path.exists(reverse_dir):
        artifacts_dir = reverse_dir
        
    print(f"🔍 Analyzing RTM using artifacts in: {artifacts_dir}")
    print(f"🔍 Scanning codebase in: {project_root}")
    
    # Ingest requirements
    all_requirements = {}
    
    # Walk the artifacts directory to find all *_artifact.json files
    if os.path.exists(artifacts_dir):
        for root, _, files in os.walk(artifacts_dir):
            for file in files:
                if file.endswith('_artifact.json'):
                    abs_path = os.path.join(root, file)
                    try:
                        with open(abs_path, 'r') as f:
                            data = json.load(f)
                            items = data.get('items', [])
                            for item in items:
                                req_id = item.get('id')
                                if req_id:
                                    all_requirements[req_id] = {
                                        'id': req_id,
                                        'parent_id': item.get('parent_id'),
                                        'children_ids': item.get('children_ids'),
                                        'title': item.get('title') or item.get('statement') or item.get('need_statement') or '',
                                        'file': os.path.relpath(abs_path, template_dir),
                                        'artifact': file
                                    }
                    except Exception as e:
                        print(f"⚠️ Error parsing {file}: {e}")
                        
    # Scan codebase for satisfies
    satisfies_map = scan_codebase_for_satisfies(project_root)
    
    # Build traceability linkages
    # Group requirements by type prefix
    strs_reqs = {}
    syrs_reqs = {}
    srs_reqs = {}
    sdd_reqs = {}
    other_reqs = {}
    
    for req_id, req in all_requirements.items():
        pref = req_id.split('-')[0].upper()
        if 'STRS' in pref or pref == '10':
            strs_reqs[req_id] = req
        elif 'SYRS' in pref or pref == '11':
            syrs_reqs[req_id] = req
        elif 'SRS' in pref or pref == '12':
            srs_reqs[req_id] = req
        elif 'SDD' in pref or pref in ('30', '31', '32', '33', '34', '35', '36', '37', '38'):
            sdd_reqs[req_id] = req
        else:
            other_reqs[req_id] = req
            
    # Build traces: StRS -> SyRS -> SRS -> SDD -> Code
    matrix = []
    broken_links = []
    orphaned_requirements = []
    
    for strs_id, strs in sorted(strs_reqs.items()):
        # Find SyRS children
        syrs_children = []
        for sy in syrs_reqs.values():
            parents = sy.get('parent_id')
            sy_id = sy['id']
            if isinstance(parents, list) and strs_id in parents:
                syrs_children.append(sy)
            elif parents == strs_id:
                syrs_children.append(sy)
            elif sy_id in (strs.get('children_ids') or []):
                syrs_children.append(sy)
                
        if not syrs_children:
            matrix.append({
                'strs': strs_id,
                'syrs': '-',
                'srs': '-',
                'sdd': '-',
                'code': '-',
                'status': '⚠️ Orphan (No SyRS)'
            })
            orphaned_requirements.append(strs_id)
            continue
            
        for syrs in syrs_children:
            syrs_id = syrs['id']
            # Find SRS children
            srs_children = []
            for srs in srs_reqs.values():
                parents = srs.get('parent_id')
                srs_id = srs['id']
                if isinstance(parents, list) and syrs_id in parents:
                    srs_children.append(srs)
                elif parents == syrs_id:
                    srs_children.append(srs)
                elif srs_id in (syrs.get('children_ids') or []):
                    srs_children.append(srs)
            
            if not srs_children:
                matrix.append({
                    'strs': strs_id,
                    'syrs': syrs_id,
                    'srs': '-',
                    'sdd': '-',
                    'code': '-',
                    'status': '⚠️ Gap (No SRS)'
                })
                orphaned_requirements.append(syrs_id)
                continue
                
            for srs in srs_children:
                srs_id = srs['id']
                # Find SDD children
                sdd_children = []
                for sdd in sdd_reqs.values():
                    parents = sdd.get('parent_id')
                    sdd_id = sdd['id']
                    
                    # Forward child-to-parent linkage
                    if isinstance(parents, list) and srs_id in parents:
                        sdd_children.append(sdd)
                    elif parents == srs_id:
                        sdd_children.append(sdd)
                    # Reverse parent-to-child linkage (via children_ids in srs)
                    elif sdd_id in (srs.get('children_ids') or []):
                        sdd_children.append(sdd)
                    # Reverse child-to-parent linkage (where SRS parent_id points to SDD ID)
                    elif sdd_id in (srs.get('parent_id') or []):
                        sdd_children.append(sdd)
                    elif srs.get('parent_id') == sdd_id:
                        sdd_children.append(sdd)
                
                # Code check directly on SRS (if direct tracing allowed)
                srs_code = satisfies_map.get(srs_id, [])
                
                if not sdd_children:
                    code_str = ", ".join([f"`{c['file']}:{c['line']}`" for c in srs_code]) if srs_code else '-'
                    status = '✅ Fully Traceable' if srs_code else '⚠️ Gap (No SDD / Code)'
                    matrix.append({
                        'strs': strs_id,
                        'syrs': syrs_id,
                        'srs': srs_id,
                        'sdd': '-',
                        'code': code_str,
                        'status': status
                    })
                    if not srs_code:
                        orphaned_requirements.append(srs_id)
                    continue
                    
                for sdd in sdd_children:
                    sdd_id = sdd['id']
                    # Find code tracing (checks both SDD and parent SRS for code annotation)
                    sdd_code = satisfies_map.get(sdd_id, [])
                    combined_code = sdd_code + srs_code
                    code_str = ", ".join([f"`{c['file']}:{c['line']}`" for c in combined_code]) if combined_code else '-'
                    status = '✅ Fully Traceable' if combined_code else '❌ Undocumented Implementation (No Code)'
                    
                    matrix.append({
                        'strs': strs_id,
                        'syrs': syrs_id,
                        'srs': srs_id,
                        'sdd': sdd_id,
                        'code': code_str,
                        'status': status
                    })
                    if not combined_code:
                        orphaned_requirements.append(sdd_id)

    # Check for references targeting missing parent IDs
    for req_id, req in all_requirements.items():
        p_id = req.get('parent_id')
        if p_id:
            parents_to_check = p_id if isinstance(p_id, list) else [p_id]
            for p in parents_to_check:
                if p and p not in all_requirements:
                    broken_links.append((req_id, p))

    # Generate Markdown output
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    md = f"""# Requirements Traceability Matrix (RTM) Report
Last Synced: `{timestamp}`

This matrix tracks Stakeholder Requirements (StRS) through System Requirements (SyRS), Software Requirements (SRS), Software Design Decisions (SDD), down to implementation files verifying `@satisfies <ID>` comments.

## 📊 Compliance Traceability Matrix

| Stakeholder Need (StRS) | System Requirement (SyRS) | Software Req (SRS) | Design Decision (SDD) | Implementation Source File | Trace Status |
|:---|:---|:---|:---|:---|:---|
"""
    for row in matrix:
        md += f"| {row['strs']} | {row['syrs']} | {row['srs']} | {row['sdd']} | {row['code']} | {row['status']} |\n"
        
    md += "\n## 🚨 Compliance Analysis & Gaps\n\n"
    
    if broken_links:
        md += "### ❌ Broken Linkage References\n"
        md += "The following requirements reference parent IDs that do not exist in upstream artifacts:\n\n"
        for req, parent in broken_links:
            md += f"- ID `{req}` references missing parent ID `{parent}`\n"
        md += "\n"
    else:
        md += "### ✅ Broken Linkage References: None\n\n"
        
    if orphaned_requirements:
        md += "### ⚠️ Requirements Gaps (No Downstream Implementation)\n"
        md += "The following requirement or design IDs are declared but not completed or mapped to code implementation:\n\n"
        for req in sorted(list(set(orphaned_requirements))):
            req_info = all_requirements.get(req, {})
            title = req_info.get('title', 'Unknown')
            md += f"- `{req}`: *{title}*\n"
        md += "\n"
    else:
        md += "### ✅ Requirements Gaps: None (100% Traceability)\n\n"

    # Write out RTM state
    rtm_path = os.path.join(template_dir, "RTM_STATE.md")
    with open(rtm_path, "w") as f:
        f.write(md)
        
    print(f"✅ RTM matrix state report saved successfully to {rtm_path}")

if __name__ == '__main__':
    main()
