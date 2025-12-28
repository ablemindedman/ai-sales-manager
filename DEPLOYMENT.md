# Deployment Guide for AI Sales Manager

## Prerequisites
- MongoDB Atlas account
- Vercel account
- Netlify account
- Meta Developer account (for WhatsApp API)

## Step 1: Set up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (free tier is fine)
3. Create a database user
4. Get the connection string from "Connect" > "Connect your application"
5. Replace `<username>`, `<password>`, and `<cluster>` in the connection string

## Step 2: Deploy Backend to Vercel

1. **Prepare the backend for deployment:**
   - The `backend/` folder is ready with `vercel.json` configuration
   - Environment variables are set in `backend/.env` (for local development)

2. **Deploy to Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your Git repository (or upload the backend folder)
   - Configure the project:
     - Root Directory: `backend`
     - Build Command: `npm run build` (if needed)
     - Output Directory: (leave default)

3. **Add Environment Variables in Vercel:**
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add the following variables:
     ```
     MONGODB_URI=your_mongodb_atlas_connection_string
     JWT_SECRET=your_secure_jwt_secret (generate a random string)
     GEMINI_API_KEY=your_gemini_api_key
     WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token (optional)
     WHATSAPP_VERIFY_TOKEN=your_verify_token (optional)
     NODE_ENV=production
     ```

4. **Deploy:**
   - Vercel will automatically deploy your backend
   - Note the deployment URL (e.g., `https://your-project.vercel.app`)

## Step 3: Update Frontend Environment

1. **Update the frontend `.env` file:**
   - Open `.env` in the root directory
   - Update `VITE_API_URL` to your Vercel backend URL:
     ```
     VITE_API_URL=https://your-project.vercel.app/api
     ```

## Step 4: Deploy Frontend to Netlify

1. **Build the frontend:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [Netlify Dashboard](https://app.netlify.com/)
   - Drag and drop the `dist/` folder to the deployment area
   - Or connect your Git repository and set build settings:
     - Build Command: `npm run build`
     - Publish Directory: `dist`

3. **Configure Environment Variables (if needed):**
   - In Netlify site settings, add environment variables if required for production

## Step 5: Test the Application

1. **Test backend endpoints:**
   - Visit `https://your-vercel-url/api` to see if the backend is running

2. **Test frontend:**
   - Visit your Netlify URL
   - Try registering a new account
   - Test the onboarding flow

## Step 6: WhatsApp Business API Setup (Optional)

1. **Create Meta Developer Account:**
   - Go to [Meta for Developers](https://developers.facebook.com/)
   - Create an app with WhatsApp use case

2. **Get Production Approval:**
   - Submit your business for review
   - Approval typically takes 1-4 weeks
   - Requirements include legitimate business, clear use case, opt-in compliance

3. **Configure WhatsApp:**
   - Add access token and verify token to Vercel environment variables
   - Set up webhooks pointing to your Vercel backend

## Troubleshooting

### Backend Issues:
- Check Vercel function logs for errors
- Verify MongoDB connection string
- Ensure all environment variables are set correctly

### Frontend Issues:
- Check browser console for API errors
- Verify `VITE_API_URL` is correct
- Ensure CORS is properly configured in backend

### Database Issues:
- Check MongoDB Atlas network access (allow all IPs for testing)
- Verify connection string format
- Check user permissions in MongoDB Atlas

## Security Notes

- Never commit `.env` files to version control
- Use strong, unique passwords for database users
- Regularly rotate API keys and tokens
- Enable 2FA on all accounts

## Support

If you encounter issues:
1. Check the logs in Vercel/Netlify dashboards
2. Verify all environment variables are set
3. Test API endpoints individually
4. Check MongoDB Atlas connection