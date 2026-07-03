'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function BoardDashboard() {

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  return (
    <div className="flex min-h-screen font-sans bg-[#0b1326] text-[#dae2fd]">
      
      {/* Sidebar Navigation */}
      <aside className="w-[280px] h-screen sticky left-0 top-0 flex flex-col py-8 bg-[#060e20] border-r border-surface-variant z-50">
        <div className="px-6 mb-8">
          <h1 className="text-xl font-bold text-primary">Health Science Admin</h1>
          <p className="text-xs font-semibold text-text-secondary tracking-widest uppercase mt-1">Admissions Portal</p>
        </div>
        <nav className="flex-1 space-y-1">
          <Link href={ROUTES.DASHBOARD.BOARD} className="flex items-center px-6 py-3 border-l-4 border-[#722f37] bg-[#722f37]/10 text-primary font-semibold transition-colors duration-200">
            <span className="material-symbols-outlined mr-3" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="text-sm font-bold">Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center px-6 py-3 text-text-secondary hover:text-white hover:bg-[#222a3d] transition-colors duration-200">
            <span className="material-symbols-outlined mr-3">description</span>
            <span className="text-sm font-semibold">Applications</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.BOARD_PANEL} className="flex items-center px-6 py-3 text-text-secondary hover:text-white hover:bg-[#222a3d] transition-colors duration-200">
            <span className="material-symbols-outlined mr-3">assignment_ind</span>
            <span className="text-sm font-semibold">Admissions Board</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center px-6 py-3 text-text-secondary hover:text-white hover:bg-[#222a3d] transition-colors duration-200">
            <span className="material-symbols-outlined mr-3">settings</span>
            <span className="text-sm font-semibold">Settings</span>
          </Link>
        </nav>
        <div className="mt-auto px-6 pt-4 border-t border-surface-variant">
          <Link href={ROUTES.AUTH.LOGIN} className="flex items-center py-2 text-text-secondary hover:text-error transition-colors w-full">
            <span className="material-symbols-outlined mr-3">logout</span>
            <span className="text-sm font-semibold">Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0b1326] relative">
        
        {/* TopNavBar */}
        <header className="w-full h-16 sticky top-0 z-40 bg-[#0b1326]/80 backdrop-blur-md border-b border-surface-variant">
          <div className="flex justify-between items-center px-8 h-full w-full max-w-[1440px] mx-auto">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-semibold text-white">Board Executive Analytics</h2>
              <span className="hidden md:inline px-3 py-1 bg-primary-container/20 text-primary border border-primary/30 rounded-full text-xs font-semibold">2026/2027 Cycle</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="relative group">
                <span className="material-symbols-outlined text-text-secondary cursor-pointer hover:text-primary p-2">notifications</span>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
              </div>
              <div className="flex items-center gap-3 pl-4 border-l border-surface-variant">
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{user?.firstName || 'Dr. A. Remington'}</p>
                  <p className="text-[10px] text-text-secondary uppercase">Executive Dean</p>
                </div>
                <span className="material-symbols-outlined text-white cursor-pointer text-3xl">account_circle</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Canvas */}
        <div className="p-8 max-w-[1440px] mx-auto w-full space-y-8">
          
          {/* Section 1: Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Total Applications */}
            <div className="bg-[#1e293b]/70 backdrop-blur-md border border-[#334155] p-6 rounded-xl hover:border-[#722f37] transition-all relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-[#222a3d] border border-surface-variant">
                  <span className="material-symbols-outlined text-primary">description</span>
                </div>
                <span className="text-tertiary text-xs font-semibold flex items-center">
                  <span className="material-symbols-outlined text-sm mr-1">trending_up</span>+12%
                </span>
              </div>
              <h3 className="text-xs font-semibold text-text-secondary mb-1 uppercase tracking-wider">Total Applications</h3>
              <p className="text-3xl font-bold text-white">12,450</p>
              <div className="absolute bottom-0 left-0 h-1 bg-primary-container w-full transition-all duration-500 group-hover:h-1.5"></div>
            </div>

            {/* Admitted */}
            <div className="bg-[#1e293b]/70 backdrop-blur-md border border-[#334155] p-6 rounded-xl hover:border-[#722f37] transition-all relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-[#222a3d] border border-surface-variant">
                  <span className="material-symbols-outlined text-primary">how_to_reg</span>
                </div>
                <span className="text-text-secondary text-xs font-semibold">Target: 4,000</span>
              </div>
              <h3 className="text-xs font-semibold text-text-secondary mb-1 uppercase tracking-wider">Admitted</h3>
              <p className="text-3xl font-bold text-white">3,200</p>
              <div className="mt-4 h-1.5 w-full bg-[#2d3449] rounded-full overflow-hidden">
                <div className="h-full bg-primary-container" style={{ width: '80%' }}></div>
              </div>
            </div>

            {/* Revenue */}
            <div className="bg-[#1e293b]/70 backdrop-blur-md border border-[#334155] p-6 rounded-xl hover:border-[#722f37] transition-all relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-[#222a3d] border border-surface-variant">
                  <span className="material-symbols-outlined text-primary">payments</span>
                </div>
                <span className="text-tertiary text-xs font-semibold">99.4% Success</span>
              </div>
              <h3 className="text-xs font-semibold text-text-secondary mb-1 uppercase tracking-wider">Revenue (NGN)</h3>
              <p className="text-3xl font-bold text-white">74,700,000</p>
              <p className="text-[10px] text-text-secondary mt-1">Processed via Paystack Secured</p>
            </div>

            {/* Avg Exam Score */}
            <div className="bg-[#1e293b]/70 backdrop-blur-md border border-[#334155] p-6 rounded-xl hover:border-[#722f37] transition-all relative overflow-hidden group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-lg bg-[#222a3d] border border-surface-variant">
                  <span className="material-symbols-outlined text-primary">analytics</span>
                </div>
              </div>
              <h3 className="text-xs font-semibold text-text-secondary mb-1 uppercase tracking-wider">Avg Exam Score</h3>
              <p className="text-3xl font-bold text-white">74.2%</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs text-text-secondary italic">Highest: Medicine (88.4%)</span>
              </div>
            </div>
            
          </div>

          {/* Section 2: Analytics Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Admissions by Programme */}
            <div className="lg:col-span-5 bg-[#1e293b]/70 backdrop-blur-md p-8 rounded-xl border border-surface-variant">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-xl font-medium text-white">Admissions by Programme</h4>
                <span className="material-symbols-outlined text-text-secondary cursor-pointer">more_vert</span>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">Nursing Science</span>
                    <span className="font-bold text-primary">1,120 <span className="text-[10px] text-text-secondary font-normal">/ 1,500</span></span>
                  </div>
                  <div className="h-3 w-full bg-[#171f33] rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">MBBS Medicine</span>
                    <span className="font-bold text-primary">450 <span className="text-[10px] text-text-secondary font-normal">/ 500</span></span>
                  </div>
                  <div className="h-3 w-full bg-[#171f33] rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">Pharmacy</span>
                    <span className="font-bold text-primary">680 <span className="text-[10px] text-text-secondary font-normal">/ 800</span></span>
                  </div>
                  <div className="h-3 w-full bg-[#171f33] rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white">Medical Lab Science</span>
                    <span className="font-bold text-primary">950 <span className="text-[10px] text-text-secondary font-normal">/ 1,200</span></span>
                  </div>
                  <div className="h-3 w-full bg-[#171f33] rounded-full overflow-hidden">
                    <div className="h-full bg-primary-container rounded-full" style={{ width: '79%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Trends */}
            <div className="lg:col-span-7 bg-[#1e293b]/70 backdrop-blur-md p-8 rounded-xl border border-surface-variant flex flex-col relative group">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h4 className="text-xl font-medium text-white">Application Trends</h4>
                  <p className="text-xs text-text-secondary">Daily volume for current cycle (Nov - Dec)</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-[#171f33] text-white border border-surface-variant rounded text-xs">Day</button>
                  <button className="px-3 py-1 bg-primary-container text-white rounded text-xs">Week</button>
                </div>
              </div>
              <div className="flex-1 flex items-end gap-2 px-2 pb-6 relative">
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 border-b border-surface-variant">
                  <div className="border-t border-surface-variant w-full h-0"></div>
                  <div className="border-t border-surface-variant w-full h-0"></div>
                  <div className="border-t border-surface-variant w-full h-0"></div>
                </div>
                <div className="absolute bottom-10 left-0 w-full h-40">
                  <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                    <path d="M0,80 Q50,90 100,50 T200,60 T300,20 T400,30" fill="none" stroke="#722F37" strokeLinecap="round" strokeWidth="3" className="drop-shadow-lg"></path>
                    <path d="M0,80 Q50,90 100,50 T200,60 T300,20 T400,30 V100 H0 Z" fill="url(#grad)" opacity="0.1"></path>
                    <defs>
                      <linearGradient id="grad" x1="0%" x2="0%" y1="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#722F37', stopOpacity: 1 }}></stop>
                        <stop offset="100%" style={{ stopColor: '#722F37', stopOpacity: 0 }}></stop>
                      </linearGradient>
                    </defs>
                    <circle cx="300" cy="20" fill="#ffb2b8" r="4"></circle>
                  </svg>
                  <div className="absolute top-0 left-3/4 -translate-x-1/2 p-2 bg-[#1e293b] border border-primary-container rounded shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-[10px] text-primary">Peak Day: Nov 14</p>
                    <p className="font-bold text-sm text-white">842 Apps</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-between px-2 text-[10px] text-text-secondary uppercase tracking-widest font-bold">
                <span>Nov 01</span>
                <span>Nov 07</span>
                <span>Nov 14</span>
                <span>Nov 21</span>
                <span>Nov 28</span>
                <span>Dec 04</span>
              </div>
            </div>
          </div>

          {/* Section 3: Bottom Activity Section */}
          <div className="bg-[#1e293b]/70 backdrop-blur-md rounded-xl overflow-hidden border border-surface-variant">
            <div className="px-8 py-6 border-b border-surface-variant flex justify-between items-center">
              <h4 className="text-xl font-medium text-white">System Activity Log</h4>
              <button className="text-primary hover:underline text-xs font-semibold uppercase tracking-wider">View Complete Registry</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#222a3d]">
                  <tr>
                    <th className="px-8 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Action</th>
                    <th className="px-8 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Administrator</th>
                    <th className="px-8 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Faculty</th>
                    <th className="px-8 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Timestamp</th>
                    <th className="px-8 py-4 text-xs font-semibold text-text-secondary uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant/30">
                  <tr className="hover:bg-[#131b2e] transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-tertiary">check_circle</span>
                        <div>
                          <p className="text-sm text-white font-medium">Batch Approval - MBBS</p>
                          <p className="text-xs text-text-secondary">42 candidates authorized</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-white">Prof. Adeyemi S.</td>
                    <td className="px-8 py-5 text-sm text-white">Medicine & Surgery</td>
                    <td className="px-8 py-5 text-sm text-text-secondary">Today, 09:42 AM</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-tertiary/20 text-tertiary rounded-full text-[10px] font-bold uppercase">Success</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-[#131b2e] transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">update</span>
                        <div>
                          <p className="text-sm text-white font-medium">Quota Update</p>
                          <p className="text-xs text-text-secondary">Pharmacy capacity +50</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm text-white">Admin System</td>
                    <td className="px-8 py-5 text-sm text-white">Pharmaceutical Sc.</td>
                    <td className="px-8 py-5 text-sm text-text-secondary">Yesterday, 04:15 PM</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-[10px] font-bold uppercase">Modified</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
