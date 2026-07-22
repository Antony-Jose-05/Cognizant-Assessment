#!/usr/bin/env bash

# Exercise 2: ignore log files and log folders

touch server.log
mkdir -p log
printf "temporary output\n" > log/app.log

cat > .gitignore <<'EOF'
*.log
log/
logs/
EOF

git status
git add .gitignore
git commit -m "Ignore log files and log folders"
git status
