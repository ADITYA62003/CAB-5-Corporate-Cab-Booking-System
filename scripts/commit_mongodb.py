import subprocess
import os
import sys

# Set working directory to project root
project_root = "/vercel/share/v0-project"
os.chdir(project_root)

print("[v0] Working directory:", os.getcwd())
print("[v0] Checking for .git directory...")

if not os.path.exists(".git"):
    print("[v0] Error: .git directory not found")
    sys.exit(1)

try:
    # Stage all changes
    print("[v0] Staging changes...")
    subprocess.run(["git", "add", "."], check=True, capture_output=True, text=True)
    print("[v0] Changes staged successfully")
    
    # Get current branch
    branch_result = subprocess.run(["git", "rev-parse", "--abbrev-ref", "HEAD"], 
                                   capture_output=True, text=True, check=True)
    current_branch = branch_result.stdout.strip()
    print(f"[v0] Current branch: {current_branch}")
    
    # Commit changes
    print("[v0] Committing changes...")
    commit_message = "feat: Add MongoDB integration with CRUD API routes and database models"
    subprocess.run(["git", "commit", "-m", commit_message], 
                   check=True, capture_output=True, text=True)
    print("[v0] Changes committed successfully")
    
    # Push to remote
    print("[v0] Pushing to remote...")
    subprocess.run(["git", "push", "origin", current_branch], 
                   check=True, capture_output=True, text=True)
    print("[v0] Changes pushed to remote successfully!")
    
    print("\n✅ MongoDB integration successfully committed and pushed to your repository")
    print(f"📚 Branch: {current_branch}")
    print("📖 Check MONGODB_SETUP.md and MONGODB_QUICK_START.md for implementation details")
    
except subprocess.CalledProcessError as e:
    print(f"[v0] Git error: {e}")
    print(f"[v0] stdout: {e.stdout}")
    print(f"[v0] stderr: {e.stderr}")
    sys.exit(1)
except Exception as e:
    print(f"[v0] Error: {e}")
    sys.exit(1)
