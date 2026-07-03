'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function AdmissionsCohortManagement() {
  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: windows = [], isLoading: isLoadingWindows } = useQuery({
    queryKey: ['academic', 'windows'],
    queryFn: async () => {
      const res = await apiClient.get(API.ACADEMIC.WINDOWS);
      return res.data;
    }
  });

  const { data: programs = [], isLoading: isLoadingPrograms } = useQuery({
    queryKey: ['academic', 'programs'],
    queryFn: async () => {
      const res = await apiClient.get(API.ACADEMIC.PROGRAMS);
      return res.data;
    }
  });

  const mappedWindows = windows.map((w: any) => {
    const isPast = new Date(w.endDate) < new Date();
    const isActive = w.isActive && !isPast;
    return {
      id: w.id,
      title: w.title || `${w.session} ${w.academicYear}`,
      subtitle: w.session,
      start: new Date(w.startDate).toLocaleDateString(),
      end: new Date(w.endDate).toLocaleDateString(),
      status: isActive ? 'Active' : (isPast ? 'Closed' : 'Inactive'),
      statusColor: isActive ? 'text-[#10b981]' : 'text-[#b9c7e0]'
    };
  });

  const mappedPrograms = programs.map((p: any) => ({
    title: `${p.name} (${p.degreeType || 'B.Sc'})`,
    tags: [
      { text: '5 SSCE Credits', color: 'bg-[#2d3449] text-[#e0bfbf]' },
      { text: 'Cutoff Set', color: 'bg-[#2d3449] text-[#e0bfbf]' }
    ]
  }));

  return (
    <div className="font-sans text-sm overflow-x-hidden h-screen flex bg-[#0b1326] text-[#dae2fd]">
      
      {/* SideNavBar */}
      <aside className="w-[280px] h-full fixed left-0 top-0 bg-[#131b2e] flex flex-col py-6 shadow-sm border-r border-[#334155] z-50">
        <div className="px-6 mb-10 flex items-center gap-4">
          <div className="w-10 h-10 bg-[#800020] flex items-center justify-center rounded-lg">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-[#dae2fd] leading-none">Admissions Portal</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#b9c7e0] font-bold mt-1">Registrar Office</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          <Link href={ROUTES.ADMINISTRATION.ACADEMIC_STRUCTURE_MANAGEMENT} className="flex items-center gap-3 px-6 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">school</span>
            <span className="text-xs font-semibold tracking-wider">Faculties</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-6 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">domain</span>
            <span className="text-xs font-semibold tracking-wider">Departments</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-6 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">account_tree</span>
            <span className="text-xs font-semibold tracking-wider">Programs</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMISSIONS_COHORT_MANAGEMENT} className="flex items-center gap-3 px-6 py-3 text-[#ffb3b5] border-l-4 border-[#ffb3b5] bg-[#800020]/10 transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
            <span className="text-xs font-semibold tracking-wider">Cohort Management</span>
          </Link>
        </nav>
        <div className="px-4 mt-auto">
          <button className="w-full py-3 bg-[#800020] hover:bg-[#af2b3e] text-white text-xs font-bold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm">add</span>
            New Cohort
          </button>
          <div className="mt-6 border-t border-[#334155] pt-4">
            <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-3 px-2 py-3 text-[#b9c7e0] hover:text-[#ffb4ab] transition-colors rounded">
              <span className="material-symbols-outlined">logout</span>
              <span className="text-xs font-semibold">Logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* TopNavBar */}
      <header className="fixed top-0 right-0 w-[calc(100%-280px)] h-16 bg-[#0b1326] flex justify-between items-center px-8 border-b border-[#334155] z-40">
        <div className="flex items-center gap-8 w-1/2">
          <h2 className="text-2xl font-bold text-[#dae2fd] whitespace-nowrap">Admissions Dashboard</h2>
          <div className="relative w-full max-w-md group">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#b9c7e0] text-lg transition-transform group-focus-within:scale-110">search</span>
            <input className="w-full bg-[#131b2e] border border-[#334155] rounded-lg pl-10 pr-4 py-2 text-sm text-[#dae2fd] placeholder:text-[#a78a8a] focus:outline-none focus:border-[#800020] transition-all" placeholder="Search cohorts, programs, or students..." type="text"/>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-[#b9c7e0]">
            <button className="hover:text-[#ffb3b5] transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-[#800020] rounded-full border border-[#0b1326]"></span>
            </button>
            <button className="hover:text-[#ffb3b5] transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
          <div className="h-8 w-[1px] bg-[#334155] mx-2"></div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-[#dae2fd] leading-tight">{user?.firstName || 'Admin User'}</p>
              <p className="text-[11px] text-[#b9c7e0] leading-tight">Registrar Office</p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#800020] overflow-hidden bg-[#171f33] flex items-center justify-center">
              <span className="material-symbols-outlined text-[#ffb3b5]">account_circle</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="ml-[280px] pt-24 px-8 pb-12 min-h-screen w-full overflow-y-auto custom-scrollbar">
        
        {/* Header Section */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <nav className="flex items-center gap-2 text-xs font-semibold text-[#b9c7e0] mb-2 uppercase tracking-wider">
              <span>Admin</span>
              <span className="material-symbols-outlined text-[12px]">chevron_right</span>
              <span className="text-[#800020]">Cohort Management</span>
            </nav>
            <h1 className="text-[30px] font-bold text-[#dae2fd] tracking-tight leading-none">Admissions Cohort Management</h1>
            <p className="text-base text-[#b9c7e0] mt-2">Configure and monitor upcoming enrollment windows and academic program prerequisites.</p>
          </div>
          <button className="flex items-center gap-2 bg-[#800020] hover:bg-[#af2b3e] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#800020]/20 transition-all active:scale-95">
            <span className="material-symbols-outlined">add_circle</span>
            Create New Cohort
          </button>
        </div>

        {/* Stats Grid (Window Status) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl flex flex-col gap-2 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#800020] opacity-50"></div>
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-[#b9c7e0] uppercase tracking-wider">Current Window</span>
              <span className="material-symbols-outlined text-[#800020]">calendar_today</span>
            </div>
            <p className="text-2xl font-bold text-[#dae2fd]">Fall 2024</p>
            <div className="flex items-center gap-1 text-[11px] text-[#10b981] font-bold">
              <span className="material-symbols-outlined text-xs">arrow_upward</span>
              Standard Cycle
            </div>
          </div>
          <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-[#b9c7e0] uppercase tracking-wider">Days Remaining</span>
              <span className="material-symbols-outlined text-[#f59e0b]">hourglass_empty</span>
            </div>
            <p className="text-2xl font-bold text-[#dae2fd]">45</p>
            <div className="w-full bg-[#171f33] h-1 rounded-full overflow-hidden mt-1">
              <div className="bg-[#f59e0b] h-full w-2/3"></div>
            </div>
          </div>
          <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-[#b9c7e0] uppercase tracking-wider">Total Applications</span>
              <span className="material-symbols-outlined text-[#ff828a]">person_add</span>
            </div>
            <p className="text-2xl font-bold text-[#dae2fd]">1,248</p>
            <div className="flex items-center gap-1 text-[11px] text-[#10b981] font-bold">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              +12% from Fall 2023
            </div>
          </div>
          <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <span className="text-xs font-semibold text-[#b9c7e0] uppercase tracking-wider">Status</span>
              <span className="material-symbols-outlined text-[#10b981]">verified</span>
            </div>
            <p className="text-2xl font-bold text-[#10b981] flex items-center gap-2">
              Active
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10b981]"></span>
              </span>
            </p>
            <p className="text-[11px] text-[#b9c7e0] font-medium">All systems operational</p>
          </div>
        </div>

        {/* Management Sections (Bento-style layout) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* Application Windows Management */}
          <section className="xl:col-span-7 bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[#334155] flex justify-between items-center bg-[#131b2e]">
              <div>
                <h3 className="text-xl font-bold text-[#dae2fd]">Application Windows</h3>
                <p className="text-sm text-[#b9c7e0] mt-1">Manage timelines and enrollment periods.</p>
              </div>
              <button className="text-xs font-bold text-[#800020] hover:text-[#ffb3b5] transition-colors flex items-center gap-1 uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Filter
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-[#222a3d]">
                    <th className="px-6 py-4 text-xs font-semibold text-[#b9c7e0] border-b border-[#334155] uppercase tracking-wider">Title</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#b9c7e0] border-b border-[#334155] uppercase tracking-wider">Start Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#b9c7e0] border-b border-[#334155] uppercase tracking-wider">End Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#b9c7e0] border-b border-[#334155] uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#b9c7e0] border-b border-[#334155] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#334155]">
                  {isLoadingWindows ? (
                    <tr><td colSpan={5} className="px-6 py-4 text-center text-[#b9c7e0]">Loading windows...</td></tr>
                  ) : mappedWindows.map((w: any) => (
                    <tr key={w.id} className="hover:bg-[#222a3d]/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-[#dae2fd]">{w.title}</div>
                        <div className="text-[11px] text-[#b9c7e0] mt-0.5">{w.subtitle}</div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{w.start}</td>
                      <td className="px-6 py-4 text-sm font-medium">{w.end}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-10 h-5 rounded-full relative cursor-pointer shadow-inner ${w.status === 'Active' ? 'bg-[#800020]' : w.status === 'Inactive' ? 'bg-[#2d3449]' : 'bg-[#2d3449] opacity-50'}`}>
                            <div className={`absolute top-1 w-3 h-3 rounded-full ${w.status === 'Active' ? 'right-1 bg-white' : 'left-1 bg-[#b9c7e0]'}`}></div>
                          </div>
                          <span className={`text-[11px] font-bold uppercase tracking-wider ${w.statusColor}`}>{w.status}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button className="p-2 hover:bg-[#2d3449] rounded-full transition-all text-[#b9c7e0] hover:text-[#800020]">
                          <span className="material-symbols-outlined">{w.status === 'Closed' ? 'visibility' : 'edit'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Program Requirements Configuration */}
          <section className="xl:col-span-5 bg-[#1e293b] border border-[#334155] rounded-xl flex flex-col shadow-sm">
            <div className="p-6 border-b border-[#334155] bg-[#131b2e]">
              <h3 className="text-xl font-bold text-[#dae2fd]">Program Prereqs</h3>
              <p className="text-sm text-[#b9c7e0] mb-4 mt-1">Set criteria for academic eligibility.</p>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#b9c7e0] text-sm">search</span>
                <input className="w-full bg-[#222a3d] border border-[#334155] rounded-lg pl-9 pr-4 py-2 text-sm text-[#dae2fd] focus:outline-none focus:border-[#800020] placeholder:text-[#a78a8a]" placeholder="Search programs..." type="text"/>
              </div>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto max-h-[400px] custom-scrollbar">
              {isLoadingPrograms ? (
                <div className="p-4 text-center text-[#b9c7e0]">Loading programs...</div>
              ) : mappedPrograms.map((p: any, i: number) => (
                <div key={i} className="p-4 border border-[#334155] rounded-lg bg-[#131b2e] hover:border-[#800020]/40 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-bold text-[#dae2fd]">{p.title}</h4>
                    <button className="text-[#800020] opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-sm">edit_square</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t: any, j: number) => (
                      <span key={j} className={`px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider ${t.color}`}>{t.text}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto p-6 bg-[#171f33] border-t border-[#334155]">
              <button className="w-full py-3 border border-[#334155] text-[#dae2fd] text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-[#222a3d] transition-colors">
                View All 42 Programs
              </button>
            </div>
          </section>
        </div>

        {/* Recent Activity / Audit Log (Bonus) */}
        <div className="mt-8 bg-[#1e293b] border border-[#334155] rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-bold text-[#dae2fd] mb-6">Cohort Audit Log</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#222a3d] flex items-center justify-center text-[#800020] shrink-0">
                <span className="material-symbols-outlined text-sm">history_edu</span>
              </div>
              <div className="flex-1 border-b border-[#334155] pb-4">
                <p className="text-sm text-[#dae2fd]"><strong className="text-white">Admin User</strong> updated the requirements for <strong className="text-white">Computer Science (B.Sc)</strong></p>
                <p className="text-[11px] font-medium text-[#b9c7e0] mt-1">Today at 10:45 AM • Admission Office HQ</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-[#222a3d] flex items-center justify-center text-[#10b981] shrink-0">
                <span className="material-symbols-outlined text-sm">toggle_on</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-[#dae2fd]">Window <strong className="text-white">Fall 2024</strong> was successfully set to <strong className="text-white">Active</strong></p>
                <p className="text-[11px] font-medium text-[#b9c7e0] mt-1">Yesterday at 04:22 PM • System Auto-Action</p>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
