#!/bin/bash

# GitHub Push Script for Portfolio
# Replace YOUR_TOKEN with your GitHub Personal Access Token

echo "🚀 Pushing portfolio to GitHub..."
echo "Repository: https://github.com/tanjiroakainu/Portfolio123-"
echo ""

# Uncomment and add your token here, or use the command below
# GITHUB_TOKEN="YOUR_TOKEN_HERE"

# Option 1: If you set GITHUB_TOKEN above, uncomment this:
# git push https://${GITHUB_TOKEN}@github.com/tanjiroakainu/Portfolio123-.git main

# Option 2: Run this command manually with your token:
# git push https://YOUR_TOKEN@github.com/tanjiroakainu/Portfolio123-.git main

# Option 3: Use interactive push (will prompt for credentials):
git push -u origin main

echo ""
echo "✅ Push complete! Check your repository at:"
echo "https://github.com/tanjiroakainu/Portfolio123-"

