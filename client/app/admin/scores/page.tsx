'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function ScoreEntryApproval() {
  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const [searchTerm, setSearchTerm] = useState('');

  const { data: applications = [], isLoading: isLoadingApps, refetch } = useQuery({
    queryKey: ['applications', 'scores'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.BASE);
      return res.data;
    }
  });

  const candidates = applications.map((app: any) => ({
    id: app.id,
    initials: app.applicantId?.substring(0, 2).toUpperCase() || 'UN',
    name: `Applicant ${app.applicantId?.substring(0, 5)}`,
    prog: `Program ${app.programId?.substring(0, 5)}`,
    score: app.score?.toString() || '',
    status: app.status === 'SUBMITTED' ? 'Pending Entry' : (app.status === 'SCORED' ? 'Awaiting' : 'Approved'),
    statusClass: app.status === 'SUBMITTED' ? 'bg-[#2d3449] text-text-secondary border border-surface-variant' : (app.status === 'SCORED' ? 'bg-[#3c4a5e] text-secondary' : 'bg-tertiary/20 text-tertiary'),
    icon: app.status === 'SUBMITTED' ? 'hidden' : (app.status === 'SCORED' ? 'animate-pulse bg-secondary' : 'hidden')
  }));

  const handleScoreSubmit = async (appId: string, newScore: number) => {
    try {
      await apiClient.post(API.APPLICATIONS.SCORE(appId), { score: newScore });
      alert('Score submitted successfully!');
      refetch();
    } catch (err) {
      console.error(err);
      alert('Failed to submit score');
    }
  };

  const filtered = candidates.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="font-sans text-sm overflow-hidden h-screen flex bg-[#0b1326] text-[#dae2fd]">
      
      {/* SideNavBar */}
      <aside className="bg-[#171f33] h-screen w-[280px] fixed left-0 top-0 border-r border-surface-variant shadow-sm flex flex-col py-8 z-50">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#722f37] flex items-center justify-center rounded-lg shadow-lg">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white leading-tight">Remington Admin</h1>
              <p className="text-xs text-[#94a3b8] uppercase tracking-widest font-semibold">Admissions Portal</p>
            </div>
          </div>
        </div>
        <div className="px-4 mb-4">
          <button className="w-full bg-[#722f37] hover:bg-[#8B3A42] border-t border-white/10 text-white py-3 rounded flex items-center justify-center gap-2 font-semibold transition-all">
            <span className="material-symbols-outlined text-sm">add</span>
            <span>New Application</span>
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-4 px-4 py-3 text-[#d8c1c2] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center gap-4 px-4 py-3 text-[#d8c1c2] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">description</span>
            <span>Applications</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-4 px-4 py-3 border-l-4 border-[#ffb2b8] bg-[#ffb2b8]/10 text-[#ffb2b8] font-bold">
            <span className="material-symbols-outlined">edit_square</span>
            <span>Score Entry</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.BOARD_PANEL} className="flex items-center gap-4 px-4 py-3 text-[#d8c1c2] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">group</span>
            <span>Admissions Board</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-4 px-4 py-3 text-[#d8c1c2] hover:bg-[#222a3d] transition-colors mt-auto">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </Link>
        </nav>
        <div className="mt-auto px-4 pt-6 border-t border-[#2d3449]">
          <div className="flex items-center gap-3 p-2 bg-[#222a3d] rounded-lg">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#2d3449] bg-[#171f33] flex items-center justify-center">
               <span className="material-symbols-outlined text-[#ffb2b8]">account_circle</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user?.firstName || 'Admin User'}</p>
              <p className="text-[10px] text-[#94a3b8] uppercase">Registrar's Office</p>
            </div>
            <Link href={ROUTES.AUTH.LOGIN} className="ml-auto text-[#94a3b8] hover:text-[#ffb4ab]">
              <span className="material-symbols-outlined text-sm">logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-[280px] flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* TopAppBar */}
        <header className="bg-[#0b1326]/80 backdrop-blur-md fixed top-0 right-0 w-[calc(100%-280px)] h-16 border-b border-[#2d3449] flex justify-between items-center px-8 z-40">
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-white leading-none">Remington Admissions</h2>
            <span className="text-xs text-[#94a3b8] mt-1">Batch #REM-BATCH-004 Control Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8] text-sm">search</span>
              <input 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-[#131b2e] border border-[#2d3449] rounded-full pl-10 pr-4 py-1.5 text-sm w-64 focus:border-[#ffb2b8] focus:ring-0 transition-all text-[#dae2fd] placeholder:text-slate-600 outline-none" 
                placeholder="Search candidates..." 
                type="text"
              />
            </div>
            <button className="p-2 text-[#d8c1c2] hover:text-white transition-colors cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-[#d8c1c2] hover:text-white transition-colors cursor-pointer">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
          </div>
        </header>

        {/* Scrollable Canvas */}
        <div className="mt-16 p-8 overflow-y-auto flex-1 custom-scrollbar w-full max-w-[1600px] mx-auto">
          
          {/* Batch Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#1e293b] border border-[#334155] hover:border-[#722f37] transition-all p-6 rounded-xl">
              <p className="text-xs font-semibold text-[#94a3b8] uppercase mb-2">Total Students</p>
              <div className="flex items-end justify-between">
                <span className="text-[32px] font-bold text-white leading-none">50</span>
                <span className="material-symbols-outlined text-[#94a3b8]">groups</span>
              </div>
            </div>
            <div className="bg-[#1e293b] border border-[#334155] hover:border-[#722f37] border-l-4 border-l-[#92d6a4] transition-all p-6 rounded-xl">
              <p className="text-xs font-semibold text-[#94a3b8] uppercase mb-2">Entered</p>
              <div className="flex items-end justify-between">
                <span className="text-[32px] font-bold text-white leading-none">48</span>
                <span className="material-symbols-outlined text-[#92d6a4]">check_circle</span>
              </div>
            </div>
            <div className="bg-[#1e293b] border border-[#334155] hover:border-[#722f37] transition-all p-6 rounded-xl">
              <p className="text-xs font-semibold text-[#94a3b8] uppercase mb-2">Pending Entry</p>
              <div className="flex items-end justify-between">
                <span className="text-[32px] font-bold text-white leading-none">2</span>
                <span className="material-symbols-outlined text-[#b9c7e0]">pending_actions</span>
              </div>
            </div>
            <div className="bg-[#1e293b] border border-[#334155] hover:border-[#722f37] border-l-4 border-l-[#ffb2b8] transition-all p-6 rounded-xl">
              <p className="text-xs font-semibold text-[#94a3b8] uppercase mb-2">Awaiting Approval</p>
              <div className="flex items-end justify-between">
                <span className="text-[32px] font-bold text-white leading-none">48</span>
                <span className="material-symbols-outlined text-[#ffb2b8]">verified_user</span>
              </div>
            </div>
          </div>

          {/* Approver Banner */}
          <div className="bg-[#1e293b] border border-[#2d3449] rounded-xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#ffb2b8]/20 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffb2b8] text-3xl">warning</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Action Required</h3>
                <p className="text-[#94a3b8]">Awaiting Approval: <span className="text-[#ffb2b8] font-bold">48 Scores</span> in current batch.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2.5 bg-[#2d3449] border border-[#334155] text-white font-semibold rounded hover:bg-[#31394d] transition-colors">
                Reject Batch for Correction
              </button>
              <button className="px-6 py-2.5 bg-[#722f37] text-white font-semibold rounded shadow-lg transition-transform active:scale-95 hover:bg-[#8B3A42]">
                Batch Approve & Publish Scores
              </button>
            </div>
          </div>

          {/* Scores Table */}
          <div className="bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden mb-8">
            <div className="p-6 border-b border-[#2d3449] flex justify-between items-center bg-[#131b2e]">
              <h4 className="text-xl font-bold text-white">Batch #REM-BATCH-004 Candidates</h4>
              <div className="flex gap-2">
                <button className="p-2 border border-[#2d3449] rounded hover:bg-[#222a3d] text-[#94a3b8]">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button className="p-2 border border-[#2d3449] rounded hover:bg-[#222a3d] text-[#94a3b8]">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#222a3d] text-[#94a3b8] text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Candidate ID</th>
                    <th className="px-6 py-4 font-semibold">Candidate Name</th>
                    <th className="px-6 py-4 font-semibold">Applied Programme</th>
                    <th className="px-6 py-4 font-semibold">Entrance Exam Score</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2d3449]">
                  {isLoadingApps ? (
                    <tr><td colSpan={6} className="px-6 py-4 text-center text-[#94a3b8]">Loading candidates...</td></tr>
                  ) : filtered.length === 0 ? (
                    <tr><td colSpan={6} className="px-6 py-4 text-center text-[#94a3b8]">No candidates found</td></tr>
                  ) : filtered.map((c: any, i: number) => (
                    <tr key={i} className="hover:bg-[#131b2e] transition-colors group">
                      <td className="px-6 py-4 font-mono text-sm text-[#94a3b8]">{c.id.substring(0, 8)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#2d3449] flex items-center justify-center text-xs font-bold text-white">{c.initials}</div>
                          <span className="font-semibold text-white">{c.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#94a3b8]">{c.prog}</td>
                      <td className="px-6 py-4">
                        {c.score ? (
                          c.status === 'Approved' ? (
                            <span className="w-16 inline-block text-center font-bold text-[#92d6a4]">{c.score}</span>
                          ) : (
                            <input id={`score-${c.id}`} className="w-16 bg-[#2d3449] border border-[#334155] rounded px-2 py-1 text-center font-bold text-white focus:border-[#ffb2b8] outline-none" type="text" defaultValue={c.score}/>
                          )
                        ) : (
                          <input id={`score-${c.id}`} className="w-16 bg-[#060e20] border border-[#2d3449] rounded px-2 py-1 text-center font-bold text-white italic placeholder:text-slate-600 outline-none" placeholder="--" type="text"/>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${c.statusClass}`}>
                          {c.icon !== 'hidden' && <span className={`w-1.5 h-1.5 rounded-full ${c.icon}`}></span>}
                          {c.status === 'Awaiting' ? 'Entered - Awaiting Approval' : c.status === 'Pending Entry' ? 'Pending Entry' : 'Approved & Published'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {c.status === 'Awaiting' && <button className="text-[#ffb2b8] hover:underline text-sm font-bold" onClick={() => handleScoreSubmit(c.id, parseInt((document.getElementById(`score-${c.id}`) as HTMLInputElement)?.value || '0', 10))}>Update Score</button>}
                        {c.status === 'Pending Entry' && <button className="text-[#94a3b8] hover:text-white text-sm font-bold" onClick={() => handleScoreSubmit(c.id, parseInt((document.getElementById(`score-${c.id}`) as HTMLInputElement)?.value || '0', 10))}>Add Score</button>}
                        {c.status === 'Approved' && <span className="material-symbols-outlined text-[#92d6a4]">verified</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-[#131b2e] border-t border-[#2d3449] flex justify-between items-center text-sm text-[#94a3b8]">
              <span>Showing 1-{filtered.length} of 50 candidates</span>
              <div className="flex gap-2">
                <button className="p-1 px-3 border border-[#2d3449] rounded disabled:opacity-50" disabled>Previous</button>
                <button className="p-1 px-3 border border-[#2d3449] rounded hover:bg-[#222a3d]">Next</button>
              </div>
            </div>
          </div>

          {/* Audit Log / Info Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-[#1e293b] border border-[#334155] hover:border-[#722f37] transition-all rounded-xl p-6">
              <h5 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ffb2b8]">history</span>
                Batch Activity Log
              </h5>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-[#ffb2b8] mt-2"></div>
                    <div className="w-px h-full bg-[#2d3449]"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Batch #REM-BATCH-004 Locked for Review</p>
                    <p className="text-xs text-[#94a3b8]">10 minutes ago • Registrar Admin</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-[#92d6a4] mt-2"></div>
                    <div className="w-px h-full bg-[#2d3449]"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">48 Scores Imported from Excel</p>
                    <p className="text-xs text-[#94a3b8]">2 hours ago • Automated Service</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-[#b9c7e0] mt-2"></div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Batch Created</p>
                    <p className="text-xs text-[#94a3b8]">Oct 24, 2023 • System Core</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#722f37]/5 border border-[#334155] hover:border-[#722f37] transition-all rounded-xl p-6">
              <h5 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#ffb2b8]">shield</span>
                Security Protocol
              </h5>
              <p className="text-sm text-[#94a3b8] leading-relaxed mb-4">
                This batch is currently under high-security surveillance. All manual score entries are timestamped and linked to your biometric-verified session.
              </p>
              <div className="p-3 bg-[#171f33] rounded border border-[#ffb2b8]/20 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#ffb2b8]">lock</span>
                <div className="text-[10px] uppercase font-bold text-[#ffb2b8] tracking-widest">Session Encrypted</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
