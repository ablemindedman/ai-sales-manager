
import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';
import { AppState, BusinessData } from './types';
import { apiService } from './services/apiService';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>(AppState.LANDING);
  const [businessData, setBusinessData] = useState<BusinessData | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Check authentication on app load
  useEffect(() => {
    const initAuth = async () => {
      const token = apiService.getToken();
      if (token) {
        try {
          // Verify token and get user data
          // For now, we'll assume token is valid and get from localStorage
          const savedUser = localStorage.getItem('user');
          if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUser(userData);
            setBusinessData(userData);
            setView(AppState.DASHBOARD);
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          apiService.logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const handleStartOnboarding = () => setView(AppState.ONBOARDING);

  const handleFinishOnboarding = async (data: BusinessData) => {
    try {
      // Register/Login user
      const result = await apiService.register({
        email: `${data.businessName?.toLowerCase().replace(/\s+/g, '')}@temp.com`, // Temp email
        password: 'temp123', // Temp password
        ...data
      });

      setUser(result.user);

      // Generate assets using backend API
      try {
        const assets = await apiService.generateAssets(data);
        const updatedUser = { ...result.user, generatedAssets: assets };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setBusinessData({ ...data, generatedAssets: assets });
      } catch (assetError) {
        console.error('Asset generation failed:', assetError);
        // Continue without assets for now
        localStorage.setItem('user', JSON.stringify(result.user));
        setBusinessData(data);
      }

      setView(AppState.DASHBOARD);
    } catch (error) {
      console.error('Onboarding failed:', error);
      // Fallback to local storage for demo
      setBusinessData(data);
      localStorage.setItem('ai_sales_manager_data', JSON.stringify(data));
      setView(AppState.DASHBOARD);
    }
  };

  const handleLogout = () => {
    apiService.logout();
    setUser(null);
    setBusinessData(null);
    setView(AppState.LANDING);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 overflow-x-hidden">
      {view === AppState.LANDING && (
        <LandingPage onStart={handleStartOnboarding} />
      )}
      {view === AppState.ONBOARDING && (
        <OnboardingFlow onComplete={handleFinishOnboarding} />
      )}
      {view === AppState.DASHBOARD && businessData && (
        <Dashboard businessData={businessData} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
