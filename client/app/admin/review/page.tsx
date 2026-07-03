'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function AdminReviewQueue() {
  const [activeDoc, setActiveDoc] = useState<string>('OLevel_Result_JohnDoe.pdf');

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: applications = [], isLoading: isLoadingApps } = useQuery({
    queryKey: ['applications', 'all'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.BASE);
      return res.data;
    }
  });

  const pendingApps = applications.filter((app: any) => app.status === 'SUBMITTED' || app.status === 'DRAFT'); // Draft just for demo
  const selectedApp = pendingApps[0];

  const handleRecommend = async () => {
    if (!selectedApp) return;
    try {
      await apiClient.post(API.APPLICATIONS.RECOMMEND(selectedApp.id));
      alert('Application recommended!');
    } catch (err) {
      console.error(err);
      alert('Error recommending application');
    }
  };

  return (
    <div className="font-sans min-h-screen bg-[#0b1326] text-[#dae2fd] selection:bg-[#722f37] selection:text-white flex">
      
      {/* SideNavBar */}
      <aside className="w-[280px] h-screen sticky left-0 top-0 overflow-y-auto bg-[#131b2e] border-r border-[#2d3449] flex flex-col py-8 z-50">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#722f37] flex items-center justify-center rounded-lg shadow-lg">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white leading-tight">Remington</h1>
              <p className="text-[10px] uppercase tracking-widest text-[#94a3b8]">Admin Portal</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 space-y-1">
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-4 text-[#d8c1c2] px-6 py-3 hover:bg-[#2d3449] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">dashboard</span>
            <span className="text-base">Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center gap-4 border-l-4 border-[#ffb2b8] bg-[#ffb2b8]/10 text-[#ffb2b8] px-6 py-3 transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
            <span className="text-base font-semibold">Applications</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-4 text-[#d8c1c2] px-6 py-3 hover:bg-[#2d3449] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">grade</span>
            <span className="text-base">Score Entry</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.BOARD_PANEL} className="flex items-center gap-4 text-[#d8c1c2] px-6 py-3 hover:bg-[#2d3449] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">groups</span>
            <span className="text-base">Admissions Board</span>
          </Link>
          <div className="pt-10 pb-4 px-6">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">System</p>
          </div>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-4 text-[#d8c1c2] px-6 py-3 hover:bg-[#2d3449] transition-colors group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">settings</span>
            <span className="text-base">Settings</span>
          </Link>
        </nav>
        
        <div className="mt-auto px-6 space-y-1">
          <button className="flex items-center gap-4 text-[#d8c1c2] py-2 hover:text-white transition-colors w-full">
            <span className="material-symbols-outlined text-[20px]">help</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Support</span>
          </button>
          <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-4 text-[#d8c1c2] py-2 hover:text-[#ffb4ab] transition-colors w-full">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span className="text-xs font-semibold uppercase tracking-wider">Log Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0b1326] w-full">
        
        {/* TopAppBar */}
        <header className="w-full h-16 sticky top-0 z-40 bg-[#0b1326]/80 backdrop-blur-md border-b border-[#2d3449] flex justify-between items-center px-10">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-white">Review Queue</h2>
            <div className="h-4 w-px bg-[#2d3449] mx-2"></div>
            <p className="text-[#94a3b8] text-sm">Verify Application - <span className="text-[#ffb2b8] font-mono">#REM-2026-0849</span></p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-[#060e20] border border-[#2d3449] rounded-full px-4 py-1.5 focus-within:border-[#ffb2b8]/50 transition-all w-64">
              <span className="material-symbols-outlined text-[#94a3b8] text-[20px]">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-sm text-[#dae2fd] w-full ml-2 placeholder:text-slate-600 outline-none" placeholder="Search ID or Name..." type="text"/>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative text-[#d8c1c2] hover:text-[#ffb2b8] transition-colors">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-0 right-0 w-2 h-2 bg-[#ffb2b8] rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-[#2d3449]">
                <div className="text-right">
                  <p className="text-xs font-semibold text-white leading-none">{user?.firstName || 'Dr. Sarah Vance'}</p>
                  <p className="text-[10px] text-[#94a3b8] uppercase mt-1">Registrar</p>
                </div>
                <div className="w-8 h-8 rounded-full overflow-hidden border border-[#2d3449] bg-[#171f33] flex items-center justify-center">
                   <span className="material-symbols-outlined text-[#ffb2b8]">account_circle</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-10 space-y-8 max-w-[1600px] mx-auto w-full">
          
          {/* Candidate Summary Card */}
          <section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 bg-[#1e293b] border border-[#2d3449] rounded-xl p-6 flex flex-col md:flex-row gap-8 items-center md:items-start relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#722f37]/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-[#2d3449] shrink-0 shadow-2xl bg-[#171f33] flex items-center justify-center">
                 <span className="material-symbols-outlined text-6xl text-[#94a3b8]">person</span>
              </div>
              <div className="flex-1 space-y-4 text-center md:text-left">
                {isLoadingApps ? (
                  <p className="text-[#94a3b8]">Loading applications...</p>
                ) : !selectedApp ? (
                  <p className="text-[#94a3b8]">No pending applications to review.</p>
                ) : (
                  <>
                    <div>
                      <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-1">
                        <h3 className="text-2xl font-semibold text-white">Applicant #{selectedApp.applicantId?.substring(0, 8) || 'Unknown'}</h3>
                        <span className="px-2 py-0.5 rounded bg-[#ffb2b8]/10 border border-[#ffb2b8]/20 text-[#ffb2b8] text-[10px] font-bold uppercase tracking-widest">Active Review</span>
                      </div>
                      <p className="text-[#94a3b8] text-lg">Candidate for <span className="text-[#dae2fd] font-semibold">Program #{selectedApp.programId?.substring(0, 8)}</span></p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
                      <div>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1">Application Date</p>
                        <p className="text-base text-[#dae2fd]">{new Date(selectedApp.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1">Nationality</p>
                        <p className="text-base text-[#dae2fd]">Domestic</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1">Score</p>
                        <p className="text-base text-[#dae2fd]">{selectedApp.score || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-slate-500 uppercase mb-1">Status</p>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-[#92d6a4]"></div>
                          <p className="text-base text-[#dae2fd]">{selectedApp.status}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="bg-[#1e293b] border border-[#2d3449] rounded-xl p-6 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-semibold text-slate-500 uppercase mb-4">Verification Progress</p>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-xl font-medium text-[#ffb2b8]">33%</span>
                  <span className="text-xs font-semibold text-[#94a3b8] tracking-wider uppercase">1 of 3 Verified</span>
                </div>
                <div className="w-full h-1.5 bg-[#171f33] rounded-full overflow-hidden">
                  <div className="h-full bg-[#722f37]" style={{ width: '33%' }}></div>
                </div>
              </div>
              <button className="w-full py-2.5 mt-6 border border-slate-700 text-white rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#2d3449] transition-colors flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">history</span>
                View Audit Log
              </button>
            </div>
          </section>

          {/* Document Verification Area */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
            
            {/* Left: Document List */}
            <div className="lg:col-span-4 bg-[#1e293b] border border-[#2d3449] rounded-xl flex flex-col overflow-hidden">
              <div className="p-5 border-b border-[#2d3449] flex justify-between items-center bg-[#131b2e]/50">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Required Documents</h4>
                <span className="text-[10px] text-slate-500">PDF/JPG Supported</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-3">
                
                {/* Verified Item */}
                <div className="p-4 rounded-lg bg-[#2d3449] border border-[#2d3449] flex items-center gap-4 transition-all hover:border-[#92d6a4]/30 cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-[#92d6a4]/10 flex items-center justify-center text-[#92d6a4]">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">SSCE Certificate</p>
                    <p className="text-[11px] text-[#92d6a4] flex items-center gap-1">Verified by Admin_04</p>
                  </div>
                  <button className="text-[#94a3b8] hover:text-white">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                </div>

                {/* Pending Item (Active) */}
                <div className="p-4 rounded-lg bg-[#722f37]/10 border-2 border-[#722f37] flex items-center gap-4 shadow-lg cursor-pointer" onClick={() => setActiveDoc('OLevel_Result_JohnDoe.pdf')}>
                  <div className="w-10 h-10 rounded-lg bg-[#722f37]/20 flex items-center justify-center text-[#ffb2b8]">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">O'Level Result</p>
                    <p className="text-[11px] text-[#ffb2b8] flex items-center gap-1">Verification Required</p>
                  </div>
                  <button className="bg-[#722f37] text-white px-3 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider hover:bg-[#8B3A42] transition-colors">
                    Verify
                  </button>
                </div>

                {/* Pending Item */}
                <div className="p-4 rounded-lg bg-[#171f33] border border-[#2d3449] flex items-center gap-4 opacity-70 hover:opacity-100 transition-all cursor-pointer">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined">person_pin</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">Birth Certificate</p>
                    <p className="text-[11px] text-slate-500">Pending Review</p>
                  </div>
                  <button className="text-[#94a3b8] hover:text-white">
                    <span className="material-symbols-outlined text-[20px]">file_open</span>
                  </button>
                </div>

                {/* Placeholder */}
                <div className="p-4 rounded-lg border border-dashed border-slate-700 flex items-center justify-center gap-3 text-slate-600 italic text-[12px] cursor-pointer hover:bg-slate-800/50">
                  <span className="material-symbols-outlined text-[16px]">add_circle</span>
                  Upload Supplemental Document
                </div>
              </div>
            </div>

            {/* Right: Document Viewer */}
            <div className="lg:col-span-8 bg-[#1e293b] border border-[#2d3449] rounded-xl flex flex-col overflow-hidden relative">
              <div className="p-3 border-b border-[#2d3449] flex justify-between items-center bg-[#222a3d]/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#ffb2b8]">file_present</span>
                  <span className="text-xs font-semibold text-white uppercase tracking-wider">Preview: {activeDoc}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 rounded hover:bg-[#2d3449] text-[#94a3b8]" title="Zoom In">
                    <span className="material-symbols-outlined text-[20px]">zoom_in</span>
                  </button>
                  <button className="p-1.5 rounded hover:bg-[#2d3449] text-[#94a3b8]" title="Zoom Out">
                    <span className="material-symbols-outlined text-[20px]">zoom_out</span>
                  </button>
                  <div className="w-px h-4 bg-[#2d3449] mx-1"></div>
                  <button className="p-1.5 rounded hover:bg-[#2d3449] text-[#94a3b8]">
                    <span className="material-symbols-outlined text-[20px]">download</span>
                  </button>
                  <button className="p-1.5 rounded hover:bg-[#2d3449] text-[#94a3b8]">
                    <span className="material-symbols-outlined text-[20px]">print</span>
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#060e20] overflow-auto custom-scrollbar flex justify-center items-start p-8 relative">
                {/* Fake Document Rendering */}
                <div className="bg-white shadow-2xl w-full max-w-[600px] p-12 min-h-[842px] text-slate-900 font-serif border border-slate-200 transform hover:scale-[1.01] transition-transform duration-300">
                  <div className="text-center mb-10 border-b-2 border-slate-900 pb-6">
                    <h5 className="text-2xl font-bold uppercase tracking-widest mb-1">Ministry of Education</h5>
                    <p className="text-xs italic uppercase tracking-tighter">Official Certification of Academic Achievement</p>
                  </div>
                  <div className="space-y-6 text-sm">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="font-bold">Candidate Name:</span>
                      <span>JOHN DOE</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span className="font-bold">Exam Date:</span>
                      <span>JUNE 2024</span>
                    </div>
                    <div className="pt-6">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b-2 border-slate-900">
                            <th className="py-2">Subject</th>
                            <th className="py-2 text-right">Grade</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr><td className="py-2">Mathematics</td><td className="py-2 text-right font-bold">A1</td></tr>
                          <tr><td className="py-2">English Language</td><td className="py-2 text-right font-bold">B2</td></tr>
                          <tr><td className="py-2">Biology</td><td className="py-2 text-right font-bold">A1</td></tr>
                          <tr><td className="py-2">Chemistry</td><td className="py-2 text-right font-bold">B3</td></tr>
                          <tr><td className="py-2">Physics</td><td className="py-2 text-right font-bold">C4</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="pt-16 flex justify-between items-end">
                      <div className="text-center">
                        <div className="h-px w-32 bg-slate-400 mb-2"></div>
                        <p className="text-[10px] uppercase">Registrar's Signature</p>
                      </div>
                      <div className="w-16 h-16 border-4 border-blue-900 rounded-full flex items-center justify-center opacity-40 -rotate-12">
                        <span className="text-[8px] font-bold text-center leading-tight">OFFICIAL<br/>STAMP</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Decision Section (Footer Area) */}
          <section className="bg-[#1e293b] border border-[#2d3449] rounded-xl p-8 shadow-xl">
            <div className="flex flex-col xl:flex-row gap-8 items-start">
              <div className="flex-1 w-full">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 block" htmlFor="verification-notes">Verification Notes & Internal Remarks</label>
                <textarea 
                  className="w-full bg-[#0b1326] border border-slate-700 rounded-lg text-[#dae2fd] p-4 focus:border-[#722f37] focus:ring-2 focus:ring-[#722f37]/20 outline-none transition-all placeholder:text-slate-600" 
                  id="verification-notes" 
                  placeholder="Type here to record observations, missing criteria, or specific strengths of this candidate's documentation..." 
                  rows={4}
                />
              </div>
              <div className="xl:w-[400px] w-full flex flex-col gap-4">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Final Action</label>
                <button onClick={handleRecommend} disabled={!selectedApp} className="group w-full py-4 bg-[#722f37] text-white rounded-lg font-bold shadow-lg shadow-[#722f37]/10 hover:bg-[#8B3A42] transition-all flex items-center justify-center gap-3 disabled:opacity-50">
                  <span className="material-symbols-outlined text-[24px]">verified</span>
                  Recommend for Admission
                </button>
                <div className="flex gap-4">
                  <button className="flex-1 py-3 border border-slate-700 text-white rounded-lg font-semibold hover:bg-[#2d3449] transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-[#ffb2b8]">flag</span>
                    Flag Application
                  </button>
                  <button className="flex-1 py-3 border border-[#ffb4ab]/50 text-[#ffb4ab] rounded-lg font-semibold hover:bg-[#ffb4ab]/10 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-[20px]">block</span>
                    Reject
                  </button>
                </div>
                <p className="text-[11px] text-slate-500 text-center italic mt-2">
                  Action will be logged and forwarded to the Admissions Board for final approval.
                </p>
              </div>
            </div>
          </section>

        </div>
        
        {/* Footer Spacing */}
        <footer className="h-20 flex items-center justify-center text-slate-600 text-xs font-semibold uppercase tracking-wider border-t border-[#2d3449]/30 mt-auto">
          © 2026 Remington College Medical Admissions. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
