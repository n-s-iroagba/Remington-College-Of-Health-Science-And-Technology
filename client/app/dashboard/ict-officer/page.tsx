'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function ICTOfficerDashboard() {
  const [activeTab, setActiveTab] = useState<'diagnostics' | 'support'>('diagnostics');

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: ticketsData } = useQuery({
    queryKey: ['ict_tickets'],
    queryFn: async () => {
      const res = await apiClient.get(API.ICT.TICKETS);
      return res.data?.data || [];
    }
  });

  const mockTickets = (ticketsData || []).map((t: any) => ({
    id: t.id.slice(0, 8),
    candidateId: t.reporterId.slice(0, 8),
    category: 'General',
    issue: t.title,
    time: new Date(t.createdAt).toLocaleTimeString(),
    status: t.status
  }));

  return (
    <div className="font-sans overflow-hidden bg-[#0b1326] text-[#dae2fd] min-h-screen flex">
      
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-[#171f33] border-r border-surface-variant flex flex-col z-50">
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container flex items-center justify-center rounded-lg border-t border-white/10">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>monitor_heart</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary tracking-tight">ICT Ops</h1>
              <p className="text-[10px] uppercase tracking-widest text-text-secondary opacity-70">ICT Officer Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 mt-6 space-y-1">
          <Link href={ROUTES.DASHBOARD.ICT_OFFICER} className="flex items-center gap-3 px-4 py-3 border-l-4 border-[#722f37] bg-[#722f37]/10 text-primary transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="text-sm font-bold">Diagnostics Panel</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">edit_note</span>
            <span className="text-sm font-semibold">Entrance Scores</span>
          </Link>
        </nav>
        
        <div className="p-6 border-t border-surface-variant">
          <div className="space-y-1">
            <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-3 text-text-secondary px-4 py-2 text-sm hover:text-error transition-colors w-full text-left">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Logout
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-[280px] min-h-screen flex flex-col bg-[#0b1326] relative overflow-hidden w-full">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top App Bar */}
        <header className="h-20 w-full border-b border-surface-variant bg-[#0b1326]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-semibold text-white">ICT Systems & Diagnostics Monitor</h2>
            <p className="text-sm text-text-secondary">Platform Health KPIs, Latency Indicators, and Applicant Support Tickets</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.firstName || 'ICT Officer 04'}</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-tighter">Support & Monitoring</p>
              </div>
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-surface-variant bg-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-primary">account_circle</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Sub-Navigation */}
        <nav className="px-6 border-b border-surface-variant bg-[#060e20]/30 flex justify-between items-center">
          <div className="flex gap-8">
            <button 
              onClick={() => setActiveTab('diagnostics')}
              className={`py-4 border-b-2 ${activeTab === 'diagnostics' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">analytics</span>
              System Diagnostics
            </button>
            <button 
              onClick={() => setActiveTab('support')}
              className={`py-4 border-b-2 ${activeTab === 'support' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">support_agent</span>
              Support Ticket Queue
              <span className="bg-primary text-background text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">1</span>
            </button>
          </div>
        </nav>

        {/* Tab Content */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-140px)]">
          
          {/* Tab 1: Diagnostics */}
          {activeTab === 'diagnostics' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-[#171f33] p-6 border border-surface-variant rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] text-text-secondary uppercase font-semibold">Web App CPU Usage</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <h4 className="text-3xl font-bold text-white">12.8%</h4>
                      <span className="text-xs text-tertiary">Optimal</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#131b2e] h-1.5 rounded-full overflow-hidden mt-4">
                    <div className="bg-tertiary h-full" style={{ width: '12.8%' }}></div>
                  </div>
                </div>
                <div className="bg-[#171f33] p-6 border border-surface-variant rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] text-text-secondary uppercase font-semibold">Memory Utilization</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <h4 className="text-3xl font-bold text-white">64.2%</h4>
                      <span className="text-xs text-secondary">Balanced</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#131b2e] h-1.5 rounded-full overflow-hidden mt-4">
                    <div className="bg-secondary h-full" style={{ width: '64.2%' }}></div>
                  </div>
                </div>
                <div className="bg-[#171f33] p-6 border border-surface-variant rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] text-text-secondary uppercase font-semibold">DB Connection Pool</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <h4 className="text-3xl font-bold text-white">18 / 100</h4>
                      <span className="text-xs text-text-secondary">Low Load</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#131b2e] h-1.5 rounded-full overflow-hidden mt-4">
                    <div className="bg-tertiary h-full" style={{ width: '18%' }}></div>
                  </div>
                </div>
                <div className="bg-[#171f33] p-6 border border-surface-variant rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] text-text-secondary uppercase font-semibold">API Latency (p95)</span>
                    <div className="flex items-baseline gap-2 mt-2">
                      <h4 className="text-3xl font-bold text-white">42ms</h4>
                      <span className="text-xs text-tertiary">Excellent</span>
                    </div>
                  </div>
                  <div className="w-full bg-[#131b2e] h-1.5 rounded-full overflow-hidden mt-4">
                    <div className="bg-tertiary h-full" style={{ width: '8%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-4">Admissions microservices status matrix</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/30 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white">Paystack API Gateway Integration</h4>
                      <p className="text-xs text-text-secondary mt-1">Webhook endpoint live on TLS 1.3</p>
                    </div>
                    <span className="bg-tertiary/20 text-tertiary border border-tertiary/30 px-2 py-0.5 rounded text-xs font-bold">ONLINE</span>
                  </div>
                  <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/30 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white">Cloudinary Image Storage CDN</h4>
                      <p className="text-xs text-text-secondary mt-1">Preset configuration upload verification</p>
                    </div>
                    <span className="bg-tertiary/20 text-tertiary border border-tertiary/30 px-2 py-0.5 rounded text-xs font-bold">ONLINE</span>
                  </div>
                  <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/30 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-white">Biometrics Verification Engine</h4>
                      <p className="text-xs text-text-secondary mt-1">WebAuthn/Local simulator status</p>
                    </div>
                    <span className="bg-tertiary/20 text-tertiary border border-tertiary/30 px-2 py-0.5 rounded text-xs font-bold">ONLINE</span>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Tab 2: Support Ticket Queue */}
          {activeTab === 'support' && (
            <section className="space-y-6">
              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-2">Platform Assistance Tickets</h3>
                <p className="text-sm text-text-secondary mb-6">Resolve technical issues logged by applicants, such as browser session expirations or document conversion retries.</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Ticket ID</th>
                        <th className="py-3 px-4">Candidate ID</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Issue Description</th>
                        <th className="py-3 px-4">Submitted At</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white">
                      {mockTickets.map((t, i) => (
                        <tr key={i} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 font-mono">{t.id}</td>
                          <td className="py-4 px-4">{t.candidateId}</td>
                          <td className="py-4 px-4">{t.category}</td>
                          <td className="py-4 px-4">{t.issue}</td>
                          <td className="py-4 px-4 text-text-secondary">{t.time}</td>
                          <td className="py-4 px-4"><span className="bg-primary/20 text-primary px-2 py-0.5 rounded-full text-xs font-bold uppercase">{t.status}</span></td>
                          <td className="py-4 px-4 text-right">
                            <button className="bg-[#222a3d] border border-surface-variant text-white px-3 py-1.5 rounded text-xs font-semibold hover:bg-surface-variant transition-all">
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
