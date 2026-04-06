import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

try {
  console.log('[v0] Starting git commit and push process...');
  
  // Change to project directory
  process.chdir(projectRoot);
  
  // Stage all changes
  console.log('[v0] Staging changes...');
  execSync('git add .', { stdio: 'inherit' });
  
  // Check if there are changes to commit
  const status = execSync('git status --porcelain', { encoding: 'utf-8' });
  
  if (status.trim() === '') {
    console.log('[v0] No changes to commit');
    process.exit(0);
  }
  
  // Commit changes
  console.log('[v0] Committing changes...');
  execSync('git commit -m "feat: Connect MongoDB integration with complete CRUD API routes\n\n- Added MongoDB connection utility with connection pooling\n- Created database models for Users, Drivers, Bookings, Packages, and Payments\n- Implemented complete CRUD API routes for all entities\n- Added helper functions for data fetching and manipulation\n- Created comprehensive setup and quick start documentation\n- Added environment variable configuration template"', { stdio: 'inherit' });
  
  // Push changes
  console.log('[v0] Pushing changes to connect-to-mongodb branch...');
  execSync('git push origin connect-to-mongodb', { stdio: 'inherit' });
  
  console.log('[v0] Successfully committed and pushed MongoDB integration changes!');
  process.exit(0);
} catch (error) {
  console.error('[v0] Error during git operations:', error.message);
  process.exit(1);
}
