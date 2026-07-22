#!/usr/bin/env bash

# Exercise 3: branching and merging

git branch GitNewBranch
git branch -a
git checkout GitNewBranch

printf "Feature branch content for Git branching exercise.\n" > feature-notes.txt
git add feature-notes.txt
git commit -m "Add feature notes in GitNewBranch"
git status

git checkout master
git diff master GitNewBranch

# If P4Merge is configured locally:
# git difftool master GitNewBranch

git merge GitNewBranch
git log --oneline --graph --decorate
git branch -d GitNewBranch
git status
