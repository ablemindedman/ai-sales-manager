# AI Sales Manager

An AI-powered sales management platform designed for African businesses. This application helps micro-businesses create professional sales assets, manage leads, and automate customer communication via WhatsApp.

## Features

- **AI-Powered Content Generation**: Generate WhatsApp scripts, website copy, social media ads, and video scripts using Google Gemini AI
- **Lead Management**: Capture and manage customer leads with a user-friendly dashboard
- **WhatsApp Integration**: Automated customer communication (requires Meta approval)
- **Business Onboarding**: Step-by-step setup for new businesses
- **Responsive Design**: Mobile-first design built with React and Tailwind CSS

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Recharts for data visualization

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT authentication
- Google Gemini AI integration
- WhatsApp Business API

### Deployment
- Frontend: Netlify
- Backend: Vercel
- Database: MongoDB Atlas

## Local Development

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- Google Gemini API key
- Meta Developer account (for WhatsApp API)

### Setup

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd ai-sales-manager
   npm install
   cd backend
   npm install
   cd ..
   ```

2. **Environment Variables:**

   **Frontend (.env.local):**
   ```
   GEMINI_API_KEY=your_gemini_api_key
   ```

   **Backend (.env):**
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token
   WHATSAPP_VERIFY_TOKEN=your_verify_token
   ```

3. **Start the backend:**
   ```bash
   cd backend
   npm run dev
   ```

4. **Start the frontend (in a new terminal):**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

## Deployment

### Backend (Vercel)
1. Push the `backend/` folder to a Git repository
2. Connect to Vercel and deploy
3. Add environment variables in Vercel dashboard
4. Update frontend `.env` with the Vercel backend URL

### Frontend (Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to Netlify
3. Ensure environment variables are set for production

### Database (MongoDB Atlas)
1. Create a cluster in MongoDB Atlas
2. Get the connection string
3. Add it to your backend environment variables

## WhatsApp Business API

To enable WhatsApp automation:
1. Create a Meta Developer account
2. Set up WhatsApp Business API
3. Submit for production approval (1-4 weeks)
4. Configure webhooks and access tokens

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
