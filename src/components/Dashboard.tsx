
import React, { useState, useEffect } from 'react';
import { BusinessData, Lead } from '../types';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from 'recharts';
import { apiService } from '../services/apiService';

interface DashboardProps {
  businessData: BusinessData;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ businessData, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'leads' | 'assets'>('overview');
  const [copied, setCopied] = useState<string | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const fetchedLeads = await apiService.getLeads();
        setLeads(fetchedLeads);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
        // Fallback to mock data
        setLeads([
          { id: '1', name: 'John Okoro', source: 'WhatsApp', status: 'Qualified', timestamp: '10 mins ago', lastMessage: "I need 10 chairs by Friday.", intent: 85, createdAt: new Date().toISOString() },
          { id: '2', name: 'Amara K.', source: 'Web', status: 'New', timestamp: '1 hour ago', lastMessage: "How much is your basic service?", intent: 40, createdAt: new Date().toISOString() },
          { id: '3', name: 'Tunde Smith', source: 'WhatsApp', status: 'Follow-up', timestamp: '3 hours ago', lastMessage: "AI replied to pricing query.", intent: 65, createdAt: new Date().toISOString() },
          { id: '4', name: 'Blessing Obi', source: 'Social', status: 'Qualified', timestamp: '5 hours ago', lastMessage: "Checking availability for tomorrow.", intent: 90, createdAt: new Date().toISOString() },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const stats = leads.reduce((acc, lead) => {
    const date = new Date(lead.createdAt || Date.now()).toLocaleDateString();
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(stats).map(([date, count]) => ({
    name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
    leads: count
  })).slice(-7);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-white border-r border-gray-100">
        <div className="p-8 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-100">
              <i className="fas fa-robot text-white"></i>
            </div>
            <span className="font-extrabold text-xl text-gray-900 tracking-tight">AI Sales Mgr</span>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {[
            { id: 'overview', icon: 'fa-th-large', label: 'Business Overview' },
            { id: 'leads', icon: 'fa-users', label: 'Lead CRM' },
            { id: 'assets', icon: 'fa-magic', label: 'AI Sales Assets' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${activeTab === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-100 font-bold translate-x-1' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <i className={`fas ${item.icon} text-lg`}></i>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-gray-50">
          <div className="bg-gray-50 p-4 rounded-2xl mb-6">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Your AI Manager</p>
            <p className="text-sm font-bold text-gray-900">Online & Active</p>
          </div>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-semibold">
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-100 p-5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-1.5 rounded-lg shadow-md">
              <i className="fas fa-robot text-white text-sm"></i>
            </div>
            <span className="font-bold text-gray-900">AI Sales Manager</span>
          </div>
          <button onClick={onLogout} className="text-gray-400 bg-gray-50 p-2 rounded-full">
            <i className="fas fa-user-circle text-xl"></i>
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 md:p-10 space-y-10 pb-24 md:pb-10">
          
          {activeTab === 'overview' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-black text-gray-900 mb-2">Welcome back, {businessData.businessName}!</h1>
                  <p className="text-gray-500 text-lg">You have <span className="text-blue-600 font-bold">12 new inquiries</span> waiting for follow-up.</p>
                </div>
                <div className="bg-emerald-50 text-emerald-700 px-5 py-2.5 rounded-2xl text-sm font-bold border border-emerald-100 flex items-center gap-3 shadow-sm">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  AI RESPONDING LIVE
                </div>
              </div>

              {/* Analytics Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold text-gray-900">Sales Momentum</h3>
                    <select className="bg-gray-50 border-none text-xs font-bold rounded-lg px-3 py-2 text-gray-500">
                      <option>Last 7 Days</option>
                      <option>Last 30 Days</option>
                    </select>
                  </div>
                  <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b', fontWeight: 600}} dy={15} />
                        <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'}} />
                        <Area type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorLeads)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-600 p-8 rounded-[2rem] shadow-2xl shadow-blue-100 text-white relative overflow-hidden">
                    <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-2">Growth Score</p>
                    <p className="text-5xl font-black mb-4">92%</p>
                    <p className="text-sm text-blue-100 leading-relaxed">Your AI employee is responding <span className="font-bold underline">8.4x faster</span> than your competitors.</p>
                    <i className="fas fa-bolt absolute top-4 right-4 text-white/10 text-6xl"></i>
                  </div>
                  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                    <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Total Conversations</p>
                    <p className="text-4xl font-black text-gray-900">432</p>
                    <div className="mt-4 flex items-center gap-2 text-emerald-500 font-bold text-sm">
                      <i className="fas fa-trending-up"></i> +24% today
                    </div>
                  </div>
                </div>
              </div>

              {/* Feed & Tasks */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-6">Recent AI Actions</h3>
                  <div className="space-y-6">
                    {[
                      { icon: 'fa-paper-plane', color: 'blue', title: 'Auto-Replied', text: 'Sent price list to John Okoro', time: '4m ago' },
                      { icon: 'fa-user-check', color: 'emerald', title: 'Qualified Lead', text: 'Blessing Obi identified as "Highly Interested"', time: '12m ago' },
                      { icon: 'fa-calendar-alt', color: 'purple', title: 'Scheduled', text: 'Follow-up call set for Amara K. tomorrow', time: '1h ago' },
                    ].map((item, i) => (
                      <div key={i} className="flex gap-5 items-start group">
                        <div className={`w-12 h-12 rounded-2xl bg-${item.color}-50 text-${item.color}-600 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform`}>
                          <i className={`fas ${item.icon}`}></i>
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{item.title}</p>
                          <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                          <p className="text-[10px] font-bold text-gray-300 mt-1 uppercase tracking-widest">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-900 p-8 rounded-[2rem] shadow-2xl text-white flex flex-col justify-between overflow-hidden relative group">
                  <div className="relative z-10">
                    <span className="bg-blue-600 text-[10px] font-black px-3 py-1 rounded-full uppercase mb-6 inline-block">PRO TIP</span>
                    <h3 className="text-2xl font-bold mb-4 leading-snug">Connect your WhatsApp <br/>for full automation.</h3>
                    <p className="text-gray-400 mb-8 leading-relaxed">Let your AI handle the 1st response automatically to increase conversion by 300%.</p>
                    <button className="bg-white text-gray-900 px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-gray-100 transition-all flex items-center gap-3">
                      <i className="fab fa-whatsapp text-green-500 text-xl"></i>
                      Connect Now
                    </button>
                  </div>
                  <i className="fab fa-whatsapp absolute -bottom-10 -right-10 text-[200px] text-white/5 transform group-hover:rotate-12 transition-all"></i>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black">Lead Management</h2>
                  <p className="text-gray-500">All conversations handled by your AI.</p>
                </div>
                <div className="flex gap-4">
                  <div className="relative hidden md:block">
                    <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input type="text" placeholder="Search leads..." className="pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none w-64" />
                  </div>
                  <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-100">
                    Export to CSV
                  </button>
                </div>
              </div>
              
              <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 border-b border-gray-50">
                    <tr>
                      <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Customer</th>
                      <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Channel</th>
                      <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Purchase Intent</th>
                      <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-blue-50/30 transition-all cursor-pointer group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                              {lead.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{lead.name}</p>
                              <p className="text-xs text-gray-400 truncate max-w-[250px] mt-0.5">"{lead.lastMessage}"</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tight ${lead.source === 'WhatsApp' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {lead.source}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm font-semibold text-gray-600">{lead.status}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden min-w-[100px]">
                              <div 
                                className={`h-full transition-all duration-1000 ${lead.intent > 80 ? 'bg-emerald-500' : lead.intent > 50 ? 'bg-orange-400' : 'bg-blue-500'}`} 
                                style={{ width: `${lead.intent}%` }} 
                              />
                            </div>
                            <span className="text-xs font-bold text-gray-400">{lead.intent}%</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <button className="text-gray-300 hover:text-blue-600 transition-colors p-2">
                            <i className="fas fa-comment-dots text-xl"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'assets' && businessData.generatedAssets && (
            <div className="animate-in fade-in slide-in-from-bottom-4 space-y-12">
              <div>
                <h2 className="text-3xl font-black">AI Sales Kit</h2>
                <p className="text-gray-500">Instantly generated for <span className="text-gray-900 font-bold">{businessData.businessName}</span>.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {/* WhatsApp Script Card */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 relative group overflow-hidden">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center text-xl">
                        <i className="fab fa-whatsapp"></i>
                      </div>
                      <h3 className="text-xl font-bold">WhatsApp Script</h3>
                    </div>
                    <button 
                      onClick={() => handleCopy(businessData.generatedAssets?.whatsappScript || '', 'whatsapp')}
                      className={`text-xs font-bold px-4 py-2 rounded-xl transition-all ${copied === 'whatsapp' ? 'bg-green-600 text-white' : 'bg-gray-50 text-blue-600'}`}
                    >
                      {copied === 'whatsapp' ? 'COPIED!' : 'COPY SCRIPT'}
                    </button>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-3xl text-sm italic text-gray-600 border border-gray-100 whitespace-pre-wrap leading-relaxed">
                    {businessData.generatedAssets.whatsappScript}
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                {/* Video Ad Script Card */}
                <div className="bg-gray-900 p-8 rounded-[2.5rem] shadow-2xl text-white relative group overflow-hidden">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-blue-900/50">
                        <i className="fas fa-video"></i>
                      </div>
                      <h3 className="text-xl font-bold">AI Video Ad Script</h3>
                    </div>
                    <button 
                      onClick={() => handleCopy(businessData.generatedAssets?.videoAdScript || '', 'video')}
                      className={`text-[10px] font-black px-4 py-2 rounded-xl transition-all uppercase tracking-widest ${copied === 'video' ? 'bg-blue-600 text-white' : 'bg-white/10 text-blue-400'}`}
                    >
                      {copied === 'video' ? 'COPIED!' : 'COPY SCRIPT'}
                    </button>
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl text-sm text-gray-300 border border-white/10 italic leading-relaxed">
                    {businessData.generatedAssets.videoAdScript}
                  </div>
                </div>

                {/* Mini Website Preview */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 md:col-span-2 overflow-hidden">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center text-xl">
                        <i className="fas fa-globe"></i>
                      </div>
                      <h3 className="text-xl font-bold">Your Mini-Website Preview</h3>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-blue-100">
                      View Live Website
                    </button>
                  </div>
                  <div className="border border-gray-100 rounded-[2rem] overflow-hidden shadow-2xl">
                    <div className="bg-blue-600 p-12 text-white text-center relative overflow-hidden">
                      <div className="relative z-10">
                        <h4 className="text-4xl font-black mb-4 leading-tight">{businessData.generatedAssets.miniWebsiteCopy.hero}</h4>
                        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">{businessData.generatedAssets.miniWebsiteCopy.subHero}</p>
                        <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-lg shadow-2xl">
                          {businessData.generatedAssets.miniWebsiteCopy.cta}
                        </button>
                      </div>
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
                    </div>
                    <div className="p-12 grid md:grid-cols-3 gap-8 bg-white">
                      {businessData.generatedAssets.miniWebsiteCopy.features.map((f, i) => (
                        <div key={i} className="text-center group">
                          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center text-2xl mx-auto mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                            <i className="fas fa-check"></i>
                          </div>
                          <p className="text-lg font-bold text-gray-900">{f}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Floating AI Status (Mobile only) */}
        <div className="md:hidden fixed bottom-24 right-5 z-20">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            AI ACTIVE
          </div>
        </div>

        {/* Mobile Nav */}
        <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-100 px-8 py-5 flex justify-between z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
           {[
            { id: 'overview', icon: 'fa-th-large' },
            { id: 'leads', icon: 'fa-users' },
            { id: 'assets', icon: 'fa-magic' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center gap-1 ${activeTab === item.id ? 'text-blue-600' : 'text-gray-300'}`}
            >
              <i className={`fas ${item.icon} text-xl`}></i>
              <span className="text-[10px] font-black uppercase tracking-widest">{item.id}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
};

export default Dashboard;
