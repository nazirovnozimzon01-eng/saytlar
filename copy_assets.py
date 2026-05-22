import shutil
import os

brain_dir = r"C:\Users\User\.gemini\antigravity\brain\738c833a-8608-4881-95b6-ded9de2bcc19"
assets_dir = r"c:\Users\User\Desktop\CV sayt\assets"

mapping = {
    "project_route_opt_1779389712609.png": "project_route_opt.png",
    "project_demand_1779389728307.png": "project_demand.png",
    "project_dashboard_1779389744550.png": "project_dashboard.png",
    "project_nlp_1779389764280.png": "project_nlp.png"
}

for src_name, dst_name in mapping.items():
    src_path = os.path.join(brain_dir, src_name)
    dst_path = os.path.join(assets_dir, dst_name)
    if os.path.exists(src_path):
        shutil.copy(src_path, dst_path)
        print(f"Copied {src_name} -> {dst_name}")
    else:
        print(f"Source {src_name} not found!")
