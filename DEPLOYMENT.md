# GitHub + Vercel deployment guide

## 1. Test the project first
```bash
npm install
npm run dev
```
Check the pages in the README. Stop the server with Ctrl+C.

## 2. Create a GitHub repository
1. Sign in to GitHub.
2. Click **New repository**.
3. Name it `golds-gym-engagement-platform`.
4. Choose Private if this is company/client work and you do not have permission to publish it publicly.
5. Create the repository. Do not add a README if you already have this project README.

## 3. Upload your code from the project folder
Open a terminal in the `golds-gym-engagement-platform` folder and run:
```bash
git init
git add .
git commit -m "Build Gold’s Gym gym frontend demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/golds-gym-engagement-platform.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username and use the repository URL GitHub gives you. If Git asks you to sign in, complete GitHub's browser authentication.

For later changes:
```bash
git add .
git commit -m "Describe your changes"
git push
```

## 4. Put the website online with Vercel
GitHub stores your code; it does not automatically host this Next.js app as a normal live website. Use Vercel:
1. Sign in to Vercel.
2. Choose **Add New → Project**.
3. Connect your GitHub account if asked.
4. Import `golds-gym-engagement-platform`.
5. Framework should be detected as Next.js.
6. Keep the default build settings and click **Deploy**.
7. Vercel will give you a live URL.

Every time you push changes to the connected GitHub repository, Vercel can build and deploy the update automatically.

## 5. Before sharing
- Keep the repository private unless the company approves public access.
- Use only fictional member and health data.
- Do not add API keys, passwords or client credentials to GitHub.
- This is a frontend demo; demo role selection is not secure authentication.
