'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ROUTES } from '@/app/config/routes';
import { API } from '@/app/config/api';
import { apiClient } from '@/app/lib/api-client';


export default function AdmissionsBoardPanel() {
  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: applicationsData, isLoading } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.BASE);
      return res.data?.data || [];
    }
  });

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Map API data to the required structure
  const candidates = (applicationsData || []).map((app: any) => ({
    id: app.applicationNumber || app.id,
    initials: app.applicant?.firstName?.[0] + '' + app.applicant?.lastName?.[0] || 'NA',
    name: `${app.applicant?.firstName} ${app.applicant?.lastName}`.trim() || 'Unknown Applicant',
    email: app.applicant?.email || 'No email',
    prog: app.program?.name || 'Unassigned',
    score: app.aggregateScore || 'N/A',
    verified: app.status === 'RECOMMENDED' || app.status === 'APPROVED',
    recommended: app.status === 'RECOMMENDED' || app.status === 'APPROVED',
    rejected: app.status === 'REJECTED'
  }));

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(new Set(candidates.map((c: any) => c.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelect = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  return (
    <div className="font-sans text-sm overflow-hidden h-screen flex bg-[#0b1326] text-[#dae2fd]">
      
      {/* SideNavBar */}
      <aside className="bg-[#1e293b] h-screen w-[280px] fixed left-0 top-0 border-r border-[#2d3449] flex flex-col py-8 z-50">
        <div className="px-6 mb-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#722f37] flex items-center justify-center rounded-lg border border-[#ffb2b8]/20">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-[#ffb2b8]">Remington Health</h2>
            <p className="text-xs text-[#94a3b8] uppercase tracking-widest">Admin Portal</p>
          </div>
        </div>
        <nav className="flex-1 flex flex-col px-3 space-y-1">
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-3 px-4 py-3 rounded text-[#94a3b8] hover:text-white hover:bg-[#222a3d] transition-all duration-200 ease-in-out active:scale-95 group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">dashboard</span>
            <span className="text-xs font-semibold">Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center gap-3 px-4 py-3 rounded text-[#94a3b8] hover:text-white hover:bg-[#222a3d] transition-all duration-200 ease-in-out active:scale-95 group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">description</span>
            <span className="text-xs font-semibold">Applications</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-3 px-4 py-3 rounded text-[#94a3b8] hover:text-white hover:bg-[#222a3d] transition-all duration-200 ease-in-out active:scale-95 group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">edit_note</span>
            <span className="text-xs font-semibold">Score Entry</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.BOARD_PANEL} className="flex items-center gap-3 px-4 py-3 rounded border-l-4 border-[#ffb2b8] bg-[#ffb2b8]/10 text-[#ffb2b8] font-bold transition-all duration-200 ease-in-out active:scale-95">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
            <span className="text-xs font-semibold">Admissions Board</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-3 px-4 py-3 rounded text-[#94a3b8] hover:text-white hover:bg-[#222a3d] transition-all duration-200 ease-in-out active:scale-95 group">
            <span className="material-symbols-outlined group-hover:text-[#ffb2b8]">settings</span>
            <span className="text-xs font-semibold">Settings</span>
          </Link>
        </nav>
        <div className="px-3 pt-6 border-t border-[#2d3449]">
          <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-3 px-4 py-3 rounded text-[#94a3b8] hover:text-[#ffb4ab] transition-all duration-200 ease-in-out active:scale-95 group">
            <span className="material-symbols-outlined group-hover:text-[#ffb4ab]">logout</span>
            <span className="text-xs font-semibold">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Shell */}
      <main className="ml-[280px] flex flex-col h-screen overflow-hidden relative w-full">
        
        {/* TopAppBar */}
        <header className="w-full h-16 bg-[#0b1326] border-b border-[#2d3449] flex justify-between items-center px-12 z-40">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-[#ffb2b8]">Remington College Portal</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group cursor-pointer">
              <span className="material-symbols-outlined text-[#d8c1c2] hover:text-[#ffb2b8] transition-colors">notifications</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ffb2b8] rounded-full border border-[#0b1326]"></span>
            </div>
            <span className="material-symbols-outlined text-[#d8c1c2] hover:text-[#ffb2b8] cursor-pointer transition-colors">help</span>
            <div className="flex items-center gap-3 pl-6 border-l border-[#2d3449] cursor-pointer group">
              <div className="text-right">
                <p className="text-xs font-semibold text-white group-hover:text-[#ffb2b8] transition-colors">{user?.firstName || 'Dr. Sarah Remington'}</p>
                <p className="text-[10px] uppercase tracking-tighter text-[#94a3b8]">Chief of Admissions</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-[#2d3449] group-hover:border-[#ffb2b8] transition-all bg-[#171f33] flex items-center justify-center">
                 <span className="material-symbols-outlined text-[#ffb2b8]">account_circle</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area Scrollable */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#060e20]">
          
          {/* Page Header */}
          <div className="px-12 pt-8 pb-4 flex justify-between items-end">
            <div>
              <nav className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8]">Portal</span>
                <span className="material-symbols-outlined text-xs text-[#94a3b8]">chevron_right</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#ffb2b8]">Board Decisions</span>
              </nav>
              <h1 className="text-[32px] font-bold text-white">Admission Decision Panel <span className="text-[#94a3b8] font-light">2026/2027 Cycle</span></h1>
              <p className="text-[#94a3b8] text-sm flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-[#92d6a4]"></span>
                Last updated: 2 mins ago
              </p>
            </div>
            <button className="flex items-center gap-2 bg-[#1e293b] border border-[#2d3449] px-4 py-2 text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#222a3d] transition-colors active:scale-95 group">
              <span className="material-symbols-outlined text-sm group-hover:rotate-180 transition-transform duration-500">refresh</span>
              Refresh Data
            </button>
          </div>

          {/* Filter & Bulk Actions Bar */}
          <div className="px-12 mb-4">
            <div className="bg-[#1e293b] border border-[#2d3449] p-4 flex flex-wrap items-center gap-6 shadow-sm">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Programme</label>
                <div className="relative">
                  <select className="bg-[#060e20] border border-[#2d3449] text-white text-sm px-4 py-2 pr-10 appearance-none focus:ring-1 focus:ring-[#722f37] outline-none min-w-[180px]">
                    <option>All Programmes</option>
                    <option>Nursing Science</option>
                    <option>Medicine & Surgery</option>
                    <option>Pharmacy</option>
                    <option>Medical Laboratory</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#94a3b8]">expand_more</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Decision Status</label>
                <div className="relative">
                  <select className="bg-[#060e20] border border-[#2d3449] text-white text-sm px-4 py-2 pr-10 appearance-none focus:ring-1 focus:ring-[#722f37] outline-none min-w-[180px]">
                    <option>Pending Approval</option>
                    <option>Recommended</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#94a3b8]">filter_list</span>
                </div>
              </div>
              <div className="flex flex-col gap-1 flex-1 max-w-xs">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Score Range (70-100)</label>
                  <span className="text-[#ffb2b8] font-mono text-xs font-bold">75+ min</span>
                </div>
                <div className="pt-2">
                  <input className="w-full appearance-none h-1 bg-[#2d3449] rounded outline-none" max="100" min="0" type="range" defaultValue="70"/>
                </div>
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Search Candidate</label>
                <div className="relative">
                  <input className="w-full bg-[#060e20] border border-[#2d3449] text-white text-sm px-4 py-2 pl-10 focus:ring-1 focus:ring-[#722f37] focus:border-[#722f37] outline-none placeholder:text-slate-600" placeholder="ID, Name or Email..." type="text"/>
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8] text-sm">search</span>
                </div>
              </div>
            </div>
          </div>

          {/* Candidates Table */}
          <div className="px-12 pb-8 mb-24">
            <div className="bg-[#1e293b] border border-[#2d3449] overflow-hidden rounded-lg">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#222a3d] border-b border-[#2d3449]">
                    <th className="p-4 w-12">
                      <input 
                        className="w-4 h-4 rounded-sm bg-[#060e20] border-[#2d3449] text-[#722f37] focus:ring-[#ffb2b8]/20 cursor-pointer" 
                        type="checkbox"
                        checked={selectedIds.size === candidates.length && candidates.length > 0}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Candidate ID</th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Candidate Name</th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Programme</th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Aggregate Score</th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Verification</th>
                    <th className="p-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Board Recommendation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222a3d]">
                  {candidates.map((c, i) => (
                    <tr key={i} className="hover:bg-[#171f33] transition-colors group">
                      <td className="p-4">
                        <input 
                          className="w-4 h-4 rounded-sm bg-[#060e20] border-[#2d3449] text-[#722f37] focus:ring-[#ffb2b8]/20 cursor-pointer" 
                          type="checkbox"
                          checked={selectedIds.has(c.id)}
                          onChange={() => handleSelect(c.id)}
                        />
                      </td>
                      <td className="p-4 font-mono text-sm text-[#94a3b8]">{c.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${
                            c.verified && c.recommended ? 'bg-[#722f37] text-white border border-[#ffb2b8]/20' : 
                            c.rejected ? 'bg-[#ffb4ab]/10 text-[#ffb4ab] border border-[#ffb4ab]/20' : 
                            'bg-[#2d3449] text-[#94a3b8] border border-[#2d3449]'
                          }`}>{c.initials}</div>
                          <div>
                            <p className="font-medium text-white leading-none mb-1">{c.name}</p>
                            <p className="text-[11px] text-[#94a3b8]">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 bg-[#2d3449] text-[11px] font-bold uppercase rounded border border-[#2d3449] text-[#94a3b8]">{c.prog}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-lg font-bold ${c.recommended ? 'text-[#ffb2b8]' : 'text-white'}`}>{c.score}</span>
                          {c.recommended && <span className="material-symbols-outlined text-[#ffb2b8] text-sm" title="Top 1% Percentile">verified</span>}
                        </div>
                      </td>
                      <td className="p-4">
                        {c.verified ? (
                          <div className="flex items-center gap-1.5 text-[#92d6a4]">
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            <span className="text-xs font-semibold">Fully Verified</span>
                          </div>
                        ) : c.rejected ? (
                          <div className="flex items-center gap-1.5 text-[#ffb4ab]">
                            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                            <span className="text-xs font-semibold">Document Mismatch</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-[#d8c1c2]">
                            <span className="material-symbols-outlined text-sm">pending</span>
                            <span className="text-xs font-semibold">Verification Pending</span>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        {c.recommended ? (
                          <div className="flex items-center gap-2 bg-[#04502a]/20 border border-[#04502a]/30 px-3 py-1.5 rounded-full w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#92d6a4]"></span>
                            <span className="text-xs font-bold text-[#92d6a4]">Recommended for Admission</span>
                          </div>
                        ) : c.rejected ? (
                          <div className="flex items-center gap-2 bg-[#93000a]/20 border border-[#93000a]/30 px-3 py-1.5 rounded-full w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ffb4ab]"></span>
                            <span className="text-xs font-bold text-[#ffdad6]">Rejected: Requirement Unmet</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 bg-[#3c4a5e]/20 border border-[#3c4a5e]/30 px-3 py-1.5 rounded-full w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#b9c7e0]"></span>
                            <span className="text-xs font-bold text-[#abb9d2]">Under Board Review</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-4 bg-[#131b2e] flex justify-between items-center border-t border-[#2d3449]">
                <p className="text-xs text-[#94a3b8]">Showing <span className="text-white font-bold">1-4</span> of <span className="text-white font-bold">248</span> candidates for current filters.</p>
                <div className="flex items-center gap-2">
                  <button className="w-8 h-8 flex items-center justify-center border border-[#2d3449] hover:bg-[#222a3d] text-[#94a3b8] transition-colors"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
                  <button className="w-8 h-8 flex items-center justify-center border border-[#ffb2b8] text-[#ffb2b8] bg-[#ffb2b8]/10 font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center border border-[#2d3449] hover:bg-[#222a3d] text-[#94a3b8] transition-colors font-bold text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center border border-[#2d3449] hover:bg-[#222a3d] text-[#94a3b8] transition-colors font-bold text-xs">3</button>
                  <span className="text-[#94a3b8] px-1">...</span>
                  <button className="w-8 h-8 flex items-center justify-center border border-[#2d3449] hover:bg-[#222a3d] text-[#94a3b8] transition-colors font-bold text-xs">62</button>
                  <button className="w-8 h-8 flex items-center justify-center border border-[#2d3449] hover:bg-[#222a3d] text-[#94a3b8] transition-colors"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className={`fixed bottom-0 left-[280px] right-0 bg-[#1e293b] border-t-2 border-[#722f37] p-6 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] z-50 transition-all duration-300 ${selectedIds.size > 0 ? 'transform translate-y-0 opacity-100' : 'transform translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="max-w-[1440px] mx-auto flex items-end gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-[#ffb2b8] text-[#3c0610] font-bold px-2 py-0.5 rounded-full text-xs">{selectedIds.size}</span>
                <h4 className="text-white text-xl font-semibold">Candidates Selected for Action</h4>
              </div>
              <div className="relative">
                <label className="absolute -top-2 left-4 px-2 bg-[#1e293b] text-[10px] font-bold text-[#94a3b8] uppercase tracking-widest">Decision Remarks/Notes</label>
                <textarea className="w-full bg-[#060e20] border border-[#2d3449] text-white p-4 pt-5 h-20 outline-none focus:ring-1 focus:ring-[#722f37] resize-none custom-scrollbar text-sm placeholder:text-slate-600" placeholder="Provide justification for bulk admission decision here..."></textarea>
              </div>
            </div>
            <div className="flex flex-col gap-3 min-w-[240px]">
              <button 
                onClick={() => setSelectedIds(new Set())}
                className="w-full bg-[#722f37] hover:bg-[#8B3A42] text-white py-3 font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 group"
              >
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Approve Admission
              </button>
              <button 
                onClick={() => setSelectedIds(new Set())}
                className="w-full bg-[#2d3449] hover:bg-[#ffb4ab]/10 hover:text-[#ffb4ab] hover:border-[#ffb4ab] border border-transparent text-[#94a3b8] py-3 font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-sm">cancel</span>
                Decline Admission
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
