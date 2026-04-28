#!/bin/bash

# URL Guard Pro - Git Push Helper

echo "This script helps you push to GitHub"
echo "Repository: https://github.com/ogress-dev/school.git"
echo ""

# Check if origin exists
git remote -v

echo ""
echo "To push to GitHub, choose one of the following methods:"
echo ""
echo "Method 1: Using HTTPS (will prompt for credentials or token)"
echo "------------------------------------------------"
echo "git push -u origin main"
echo ""
echo "Method 2: Using SSH (if you have SSH keys set up)"
echo "------------------------------------------------"
echo "git remote set-url origin git@github.com:ogress-dev/school.git"
echo "git push -u origin main"
echo ""
echo "Method 3: with personal access token"
echo "------------------------------------------------"
echo "git remote set-url origin https://<TOKEN>@github.com/ogress-dev/school.git"
echo "git push -u origin main"
echo ""
echo "Backend is hosted on Render:"
echo "https://schoolprojo-testproduction-1.onrender.com"
echo "API Docs: https://schoolprojo-testproduction-1.onrender.com/docs"
echo ""
echo "Note: Make sure the repository exists on GitHub before pushing!"
echo "Create it at: https://github.com/new or: gh repo create ogress-dev/school --public"
