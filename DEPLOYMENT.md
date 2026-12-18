# Deployment Guide: Vercel + Render

The frontend is a static Vite site hosted on Vercel. The Express API and its MongoDB connection run as a web service on Render. MongoDB Atlas remains the database.

## Before deploying

- Push the project to a GitHub repository.
- Have your MongoDB Atlas connection string and Groq API key ready.
- Do not commit `.env` files or put secrets in Vercel's frontend environment variables. Configure secrets in the Render dashboard.

## 1. Deploy the backend to Render

1. In Render, choose **New → Blueprint** and connect the repository. Render reads the included `render.yaml`. Alternatively, create a **Web Service** with the repository root directory set to `backend`, build command `npm ci`, and start command `npm start`.
2. In the Render service's **Environment** settings, add:
   - `MONGODB_URI`: the Atlas connection string, with the database name included.
   - `GROQ_API_KEY`: your Groq API key.
   `NODE_ENV` is set to `production` by the Blueprint. Render supplies `PORT` automatically; do not hard-code it.
3. In Atlas **Network Access**, permit connections from Render. If your Render plan/service has no fixed outbound IPs, Atlas may require `0.0.0.0/0`; use a strong database password and restrict database-user permissions.
4. Wait for the service to become healthy. Its root URL should return a JSON message such as `https://your-service.onrender.com/`.

## 2. Deploy the frontend to Vercel

1. In Vercel, import the same GitHub repository and leave the project root directory at the repository root. The included `vercel.json` builds and serves `frontend/dist`.
2. In the Vercel project's **Settings → Environment Variables**, set:
   - `VITE_API_URL` = `https://your-service.onrender.com/api`
   Use the actual Render service URL, without a trailing slash.
3. Apply the variable to the Production environment (and Preview if needed), then deploy or redeploy. Vite embeds `VITE_*` variables during the build, so changing the value requires a new deployment.

## 3. Verify

- Open the Vercel deployment and confirm the app loads.
- Open `https://your-service.onrender.com/` and confirm the API responds.
- Generate a quiz and check that it is saved and listed, confirming both the Groq API and Atlas connection work.
- Check the Render service logs and browser console if requests fail.

## Local development

Create `backend/.env` for local use:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/quiz-generator
GROQ_API_KEY=your_groq_api_key
NODE_ENV=development
```

To use Atlas locally instead, set `MONGODB_URI` to your Atlas connection string in this untracked file. For a local frontend, `VITE_API_URL` is optional and defaults to `http://localhost:5001/api`.

## Troubleshooting

### The frontend cannot reach the API

- Confirm `VITE_API_URL` is the Render URL followed by `/api`, with no trailing slash.
- Redeploy Vercel after changing `VITE_API_URL`.
- Check the browser console and Render logs for CORS or server errors.

### The backend does not start or connect to Atlas

- Confirm `MONGODB_URI` and `GROQ_API_KEY` are set in Render's environment settings, not just in a local `.env`.
- Verify the Atlas database username/password and Network Access settings.
- Check Render logs for the startup error. The service listens on the `PORT` provided by Render.

## Updating the deployment

Push changes to the connected GitHub branch. Vercel and Render can automatically build and deploy their respective projects.
