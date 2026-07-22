#!/usr/bin/env bash

# Exercise 1: setup, init, add, commit, pull, push

git --version
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global core.editor "notepad++ -multiInst -nosession"
git config --global -e

mkdir GitDemo
cd GitDemo || exit 1

git init
ls -la

printf "Welcome to Git hands-on 1.\n" > welcome.txt
ls
cat welcome.txt

git status
git add welcome.txt
git commit -m "Add welcome.txt"
git status

git remote add origin https://gitlab.com/<your-username>/GitDemo.git
git pull origin master
git push -u origin master
