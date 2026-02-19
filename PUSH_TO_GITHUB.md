# Push This Project to GitHub

**Repository URL:** https://github.com/chinmaya2630/Netflixchin.git

## Prerequisites

1. **Install Git** (if not installed): https://git-scm.com/download/win  
2. **GitHub account** signed in (chinmaya2630).

---

## Steps to Push

Open **PowerShell** or **Command Prompt** in this project folder and run:

### 1. Initialize Git (first time only)
```bash
git init
```

### 2. Add the remote repository
```bash
git remote add origin https://github.com/chinmaya2630/Netflixchin.git
```
*(If you already have a remote named `origin`, use: `git remote set-url origin https://github.com/chinmaya2630/Netflixchin.git`)*

### 3. Stage all files
```bash
git add .
```

### 4. Commit
```bash
git commit -m "Initial commit: Netflix-style movie app with React, Vite, Tailwind, Auth Context"
```

### 5. Set main branch and push
```bash
git branch -M main
git push -u origin main
```

---

## If GitHub asks for authentication

- **Username:** your GitHub username (chinmaya2630)  
- **Password:** use a **Personal Access Token** (not your account password).  
  Create one: GitHub → Settings → Developer settings → Personal access tokens → Generate new token (with `repo` scope).

---

## One-line copy-paste (run step by step)

```bash
git init
git remote add origin https://github.com/chinmaya2630/Netflixchin.git
git add .
git commit -m "Initial commit: Netflix-style movie app"
git branch -M main
git push -u origin main
```
