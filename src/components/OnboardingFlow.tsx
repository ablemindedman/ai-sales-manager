
import React, { useState } from 'react';
import { BusinessData } from '../types';
import { apiService } from '../services/apiService';

interface OnboardingFlowProps {
  onComplete: (data: BusinessData) => void;
}

const steps = [
  "Welcome",
  "Identity",
  "Description",
  "Goal",
  "Generation"
];

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BusinessData>({
    businessName: '',
    businessType: '',
    businessDescription: '',
    primaryGoal: '',
    location: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => Math.max(0, prev - 1));

  const handleFinish = async () => {
    setLoading(true);
    setStep(4); // Go to generation screen
    try {
      const assets = await apiService.generateAssets(formData);
      onComplete({ ...formData, generatedAssets: assets });
    } catch (error) {
      console.error("Failed to generate assets", error);
      // Fallback or retry logic could go here
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[500px] flex flex-col">
        
        {/* Progress Bar */}
        <div className="h-2 bg-gray-100 flex">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 h-full transition-all duration-500 ${i <= step ? 'bg-blue-600' : 'bg-transparent'}`} 
            />
          ))}
        </div>

        <div className="p-8 flex-1 flex flex-col justify-center">
          {step === 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 mx-auto">
                <i className="fas fa-handshake text-4xl"></i>
              </div>
              <h2 className="text-3xl font-bold text-center mb-4">Welcome to the future.</h2>
              <p className="text-gray-600 text-center text-lg mb-10 leading-relaxed">
                Let's set up your AI sales staff. It only takes 2 minutes to hire your 24/7 digital employee.
              </p>
              <button 
                onClick={nextStep}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
              >
                Hire My Assistant
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold mb-6">Who are we working for?</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Business Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Kola's Custom Chairs"
                    className="w-full border-2 border-gray-100 focus:border-blue-600 rounded-xl px-4 py-3 outline-none transition-all"
                    value={formData.businessName}
                    onChange={e => setFormData({...formData, businessName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Business Type</label>
                  <select 
                    className="w-full border-2 border-gray-100 focus:border-blue-600 rounded-xl px-4 py-3 outline-none transition-all"
                    value={formData.businessType}
                    onChange={e => setFormData({...formData, businessType: e.target.value})}
                  >
                    <option value="">Select industry</option>
                    <option value="Artisan / Handyman">Artisan / Handyman</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Fashion & Retail">Fashion & Retail</option>
                    <option value="Beauty & Wellness">Beauty & Wellness</option>
                    <option value="Creative Agency">Creative Agency</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50">Back</button>
                  <button 
                    disabled={!formData.businessName || !formData.businessType}
                    onClick={nextStep} 
                    className="flex-[2] bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all"
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold mb-6">Tell us about your business</h2>
              <div>
                <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">Business Description</label>
                <textarea 
                  placeholder="Describe your business briefly, e.g., what you do, your unique value, target customers..."
                  className="w-full border-2 border-gray-100 focus:border-blue-600 rounded-xl px-4 py-3 outline-none transition-all h-32 resize-none"
                  value={formData.businessDescription}
                  onChange={e => setFormData({...formData, businessDescription: e.target.value})}
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button onClick={prevStep} className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50">Back</button>
                <button 
                  disabled={!formData.businessDescription.trim()}
                  onClick={nextStep} 
                  className="flex-[2] bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4">
              <h2 className="text-2xl font-bold mb-6">What's our focus?</h2>
              <p className="text-gray-500 mb-8">Choose one main goal for your AI assistant to prioritize.</p>
              <div className="grid grid-cols-1 gap-4 mb-8">
                {[
                  { id: 'leads', icon: 'fa-user-plus', title: 'Capture more leads', desc: 'Find new customers automatically' },
                  { id: 'sales', icon: 'fa-money-bill-wave', title: 'Close sales faster', desc: 'Automate product pitches' },
                  { id: 'support', icon: 'fa-comments', title: 'Handle customer chats', desc: 'Answer repetitive questions' }
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setFormData({...formData, primaryGoal: item.title})}
                    className={`flex items-center gap-4 p-4 border-2 rounded-2xl text-left transition-all ${formData.primaryGoal === item.title ? 'border-blue-600 bg-blue-50' : 'border-gray-100 hover:border-blue-200'}`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${formData.primaryGoal === item.title ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                      <i className={`fas ${item.icon}`}></i>
                    </div>
                    <div>
                      <p className="font-bold">{item.title}</p>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                <button onClick={prevStep} className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50">Back</button>
                <button 
                  disabled={!formData.primaryGoal}
                  onClick={handleFinish} 
                  className="flex-[2] bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all"
                >
                  Launch My AI Employee
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center py-10">
              <div className="relative w-32 h-32 mx-auto mb-10">
                <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className="fas fa-brain text-4xl text-blue-600 animate-pulse"></i>
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-4">AI is learning your business...</h2>
              <div className="space-y-4 max-w-sm mx-auto">
                {[
                  "Writing your custom WhatsApp scripts...",
                  "Designing your lead-capture page...",
                  "Mapping your customer journey...",
                  "Training your 24/7 digital employee..."
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-500 transition-all animate-pulse" style={{ animationDelay: `${i * 1.5}s` }}>
                    <i className="fas fa-check-circle text-blue-500"></i>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-gray-50 text-center">
          <p className="text-xs text-gray-400 flex items-center justify-center gap-2 uppercase tracking-widest font-bold">
            <i className="fas fa-shield-alt"></i> Secure & Private Setup
          </p>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
