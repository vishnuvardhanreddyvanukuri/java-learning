# Node.js Portfolio (Ready-to-push)

This repo contains a small portfolio site (Node/Express) and three Node.js projects:
1. **project1-express-api** — Simple REST API with Express.
2. **project2-socketio-chat** — Real-time chat using Socket.IO.
3. **project3-serverless-example** — Small serverless-style function (Express compatible).

Each project includes instructions to run locally and deploy. Deploy targets recommended: **Render** (full Node support) or **Vercel** (prefer Next.js but can host serverless functions) or **Railway**.

## Quick start (locally)

You can run each project individually:

```bash
# example: run portfolio site
cd portfolio
npm install
npm run start
# open http://localhost:3000
```

Repeat for each project folder.

## How to publish a live URL (recommended quick path)

1. Create a new GitHub repository and push this folder as the repo root.
2. For each project you want live, connect that project folder to Render (or Railway) and create a new Web Service:
   - Build command: `npm install`
   - Start command: `npm run start`
   - Port: default is 10000 for some examples; Render sets PORT environment variable automatically.
3. Alternatively, deploy the `portfolio` folder to Vercel (or Render). Vercel can host Node serverless endpoints; Render hosts full Node servers.

Detailed per-project deploy notes are included in each project's README.
