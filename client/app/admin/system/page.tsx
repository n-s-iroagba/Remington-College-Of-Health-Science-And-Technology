'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { API } from '../../../../config/api';
import { ROUTES } from '../../../../config/routes';
import { apiClient } from '../../../../lib/api-client';

export default function SystemAdminPanel() {
  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: usersData, isLoading } = useQuery({
    queryKey: ['admin_users'],
    queryFn: async () => {
      const res = await apiClient.get(API.ADMIN.USERS);
      return res.data?.data || [];
    }
  });

  const [activeTab, setActiveTab] = useState('users');

  const users = (usersData || []).map((u: any) => ({
    id: u.id,
    initials: u.firstName?.[0] + '' + u.lastName?.[0] || 'NA',
    name: `${u.firstName} ${u.lastName}`.trim() || 'Unknown',
    email: u.email,
    role: Array.isArray(u.roles) ? u.roles.join(', ') : (u.roles || 'User'),
    status: u.isActive ? 'Active' : 'Suspended',
    statusColor: u.isActive ? 'text-[#92d6a4]' : 'text-[#ffb4ab]',
    bg: u.roles?.includes('SYSTEM_ADMIN') ? 'bg-[#5C252C] text-[#ffb2b8]' : 'bg-[#2d3449] text-[#a18c8c]'
  }));

  const permissions = [
    { id: 'enter-scores', title: 'Can enter scores', desc: 'Allow manual entry of candidate results', checked: true },
    { id: 'approve-scores', title: 'Can approve scores', desc: 'Final validation of entry packets', checked: true },
    { id: 'view-analytics', title: 'Can view board analytics', desc: 'Access to high-level admission trends', checked: true },
    { id: 'manage-apis', title: 'Can manage APIs', desc: 'Configure payment and cloud hooks', checked: false },
    { id: 'edit-settings', title: 'Can edit system settings', desc: 'Global application parameters', checked: true }
  ];

  return (
    <div className="font-sans text-sm overflow-hidden h-screen flex bg-[#0b1326] text-[#dae2fd]">
      
      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-[#171f33] border-r border-[#534343] flex flex-col z-50">
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#722f37] flex items-center justify-center rounded-lg border-t border-white/10">
              <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#ffb2b8] tracking-tight">MC Admin Portal</h1>
              <p className="text-[10px] uppercase tracking-widest text-[#b9c7e0] opacity-70">Institutional Access</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-4 mt-6 space-y-1">
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-3 px-4 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.ADMIN_REVIEW} className="flex items-center gap-3 px-4 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">description</span>
            <span>Applications</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SCORE_ENTRY_APPROVAL} className="flex items-center gap-3 px-4 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">edit_note</span>
            <span>Score Entry</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.BOARD_PANEL} className="flex items-center gap-3 px-4 py-3 text-[#b9c7e0] hover:bg-[#222a3d] transition-colors">
            <span className="material-symbols-outlined">groups</span>
            <span>Admissions Board</span>
          </Link>
          <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center gap-3 px-4 py-3 border-l-4 border-[#722f37] bg-[#722f37]/10 text-[#ffb2b8] font-bold transition-all">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
            <span>Settings</span>
          </Link>
        </nav>
        <div className="p-6 border-t border-[#534343]">
          <button className="w-full bg-[#722f37] text-white py-3 rounded border-t border-white/10 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 mb-6 font-semibold">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            New Application
          </button>
          <div className="space-y-1">
            <a className="flex items-center gap-3 text-[#b9c7e0] px-4 py-2 hover:text-white transition-colors" href="#">
              <span className="material-symbols-outlined text-[20px]">help_outline</span>
              Support
            </a>
            <Link href={ROUTES.AUTH.LOGIN} className="flex items-center gap-3 text-[#b9c7e0] px-4 py-2 hover:text-[#ffb4ab] transition-colors">
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Logout
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-[280px] min-h-screen flex flex-col bg-[#0b1326] relative overflow-hidden w-full">
        {/* Subtle background glow */}
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-[#722f37]/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Top App Bar */}
        <header className="h-20 w-full border-b border-[#534343] bg-[#0b1326]/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-semibold text-white">System Settings</h2>
            <p className="text-sm text-[#b9c7e0]">Role Management & Access Control</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative group">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#a18c8c] text-[20px]">search</span>
              <input className="bg-[#131b2e] border border-[#534343] rounded-full pl-10 pr-4 py-2 text-sm w-64 focus:outline-none focus:border-[#722f37] focus:ring-1 focus:ring-[#722f37] transition-all text-[#dae2fd] placeholder:text-[#a18c8c]" placeholder="Global system search..." type="text"/>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#a18c8c] hover:bg-[#171f33] transition-colors relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 w-2 h-2 bg-[#ffb2b8] rounded-full"></span>
              </button>
              <div className="h-8 w-[1px] bg-[#534343]"></div>
              <div className="flex items-center gap-3 pl-2">
                <div className="text-right">
                  <p className="text-sm font-semibold text-white">{user?.firstName || 'Admin Unit 01'}</p>
                  <p className="text-[10px] text-[#b9c7e0] uppercase tracking-tighter">Superuser</p>
                </div>
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#534343] bg-[#171f33] flex items-center justify-center">
                   <span className="material-symbols-outlined text-[#ffb2b8]">account_circle</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Sub-Navigation */}
        <nav className="px-6 border-b border-[#534343] bg-[#060e20]/30">
          <div className="flex gap-8">
            <button onClick={() => setActiveTab('users')} className={`py-4 border-b-2 font-semibold text-sm flex items-center gap-2 transition-all ${activeTab === 'users' ? 'border-[#ffb2b8] text-[#ffb2b8]' : 'border-transparent text-[#b9c7e0] hover:text-white'}`}>
              <span className="material-symbols-outlined text-[18px]" style={activeTab === 'users' ? { fontVariationSettings: "'FILL' 1" } : {}}>group_add</span>
              Users & Roles
            </button>
            <button onClick={() => setActiveTab('payment')} className={`py-4 border-b-2 font-semibold text-sm flex items-center gap-2 transition-all ${activeTab === 'payment' ? 'border-[#ffb2b8] text-[#ffb2b8]' : 'border-transparent text-[#b9c7e0] hover:text-white'}`}>
              <span className="material-symbols-outlined text-[18px]" style={activeTab === 'payment' ? { fontVariationSettings: "'FILL' 1" } : {}}>key</span>
              Payment API keys
            </button>
            <button onClick={() => setActiveTab('cloud')} className={`py-4 border-b-2 font-semibold text-sm flex items-center gap-2 transition-all ${activeTab === 'cloud' ? 'border-[#ffb2b8] text-[#ffb2b8]' : 'border-transparent text-[#b9c7e0] hover:text-white'}`}>
              <span className="material-symbols-outlined text-[18px]" style={activeTab === 'cloud' ? { fontVariationSettings: "'FILL' 1" } : {}}>cloud_sync</span>
              Cloudinary Config
            </button>
            <button onClick={() => setActiveTab('email')} className={`py-4 border-b-2 font-semibold text-sm flex items-center gap-2 transition-all ${activeTab === 'email' ? 'border-[#ffb2b8] text-[#ffb2b8]' : 'border-transparent text-[#b9c7e0] hover:text-white'}`}>
              <span className="material-symbols-outlined text-[18px]" style={activeTab === 'email' ? { fontVariationSettings: "'FILL' 1" } : {}}>mail</span>
              Email Templates
            </button>
          </div>
        </nav>

        {/* Main Content Grid */}
        <div className="flex-1 p-6 grid grid-cols-1 xl:grid-cols-12 gap-8 overflow-hidden h-[calc(100vh-140px)]">
          
          {/* User List (Left Content) */}
          <section className="xl:col-span-8 flex flex-col gap-4 overflow-hidden">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">Academic Personnel</h3>
              <div className="flex gap-2">
                <button className="bg-[#222a3d] border border-[#534343] px-4 py-2 rounded text-sm flex items-center gap-2 hover:bg-[#2d3449] transition-all">
                  <span className="material-symbols-outlined text-[18px]">filter_list</span>
                  Filter
                </button>
              </div>
            </div>
            <div className="flex-1 bg-[#171f33] border border-[#534343] rounded-xl overflow-hidden flex flex-col">
              <div className="overflow-auto custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead className="bg-[#222a3d] sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-4 text-xs font-semibold text-[#a18c8c] uppercase tracking-wider">User Name</th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#a18c8c] uppercase tracking-wider">Email</th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#a18c8c] uppercase tracking-wider">Role</th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#a18c8c] uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-xs font-semibold text-[#a18c8c] uppercase tracking-wider"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2d3449]">
                    {users.map((u, i) => (
                      <tr key={i} className={`hover:bg-[#722f37]/5 transition-colors cursor-pointer group ${i === 0 ? 'bg-[#722f37]/10' : ''}`}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded flex items-center justify-center text-[10px] font-bold ${u.bg}`}>{u.initials}</div>
                            <span className="text-sm font-semibold text-white">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#b9c7e0]">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-[#2d3449] text-[11px] font-bold rounded text-[#b9c7e0] uppercase tracking-tighter">{u.role}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`flex items-center gap-1.5 ${u.statusColor} font-medium text-sm`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Active' ? 'bg-[#92d6a4]' : 'bg-[#ffb4ab]'}`}></span> {u.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="material-symbols-outlined text-[#a18c8c] group-hover:text-[#ffb2b8] transition-all">chevron_right</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Permission Configurator (Right Content) */}
          <section className="xl:col-span-4 flex flex-col gap-4 h-full">
            <h3 className="text-xl font-semibold text-white">Access Configuration</h3>
            <div className="flex-1 bg-[#1e293b]/70 backdrop-blur-md border border-[#334155] rounded-xl flex flex-col overflow-hidden shadow-[0_0_15px_rgba(114,47,55,0.2)]">
              {/* User Preview Header */}
              <div className="p-6 border-b border-[#534343] bg-[#171f33]/50">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border-2 border-[#722f37] p-0.5 bg-[#171f33] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#ffb2b8] text-2xl">account_circle</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white">Dr. Sarah Remington</h4>
                    <p className="text-sm text-[#ffb2b8] font-medium">Board Chairman</p>
                  </div>
                </div>
              </div>
              
              {/* Permissions List */}
              <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-6">
                <div className="space-y-4">
                  <label className="text-xs font-semibold text-[#a18c8c] uppercase tracking-wider block">Institutional Rights</label>
                  {permissions.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-[#0b1326]/40 rounded border border-[#534343]/30">
                      <div>
                        <p className="text-sm font-semibold text-white">{p.title}</p>
                        <p className="text-[12px] text-[#b9c7e0]">{p.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={p.checked} />
                        <div className="w-10 h-5 bg-[#334155] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#722f37]"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 border-t border-[#534343] bg-[#171f33]/50">
                <button className="w-full bg-[#722f37] hover:bg-[#8B3A42] text-white py-3 font-semibold rounded transition-colors shadow-lg">
                  Save Configuration
                </button>
              </div>

            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
