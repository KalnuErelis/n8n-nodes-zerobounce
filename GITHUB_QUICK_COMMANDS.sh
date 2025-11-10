#!/bin/bash

# ╔═══════════════════════════════════════════════════════════════════════╗
# ║                    GitHub Repository Push Commands                   ║
# ║                   n8n-nodes-zerobounce v0.2.0                        ║
# ╚═══════════════════════════════════════════════════════════════════════╝
#
# PREREQUISITES:
# 1. Create repository at: https://github.com/new
#    - Name: n8n-nodes-zerobounce
#    - Visibility: Public
#    - Don't initialize with README, .gitignore, or license
#
# THEN RUN THE COMMANDS BELOW:

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║          GitHub Repository Setup for n8n-nodes-zerobounce           ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
echo ""

# Change to project directory
cd /Users/jauniuskadunas/n8n-community-nodes/n8n-zerobounce

echo "📍 Current directory: $(pwd)"
echo ""

# Step 1: Add remote
echo "✅ Step 1: Adding GitHub as remote..."
git remote add origin https://github.com/KalnuErelis/n8n-nodes-zerobounce.git
echo "   Remote added!"
echo ""

# Step 2: Ensure main branch
echo "✅ Step 2: Ensuring 'main' branch..."
git branch -M main
echo "   Branch set to 'main'!"
echo ""

# Step 3: Push to GitHub
echo "✅ Step 3: Pushing code to GitHub..."
git push -u origin main
echo "   Code pushed!"
echo ""

# Verify
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                         VERIFICATION                                 ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
echo ""
echo "✅ Remote configured:"
git remote -v
echo ""
echo "✅ Current branch:"
git branch
echo ""
echo "✅ Recent commits:"
git log --oneline -5
echo ""

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                      SUCCESS! 🎉                                      ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
echo ""
echo "Your repository is now on GitHub!"
echo ""
echo "🔗 GitHub URL: https://github.com/KalnuErelis/n8n-nodes-zerobounce"
echo "📦 npm URL:    https://www.npmjs.com/package/n8n-nodes-zerobounce"
echo ""
echo "Share your package with the community! 🚀"

