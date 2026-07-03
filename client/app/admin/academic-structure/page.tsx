'use client';


import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/app/lib/api-client';
import { API } from '@/app/config/api';
import { ROUTES } from '@/app/config/routes';


export default function AcademicStructurePanel() {
  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  const { data: faculties = [], isLoading: isLoadingFaculties } = useQuery({
    queryKey: ['academic', 'faculties'],
    queryFn: async () => {
      const res = await apiClient.get(API.ACADEMIC.FACULTIES);
      return res.data;
    }
  });

  const { data: departments = [] } = useQuery({
    queryKey: ['academic', 'departments'],
    queryFn: async () => {
      const res = await apiClient.get(API.ACADEMIC.DEPARTMENTS);
      return res.data;
    }
  });

  const facultyData = faculties.map((f: any) => ({
    id: f.id.substring(0, 8),
    name: f.name,
    code: f.code,
    deps: `${departments.filter((d: any) => d.facultyId === f.id).length} Departments`,
    icon: 'account_balance'
  }));

  return (
    <div className="font-sans text-sm overflow-hidden h-screen flex bg-[#0b1326] text-[#dae2fd]">

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-[#171f33] shadow-lg flex flex-col py-8 z-50">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#800020] flex items-center justify-center">
              <span className="material-symbols-outlined text-white">account_balance</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#ffb3b5] leading-tight">Admissions Portal</h1>
              <p className="text-[11px] text-[#e0bfbf] opacity-70 uppercase tracking-widest font-medium">Academic Management</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-2">
          {/* Navigation Tabs */}
          <Link href={ROUTES.ADMINISTRATION.ACADEMIC_STRUCTURE_MANAGEMENT} className="group flex items-center px-4 py-3 mb-2 rounded-r-full bg-[#800020] text-[#ff828a] border-l-4 border-[#ffb3b5] transition-all duration-200">
            <span className="material-symbols-outlined mr-3">account_balance</span>
            <span className="text-xs font-semibold tracking-wider">Faculties</span>
          </Link>
          <Link href="#" className="group flex items-center px-4 py-3 mb-2 rounded-r-full text-[#e0bfbf] hover:bg-[#333e51] hover:text-[#9ea9c0] transition-all duration-200">
            <span className="material-symbols-outlined mr-3">domain</span>
            <span className="text-xs font-semibold tracking-wider">Departments</span>
          </Link>
          <Link href="#" className="group flex items-center px-4 py-3 mb-2 rounded-r-full text-[#e0bfbf] hover:bg-[#333e51] hover:text-[#9ea9c0] transition-all duration-200">
            <span className="material-symbols-outlined mr-3">school</span>
            <span className="text-xs font-semibold tracking-wider">Programs</span>
          </Link>
        </nav>
        <div className="mt-auto px-4">
          <button className="w-full bg-[#800020] text-white py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-black/20">
            <span className="material-symbols-outlined text-sm">add</span>
            <span>Create New Entity</span>
          </button>
          <div className="mt-6 pt-6 border-t border-[#584141]/30">
            <Link href={ROUTES.ADMINISTRATION.SYSTEM_ADMIN_PANEL} className="flex items-center px-4 py-2 text-[#e0bfbf] hover:text-[#ffb3b5] transition-colors mb-2">
              <span className="material-symbols-outlined mr-3 text-sm">settings</span>
              <span className="text-xs font-semibold">System Settings</span>
            </Link>
            <Link href={ROUTES.AUTH.LOGIN} className="flex items-center px-4 py-2 text-[#e0bfbf] hover:text-[#ffb4ab] transition-colors">
              <span className="material-symbols-outlined mr-3 text-sm">logout</span>
              <span className="text-xs font-semibold">Logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-[280px] flex flex-col min-w-0">

        {/* TopNavBar */}
        <header className="sticky top-0 z-40 bg-[#0b1326] border-b border-[#584141] shadow-sm flex justify-between items-center w-full px-6 h-16">
          <div className="flex items-center flex-1">
            <div className="relative w-full max-w-md group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#e0bfbf] text-sm transition-transform group-focus-within:scale-110">search</span>
              <input className="w-full bg-[#131b2e] border border-[#584141] rounded-lg pl-10 pr-4 py-2 text-sm text-[#dae2fd] placeholder:text-[#a78a8a] focus:ring-2 focus:ring-[#800020] focus:border-transparent transition-all outline-none" placeholder="Search academic records..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-[#e0bfbf] hover:bg-[#2d3449] transition-colors cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-full text-[#e0bfbf] hover:bg-[#2d3449] transition-colors cursor-pointer">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="h-8 w-[1px] bg-[#584141] mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-white leading-none">{user?.firstName || 'Admin User'}</p>
                <p className="text-[11px] text-[#e0bfbf] leading-none mt-1 uppercase tracking-wider">Registrar Office</p>
              </div>
              <div className="w-10 h-10 rounded-full border-2 border-[#584141] overflow-hidden bg-[#171f33] flex items-center justify-center">
                <span className="material-symbols-outlined text-[#ffb3b5]">account_circle</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Canvas */}
        <section className="p-8 max-w-[1440px] mx-auto w-full overflow-y-auto h-[calc(100vh-64px)] custom-scrollbar">

          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white tracking-tight">Faculties</h2>
              <p className="text-sm text-[#e0bfbf] mt-1">Manage the high-level academic divisions of Remington College.</p>
            </div>
            <button className="inline-flex items-center px-6 py-3 bg-[#800020] text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:brightness-110 active:opacity-80 transition-all shadow-md">
              <span className="material-symbols-outlined mr-2">add_circle</span>
              Create New Faculty
            </button>
          </div>

          {/* Bento Grid / Data View */}
          <div className="grid grid-cols-12 gap-6">

            {/* Analytics Quick Glance */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#800020]/10 -mr-8 -mt-8 rounded-full blur-2xl group-hover:bg-[#800020]/20 transition-all"></div>
                <h3 className="text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider mb-2">Total Faculties</h3>
                <div className="flex items-end gap-2">
                  <span className="text-[30px] font-bold text-[#ffb3b5] leading-none">{faculties.length.toString().padStart(2, '0')}</span>
                  <span className="text-[11px] text-[#10b981] mb-1 font-semibold">+Active</span>
                </div>
              </div>
              <div className="bg-[#1e293b] border border-[#334155] p-6 rounded-xl">
                <h3 className="text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider mb-4">Enrollment Ratio</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-semibold">
                      <span className="text-white">Arts & Sciences</span>
                      <span className="text-[#e0bfbf]">42%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#171f33] rounded-full overflow-hidden">
                      <div className="h-full bg-[#800020] w-[42%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-1 font-semibold">
                      <span className="text-white">Business</span>
                      <span className="text-[#e0bfbf]">28%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#171f33] rounded-full overflow-hidden">
                      <div className="h-full bg-[#3c4a5e] w-[28%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Data Table Container */}
            <div className="col-span-12 lg:col-span-9">
              <div className="bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-[#334155] flex items-center justify-between bg-[#131b2e]/50">
                  <h3 className="text-xl font-semibold text-white">Faculty Directory</h3>
                  <div className="flex gap-2">
                    <button className="p-2 text-[#e0bfbf] hover:text-white hover:bg-[#2d3449] rounded-lg transition-colors">
                      <span className="material-symbols-outlined">filter_list</span>
                    </button>
                    <button className="p-2 text-[#e0bfbf] hover:text-white hover:bg-[#2d3449] rounded-lg transition-colors">
                      <span className="material-symbols-outlined">download</span>
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-[#222a3d]/30">
                      <tr>
                        <th className="px-6 py-3 text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider">ID</th>
                        <th className="px-6 py-3 text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider text-center">Code</th>
                        <th className="px-6 py-3 text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider">Departments</th>
                        <th className="px-6 py-3 text-xs font-semibold text-[#e0bfbf] uppercase tracking-wider text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#334155]">
                      {isLoadingFaculties ? (
                        <tr><td colSpan={5} className="px-6 py-4 text-center text-[#a78a8a]">Loading faculties...</td></tr>
                      ) : facultyData.length === 0 ? (
                        <tr><td colSpan={5} className="px-6 py-4 text-center text-[#a78a8a]">No faculties configured</td></tr>
                      ) : facultyData.map((f: any, i: number) => (
                        <tr key={i} className="hover:bg-[#2d3449]/40 transition-colors group">
                          <td className="px-6 py-4 text-xs font-semibold text-[#abb9d2]">{f.id}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-[#800020]/20 flex items-center justify-center text-[#ffb3b5]">
                                <span className="material-symbols-outlined text-sm">{f.icon}</span>
                              </div>
                              <span className="text-sm text-white font-medium">{f.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="px-2 py-1 bg-[#171f33] text-[#e0bfbf] rounded text-[11px] font-bold border border-[#334155]">{f.code}</span>
                          </td>
                          <td className="px-6 py-4 text-sm text-[#e0bfbf]">{f.deps}</td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-2 text-[#e0bfbf] hover:text-[#ffb3b5] hover:bg-[#800020]/10 rounded-lg transition-all" title="Edit">
                                <span className="material-symbols-outlined">edit</span>
                              </button>
                              <button className="p-2 text-[#e0bfbf] hover:text-[#ffb4ab] hover:bg-[#93000a]/10 rounded-lg transition-all" title="Delete">
                                <span className="material-symbols-outlined">delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 border-t border-[#334155] flex items-center justify-between text-[11px] font-semibold text-[#e0bfbf]">
                  <span>Showing {facultyData.length} of {facultyData.length} faculties</span>
                  <div className="flex gap-4">
                    <button className="hover:text-[#ffb3b5] transition-colors disabled:opacity-30" disabled>Previous</button>
                    <button className="hover:text-[#ffb3b5] transition-colors">Next</button>
                  </div>
                </div>
              </div>
            </div>

          </div>


        </section>
      </main>
    </div>
  );
}
