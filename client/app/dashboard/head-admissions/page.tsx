'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function HeadAdmissionsDashboard() {
  const [activeTab, setActiveTab] = useState<'windows' | 'venues' | 'approval'>('windows');

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: venuesData } = useQuery({
    queryKey: ['academic_venues'],
    queryFn: async () => {
      const res = await apiClient.get(API.VENUES.BASE);
      return res.data?.data || [];
    }
  });

  const { data: applicationsData } = useQuery({
    queryKey: ['applications_recommended'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.BASE);
      return res.data?.data || [];
    }
  });

  const mockVenues = (venuesData || []).map((v: any) => {
    const util = v.capacity > 0 ? Math.round((v.assigned || 0) / v.capacity * 100) : 0;
    return {
      id: v.id.slice(0, 8).toUpperCase(),
      name: v.name,
      capacity: v.capacity,
      assigned: v.assigned || 0,
      util,
      status: util > 90 ? 'Near Capacity' : 'Optimal'
    };
  });

  const mockApprovals = (applicationsData || [])
    .filter((app: any) => app.status === 'RECOMMENDED')
    .map((app: any) => ({
      id: app.applicationNumber || app.id,
      name: `${app.applicant?.firstName} ${app.applicant?.lastName}`.trim(),
      program: app.program?.name || 'Unassigned',
      score: app.aggregateScore || 0,
      check: 'Passed',
      authority: 'Pending'
    }));

  return (
    <div className="font-sans overflow-hidden bg-[#0b1326] text-[#dae2fd] min-h-screen">
      
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-[#171f33] border-r border-surface-variant flex flex-col z-50">
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container flex items-center justify-center rounded-lg border-t border-white/10">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary tracking-tight">Admissions Board</h1>
              <p className="text-[10px] uppercase tracking-widest text-text-secondary opacity-70">Head of Admissions</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 mt-6 space-y-1">
          <Link href={ROUTES.DASHBOARD.HEAD_ADMISSIONS} className="flex items-center gap-3 px-4 py-3 border-l-4 border-[#722f37] bg-[#722f37]/10 text-primary transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="text-sm font-bold">Admissions Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">description</span>
            <span className="text-sm font-semibold">Document Review</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">edit_note</span>
            <span className="text-sm font-semibold">Scores Board</span>
          </Link>
          <Link href={ROUTES.DASHBOARD.BOARD} className="flex items-center gap-3 text-text-secondary px-4 py-3 hover:bg-[#222a3d] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-primary">analytics</span>
            <span className="text-sm font-semibold">Chairman Panel</span>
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
      <main className="ml-[280px] min-h-screen flex flex-col bg-[#0b1326] relative overflow-hidden">
        
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary-container/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Top App Bar */}
        <header className="h-20 w-full border-b border-surface-variant bg-[#0b1326]/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-semibold text-white">Head of Admissions Workspace</h2>
            <p className="text-sm text-text-secondary">Configure Application Cycles, Exam Venues, and Approve Admission Candidacies</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.firstName || 'Dr. Sarah Vance'}</p>
                <p className="text-[10px] text-text-secondary uppercase tracking-tighter">Head of Admissions</p>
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
                onClick={() => setActiveTab('windows')}
                className={`py-4 border-b-2 ${activeTab === 'windows' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">calendar_today</span>
              Application Windows
            </button>
            <button 
                onClick={() => setActiveTab('venues')}
                className={`py-4 border-b-2 ${activeTab === 'venues' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all`}
            >
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              Exam Venues
            </button>
            <button 
                onClick={() => setActiveTab('approval')}
                className={`py-4 border-b-2 ${activeTab === 'approval' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-white'} text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all animate-pulse`}
            >
              <span className="material-symbols-outlined text-[18px]">gavel</span>
              Admission Decisions
              <span className="bg-primary text-background text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">1</span>
            </button>
          </div>
        </nav>

        {/* Tab Content */}
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar h-[calc(100vh-140px)]">
          
          {/* Tab 1: Application Windows */}
          {activeTab === 'windows' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Config Card */}
                <div className="col-span-1 bg-[#171f33] border border-surface-variant rounded-xl p-6 flex flex-col gap-4">
                  <h3 className="text-xl font-medium text-white">Modify Cycle Settings</h3>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-text-secondary">Current Academic Session</label>
                    <input type="text" defaultValue="2026/2027" className="bg-[#131b2e] border border-surface-variant rounded px-3 py-2 text-sm text-white focus:border-primary-container focus:outline-none"/>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-text-secondary">Target Intake Capacity</label>
                    <input type="number" defaultValue="250" className="bg-[#131b2e] border border-surface-variant rounded px-3 py-2 text-sm text-white focus:border-primary-container focus:outline-none"/>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-text-secondary">Admissions Window Close Date</label>
                    <input type="date" defaultValue="2026-07-10" className="bg-[#131b2e] border border-surface-variant rounded px-3 py-2 text-sm text-white focus:border-primary-container focus:outline-none"/>
                  </div>

                  <div className="flex items-center justify-between py-2 border-t border-surface-variant mt-2">
                    <div>
                      <span className="text-sm font-semibold text-white">Window Status</span>
                      <p className="text-[11px] text-text-secondary">Toggle registration open/closed</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-[#2d3449] rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <button className="w-full bg-primary-container hover:brightness-110 text-white text-xs font-semibold uppercase tracking-wider py-3 rounded border-t border-white/10 transition-all">
                    Save Cycle Parameters
                  </button>
                </div>

                {/* Display Card */}
                <div className="col-span-2 bg-[#171f33] border border-surface-variant rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-medium text-white">Active Cycle Statistics</h3>
                      <span className="bg-tertiary/20 text-tertiary text-xs px-2.5 py-1 rounded-full border border-tertiary/30 flex items-center gap-1.5 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-tertiary"></span> Active (Accepting Applications)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                      <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/50">
                        <p className="text-[11px] text-text-secondary uppercase">Total Candidates Registered</p>
                        <h4 className="text-2xl font-bold text-white mt-1">1,249</h4>
                      </div>
                      <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/50">
                        <p className="text-[11px] text-text-secondary uppercase">Completed Applications</p>
                        <h4 className="text-2xl font-bold text-primary mt-1">103</h4>
                      </div>
                      <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/50">
                        <p className="text-[11px] text-text-secondary uppercase">Pending Document Review</p>
                        <h4 className="text-2xl font-bold text-[#b9c7e0] mt-1">14</h4>
                      </div>
                      <div className="bg-[#131b2e] p-4 rounded-lg border border-surface-variant/50">
                        <p className="text-[11px] text-text-secondary uppercase">Target Admitted Limit</p>
                        <h4 className="text-2xl font-bold text-white mt-1">250</h4>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8 p-4 bg-[#222a3d]/40 rounded-lg border border-surface-variant/20">
                    <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-primary">info</span>
                      Admissions Board Notice
                    </h4>
                    <p className="text-sm text-text-secondary">
                      All application window changes are fully audited. Closing the admissions window will immediately prevent candidates from completing bio-data and submitting checkouts. Active sessions must always keep HMAC verification keys online.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Tab 2: Exam Venues */}
          {activeTab === 'venues' && (
            <section className="space-y-6">
              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-medium text-white">Examination Centers & Capacity</h3>
                  <button className="bg-primary-container text-white px-4 py-2 rounded text-sm font-semibold hover:brightness-110 flex items-center gap-1.5 transition-all">
                    <span className="material-symbols-outlined text-[18px]">add_circle</span> Add Exam Center
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Center ID</th>
                        <th className="py-3 px-4">Venue Name</th>
                        <th className="py-3 px-4">Total Capacity</th>
                        <th className="py-3 px-4">Assigned Candidates</th>
                        <th className="py-3 px-4">Utilisation Bar</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white">
                      {mockVenues.map((v) => (
                        <tr key={v.id} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 font-mono">{v.id}</td>
                          <td className="py-4 px-4 font-semibold">{v.name}</td>
                          <td className="py-4 px-4">{v.capacity}</td>
                          <td className="py-4 px-4">{v.assigned}</td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-24 bg-[#131b2e] h-2 rounded-full overflow-hidden">
                                <div className={`h-full ${v.util > 80 ? 'bg-primary' : 'bg-tertiary'}`} style={{ width: \`\${v.util}%\` }}></div>
                              </div>
                              <span className={`text-xs font-semibold ${v.util > 80 ? 'text-primary' : 'text-text-secondary'}`}>{v.util}%</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${v.status === 'Near Capacity' ? 'bg-tertiary/20 text-tertiary border-tertiary/30' : 'bg-secondary/20 text-[#b9c7e0] border-[#b9c7e0]/30'}`}>
                              {v.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <button className="text-text-secondary hover:text-primary transition-colors"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Tab 3: Admission Decisions */}
          {activeTab === 'approval' && (
            <section className="space-y-6">
              <div className="bg-[#171f33] border border-surface-variant rounded-xl p-6">
                <h3 className="text-xl font-medium text-white mb-2">Checker Workflow - Final Candidacy Approvals</h3>
                <p className="text-sm text-text-secondary mb-6">Below are applicants recommended for admission by Admissions Officers. Review qualifications, verify scores, and grant final board approval.</p>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-surface-variant text-text-secondary text-xs uppercase tracking-wider">
                        <th className="py-3 px-4">Candidate ID</th>
                        <th className="py-3 px-4">Full Name</th>
                        <th className="py-3 px-4">Program</th>
                        <th className="py-3 px-4">Exam Score</th>
                        <th className="py-3 px-4">Credential Check</th>
                        <th className="py-3 px-4">Decision Authority</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm text-white">
                      {mockApprovals.map((app) => (
                        <tr key={app.id} className="border-b border-surface-variant/40 hover:bg-[#222a3d]/30">
                          <td className="py-4 px-4 font-mono">{app.id}</td>
                          <td className="py-4 px-4 font-semibold">{app.name}</td>
                          <td className="py-4 px-4">{app.program}</td>
                          <td className="py-4 px-4">
                            <span className="font-bold text-primary">{app.score}</span>/100
                          </td>
                          <td className="py-4 px-4">
                            <span className="bg-tertiary/20 text-tertiary text-xs px-2 py-0.5 rounded-full font-semibold border border-tertiary/30">
                              {app.check}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-xs uppercase font-bold text-text-secondary">{app.authority}</span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex gap-2 justify-end">
                              <button className="bg-primary-container text-white px-3 py-1.5 rounded text-xs font-semibold hover:brightness-110 flex items-center gap-1">
                                <span className="material-symbols-outlined text-[16px]">how_to_reg</span> Approve
                              </button>
                              <button className="border border-surface-variant text-text-secondary px-3 py-1.5 rounded text-xs font-semibold hover:text-white transition-all">
                                Reject
                              </button>
                            </div>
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
