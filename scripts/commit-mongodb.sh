#!/bin/bash

# MongoDB Integration Commit Script
cd /vercel/share/v0-project

# Configure git with default identity if needed
git config user.email "v0[bot]@users.noreply.github.com" || true
git config user.name "v0[bot]" || true

# Add all changes
git add .

# Commit changes
git commit -m "feat: Add MongoDB integration for data persistence

- Add MongoDB connection utility with connection pooling
- Create database models for users, drivers, bookings, packages, and payments
- Implement complete CRUD API routes for all entities
- Add API helper functions for frontend data fetching
- Include comprehensive MongoDB setup documentation and quick start guide
- Add environment variable configuration example

Co-authored-by: v0[bot] <v0[bot]@users.noreply.github.com>"

# Push to remote
git push origin HEAD

echo "✓ Changes committed and pushed successfully!"
