# GitHub Authentication Setup

You need to authenticate with GitHub to push your code. Follow these steps:

## 🔐 Create Personal Access Token

### Step 1: Go to GitHub Settings
1. Visit: https://github.com/settings/tokens
2. Click "Generate new token"
3. Click "Generate new token (classic)"

### Step 2: Configure Token
- **Token name**: `hrflow-deployment`
- **Expiration**: 90 days (or longer)
- **Scopes**: Select these:
  - ✅ `repo` (Full control of private repositories)
  - ✅ `workflow` (Update GitHub Action workflows)
  - ✅ `write:packages` (Upload packages)

### Step 3: Generate & Copy
1. Click "Generate token"
2. **Copy the token** (you won't see it again!)
3. Save it somewhere safe

---

## 🚀 Push Code to GitHub

### Option A: Using Personal Access Token (Recommended)

```bash
cd /Users/AL07041/CascadeProjects/hr-saas

# Remove old remote if exists
git remote remove origin

# Add new remote with authentication
git remote add origin https://YOUR-USERNAME:YOUR-TOKEN@github.com/vamsi95m/hrflow.git

# Push to GitHub
git push -u origin main
```

**Replace:**
- `YOUR-USERNAME` with your GitHub username (vamsi95m)
- `YOUR-TOKEN` with the token you just created

### Option B: Using SSH (More Secure)

If you have SSH key setup:

```bash
cd /Users/AL07041/CascadeProjects/hr-saas

# Remove old remote
git remote remove origin

# Add SSH remote
git remote add origin git@github.com:vamsi95m/hrflow.git

# Push to GitHub
git push -u origin main
```

---

## ✅ Verify Push

After pushing, verify on GitHub:

1. Visit: https://github.com/vamsi95m/hrflow
2. You should see all your files
3. Check the commit history

---

## 🔄 Future Pushes

After the first push, you can simply use:

```bash
git add .
git commit -m "Your message"
git push origin main
```

---

## 💡 Tips

- **Never share your token** - It's like a password
- **Rotate tokens regularly** - Delete old ones
- **Use SSH for better security** - Setup SSH keys
- **Store token in password manager** - Don't hardcode it

---

## 🆘 Troubleshooting

### "Permission denied" error
- Check token is correct
- Verify token has `repo` scope
- Token might have expired

### "fatal: unable to access"
- Check internet connection
- Verify GitHub URL is correct
- Try SSH instead of HTTPS

### "fatal: remote origin already exists"
```bash
git remote remove origin
# Then add again
```

---

## 🎉 You're Ready!

Once authenticated, your HRFlow will be on GitHub and ready to:
- Share with team members
- Deploy to production
- Collaborate with others
- Track changes and history

**Let's push! 🚀**
