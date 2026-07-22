#!/usr/bin/env bash

# Exercise 4: conflict resolution

git status
git checkout -b GitWork

cat > hello.xml <<'EOF'
<hello>
  <message>Hello from GitWork branch</message>
</hello>
EOF

git add hello.xml
git commit -m "Add hello.xml in GitWork branch"

git checkout master

cat > hello.xml <<'EOF'
<hello>
  <message>Hello from master branch</message>
</hello>
EOF

git add hello.xml
git commit -m "Add hello.xml in master branch"

git log --oneline --graph --decorate --all
git diff master GitWork

# If P4Merge is configured locally:
# git difftool master GitWork

git merge GitWork

# Resolve the conflict manually to the final merged content shown in hello.xml,
# then continue with:
git add hello.xml
git commit -m "Resolve merge conflict in hello.xml"

cat > .gitignore <<'EOF'
*.orig
*.bak
EOF

git add .gitignore
git commit -m "Ignore backup files after merge resolution"
git branch
git branch -d GitWork
git log --oneline --graph --decorate
