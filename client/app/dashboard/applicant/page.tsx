'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { API } from '../../../config/api';
import { ROUTES } from '../../../config/routes';
import { apiClient } from '../../../lib/api-client';

export default function ApplicantDashboard() {
  const router = useRouter();

  // Fetch Current User
  const { data: user, isLoading: userLoading, isError: userError } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    },
    retry: false
  });

  // Fetch Applicant's Application
  const { data: applications, isLoading: appsLoading } = useQuery({
    queryKey: ['applications', 'my'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.MY);
      return res.data;
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (userError) {
      router.push(ROUTES.AUTH.LOGIN);
    }
  }, [userError, router]);

  if (userLoading || appsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-primary">
        <span className="material-symbols-outlined animate-spin text-4xl">progress_activity</span>
      </div>
    );
  }

  // Find the primary application, or null if none
  const application = applications && applications.length > 0 ? applications[0] : null;

  // Determine progress based on status (Mock logic, would be refined based on backend enums)
  let progress = 10;
  let statusDisplay = 'Not Started';
  if (application) {
    switch(application.status) {
      case 'DRAFT': progress = 25; statusDisplay = 'Draft'; break;
      case 'PAID': progress = 40; statusDisplay = 'Fee Paid'; break;
      case 'SUBMITTED': progress = 85; statusDisplay = 'Review Pending'; break;
      case 'EXAM_SCHEDULED': progress = 90; statusDisplay = 'Exam Scheduled'; break;
      case 'ADMITTED': progress = 100; statusDisplay = 'Admitted'; break;
      case 'REJECTED': progress = 100; statusDisplay = 'Rejected'; break;
      default: progress = 50; statusDisplay = application.status;
    }
  }

  return (
    <div className="bg-[#0b1326] text-white min-h-screen flex flex-col font-sans selection:bg-primary-hover selection:text-white">
      
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0b1326]/80 backdrop-blur-md border-b border-surface-variant h-16">
        <div className="max-w-[1440px] mx-auto px-4 md:px-12 h-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-primary text-xl font-bold tracking-tight">
              Remington<span className="text-white">College</span>
            </div>
            <div className="hidden md:flex gap-6 ml-8">
              <Link href={ROUTES.DASHBOARD.APPLICANT} className="text-primary font-bold border-b-2 border-primary pb-1 text-base">Dashboard</Link>
              <Link href={ROUTES.LANDING} className="text-text-secondary font-medium hover:text-primary transition-colors text-base">Portal Home</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-2">
              <span className="text-sm font-semibold text-white">Welcome, {user?.firstName || 'Applicant'}</span>
              <span className="text-[10px] uppercase tracking-widest text-text-secondary">Applicant ID: {user?.id ? `#RC-${user.id.substring(0, 4)}` : 'Pending'}</span>
            </div>
            <div className="relative group cursor-pointer h-10 w-10 rounded-full border border-surface-variant overflow-hidden active:scale-95 transition-transform bg-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-text-secondary">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="pt-24 pb-16 flex-grow px-4 md:px-12 max-w-[1440px] w-full mx-auto flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar */}
        <aside className="hidden md:flex flex-col w-[280px] shrink-0 gap-8">
          <nav className="flex flex-col gap-2">
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex items-center gap-4 p-4 bg-primary/10 border-l-4 border-primary text-primary rounded-r-lg group">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
              <span className="hidden lg:inline text-lg font-medium">Dashboard</span>
            </Link>
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex items-center gap-4 p-4 text-text-secondary hover:bg-secondary rounded-lg transition-all group">
              <span className="material-symbols-outlined">description</span>
              <span className="hidden lg:inline text-base">Documents</span>
            </Link>
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex items-center gap-4 p-4 text-text-secondary hover:bg-secondary rounded-lg transition-all group">
              <span className="material-symbols-outlined">history_edu</span>
              <span className="hidden lg:inline text-base">Results</span>
            </Link>
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex items-center gap-4 p-4 text-text-secondary hover:bg-secondary rounded-lg transition-all group">
              <span className="material-symbols-outlined">settings</span>
              <span className="hidden lg:inline text-base">Settings</span>
            </Link>
          </nav>
          <div className="mt-auto p-4 bg-secondary/30 backdrop-blur-md border border-surface-variant rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span className="text-sm text-text-secondary">System Online</span>
            </div>
            <p className="text-[11px] text-text-secondary mt-1">Institutional Support Available 24/7</p>
          </div>
        </aside>

        {/* Dynamic Content Canvas */}
        <div className="flex-grow flex flex-col gap-8">
          
          {/* Hero Header Section */}
          <section className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Application Overview</h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Monitor your progression through the Remington College Medical Health Science admission cycle. All updates are reflected in real-time.
            </p>
          </section>

          {/* Bento Grid Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Application Status Card */}
            <div className="lg:col-span-7 group relative overflow-hidden bg-secondary/30 backdrop-blur-md border border-surface-variant rounded-xl p-8 flex flex-col justify-between min-h-[240px] hover:border-primary transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary font-bold">Current Standing</span>
                  <h2 className="text-2xl font-medium text-white mt-1">Application Status</h2>
                </div>
                <div className="px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                  <span className="text-primary text-xs font-semibold tracking-wider uppercase">{statusDisplay}</span>
                </div>
              </div>

              {!application && (
                <div className="mt-8">
                  <Link href={ROUTES.APPLICATION.WIZARD_BIODATA} className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-hover transition-all text-sm font-medium">
                    Start New Application <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              )}

              {application && (
                <div className="mt-8 flex flex-col gap-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Completion Progress</span>
                    <span className="text-primary font-medium">{progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-variant rounded-full overflow-hidden">
                    <div className="h-full bg-primary relative transition-all duration-1000 ease-out" style={{ width: `${progress}%` }}>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"></div>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-6 text-sm text-text-secondary italic">
                {application?.status === 'SUBMITTED' 
                  ? '"Your medical records and academic transcripts are currently being validated by the Registrar\'s Office. Anticipated decision timeline: 10-14 business days."'
                  : application?.status === 'DRAFT'
                  ? '"Please complete all sections of your biodata and academic qualifications to finalize submission."'
                  : '"Complete your registration and payment to begin the admissions process."'}
              </p>
            </div>

            {/* Exam Information Card */}
            <div className="lg:col-span-5 bg-secondary/30 backdrop-blur-md rounded-xl p-8 flex flex-col border-l-4 border-l-success border-t border-r border-b border-surface-variant">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-success/10 rounded-lg text-success">
                  <span className="material-symbols-outlined text-xl">event_available</span>
                </div>
                <h2 className="text-xl font-medium text-white">Entrance Examination</h2>
              </div>
              
              {application?.examCentre ? (
                <div className="flex flex-col gap-4 flex-grow">
                  <div className="p-4 bg-[#131b2e] rounded-lg border border-surface-variant">
                    <div className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-text-secondary">calendar_month</span>
                      <div>
                        <p className="text-xs font-semibold text-white tracking-wider">SCHEDULED DATE</p>
                        <p className="text-sm text-text-secondary">Check Exam Slip for exact time</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-[#131b2e] rounded-lg border border-surface-variant">
                    <div className="flex gap-4 items-start">
                      <span className="material-symbols-outlined text-text-secondary">location_on</span>
                      <div>
                        <p className="text-xs font-semibold text-white tracking-wider">ASSIGNED CENTRE</p>
                        <p className="text-sm text-text-secondary capitalize">{application.examCentre.replace(/_/g, ' ')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center flex-grow opacity-60">
                  <span className="material-symbols-outlined text-4xl text-text-secondary mb-2">pending_actions</span>
                  <p className="text-sm text-text-secondary text-center">Exam details will be generated once application is verified.</p>
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-surface-variant">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Type</span>
                  <span className="text-white font-medium">CBT (Computer Based Test)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons Section */}
            <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              
              {/* Download Exam Slip */}
              {application?.status === 'EXAM_SCHEDULED' || application?.status === 'SCORED' ? (
                <Link href={ROUTES.DOCUMENTS.EXAM_SLIP(application.id)} className="flex flex-col items-center justify-center p-8 bg-secondary/30 backdrop-blur-md rounded-xl border border-primary/40 hover:bg-primary/10 transition-all duration-300 group active:scale-[0.98]">
                  <div className="p-4 rounded-full bg-primary/20 text-primary mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">picture_as_pdf</span>
                  </div>
                  <span className="text-xl font-medium text-white">Download Exam Slip</span>
                  <p className="text-sm text-text-secondary text-center mt-2 px-4">Required for entry into the examination hall.</p>
                </Link>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 bg-[#060e20] border border-dashed border-surface-variant rounded-xl cursor-not-allowed opacity-60">
                  <div className="p-4 rounded-full bg-[#131b2e] text-text-secondary mb-4">
                    <span className="material-symbols-outlined text-3xl">lock</span>
                  </div>
                  <span className="text-xl font-medium text-text-secondary">Exam Slip</span>
                  <div className="mt-2 px-3 py-1 bg-surface-variant rounded text-[10px] uppercase tracking-widest text-text-secondary font-bold">Unavailable</div>
                  <p className="text-sm text-text-secondary text-center mt-2 px-4">Assigned after application approval.</p>
                </div>
              )}

              {/* View Receipt */}
              <Link href={ROUTES.PAYMENT.CHECKOUT} className="flex flex-col items-center justify-center p-8 bg-[#131b2e]/40 border border-surface-variant rounded-xl hover:bg-surface-variant transition-all duration-300 group active:scale-[0.98]">
                <div className="p-4 rounded-full bg-surface-variant text-white mb-4 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">receipt_long</span>
                </div>
                <span className="text-xl font-medium text-white">Make Payment</span>
                <p className="text-sm text-text-secondary text-center mt-2 px-4">Access payment portal for application or acceptance fees.</p>
              </Link>

              {/* Download Admission Letter */}
              {application?.status === 'ADMITTED' || application?.status === 'ACCEPTANCE_PAID' ? (
                <Link href={ROUTES.DOCUMENTS.ADMISSION_LETTER(application.id)} className="flex flex-col items-center justify-center p-8 bg-success/10 backdrop-blur-md rounded-xl border border-success/40 hover:bg-success/20 transition-all duration-300 group active:scale-[0.98]">
                  <div className="p-4 rounded-full bg-success/20 text-success mb-4 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">workspace_premium</span>
                  </div>
                  <span className="text-xl font-medium text-white">Admission Letter</span>
                  <div className="mt-2 px-3 py-1 bg-success rounded text-[10px] uppercase tracking-widest text-white font-bold">Approved</div>
                  <p className="text-sm text-text-secondary text-center mt-2 px-4">Download your official offer of admission.</p>
                </Link>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 bg-[#060e20] border border-dashed border-surface-variant rounded-xl cursor-not-allowed opacity-60">
                  <div className="p-4 rounded-full bg-[#131b2e] text-text-secondary mb-4">
                    <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                  </div>
                  <span className="text-xl font-medium text-text-secondary">Admission Letter</span>
                  <div className="mt-2 px-3 py-1 bg-surface-variant rounded text-[10px] uppercase tracking-widest text-text-secondary font-bold">Decision Pending</div>
                  <p className="text-sm text-text-secondary text-center mt-2 px-4">This document will unlock once the committee reaches a verdict.</p>
                </div>
              )}

            </div>
          </div>

          {/* Informational Message */}
          <div className="mt-auto p-8 bg-[#060e20]/50 border border-surface-variant rounded-xl flex gap-8 items-center">
            <div className="hidden sm:flex shrink-0 h-16 w-16 bg-[#171f33] rounded-full overflow-hidden items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">admin_panel_settings</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">Health Science Integrity</h3>
              <p className="text-sm text-text-secondary">Remington College maintains the highest standards of medical academia. Ensure all submitted credentials are verified copies to avoid application cancellation.</p>
            </div>
          </div>

        </div>
      </main>

      {/* Footer Component */}
      <footer className="bg-[#060e20] border-t border-surface-variant mt-12">
        <div className="w-full py-8 px-4 md:px-12 max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col md:items-start items-center">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Remington College</div>
            <p className="text-sm text-text-secondary mt-1">© 2024 Remington College Medical Health Science Institution. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Terms of Service</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
