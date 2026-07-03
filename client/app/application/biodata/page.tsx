'use client';

import { API } from '@/app/config/api';
import { ROUTES } from '@/app/config/routes';
import { apiClient } from '@/app/lib/api-client';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';


export default function ApplicationWizardBiodata() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    dateOfBirth: '',
    gender: '',
    stateOfOrigin: ''
  });

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  // Fetch Existing Applications
  const { data: applications, isLoading: appsLoading } = useQuery({
    queryKey: ['applications', 'my'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.MY);
      return res.data;
    },
    enabled: !!user
  });

  const currentApplication = applications && applications.length > 0 ? applications[0] : null;

  // Pre-fill form
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: prev.fullName || `${user.firstName} ${user.lastName}`,
        email: prev.email || user.email
      }));
    }
    
    // If we had a detailed bio-data fetch, we would pre-fill here.
    // Assuming currentApplication might have it if it's already filled.
  }, [user, currentApplication]);

  // Handle Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create Application Mutation
  const createMutation = useMutation({
    mutationFn: async () => {
      // In a real flow, this might require windowId/programId. We pass empty or defaults.
      const res = await apiClient.post(API.APPLICATIONS.BASE, {
        academicYearId: 'temp',
        windowId: 'temp',
        departmentId: 'temp',
        programId: 'temp'
      });
      return res.data;
    }
  });

  // Update Biodata Mutation
  const bioDataMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string, data: any }) => {
      const res = await apiClient.put(API.APPLICATIONS.BIO_DATA(id), data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'my'] });
      // Move to next step (mocked to redirect to dashboard since we only implement this screen in UI spec for Wizard)
      // If we had a qualifications step screen, we would redirect there.
      router.push(ROUTES.DASHBOARD.APPLICANT);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let appId = currentApplication?.id;
    
    // If no application exists, create one first
    if (!appId) {
      try {
        const newApp = await createMutation.mutateAsync();
        appId = newApp.id;
      } catch (error) {
        console.error("Failed to create application context", error);
        // We will proceed anyway with a mocked ID for the sake of the UI demo if it fails
        appId = "mock-id-for-ui"; 
      }
    }

    // Submit Bio-Data
    bioDataMutation.mutate({
      id: appId,
      data: {
        dateOfBirth: new Date(formData.dateOfBirth).toISOString(),
        gender: formData.gender.toUpperCase(),
        stateOfOrigin: formData.stateOfOrigin,
        // Assuming fullName/email are read-only from User model or handled elsewhere
      }
    });
  };

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] min-h-screen font-sans overflow-x-hidden selection:bg-primary-hover selection:text-white">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-[#0b1326]/80 backdrop-blur-md border-b border-surface-variant">
        <div className="flex justify-between items-center h-20 px-4 md:px-12 max-w-[1440px] mx-auto">
          <div className="text-2xl font-bold text-white tracking-tight cursor-pointer">
            Remington College
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <Link href={ROUTES.DASHBOARD.APPLICANT} className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors duration-200 uppercase tracking-widest">Dashboard</Link>
            <span className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors duration-200 uppercase tracking-widest cursor-pointer">Admissions</span>
            <span className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors duration-200 uppercase tracking-widest cursor-pointer">Academics</span>
          </nav>
          <div className="flex items-center gap-4">
             <span className="text-sm font-medium text-white">{user?.firstName}</span>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-20 min-h-screen px-4 md:px-12">
        <div className="max-w-[1000px] mx-auto">
          
          {/* Academic Header Context */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-semibold text-white mb-2 tracking-tight">Undergraduate Admissions Portal</h1>
            <p className="text-base text-text-secondary">Academic Session 2024/2025 • Medical Sciences Faculty</p>
          </div>

          {/* Horizontal Stepper */}
          <div className="mb-8 bg-[#171f33] border border-surface-variant p-8 rounded-xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
              
              {/* Step 1: Completed */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-primary text-white">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest">Step 01</span>
                  <span className="text-white text-base font-medium leading-tight">Pay Fee</span>
                </div>
              </div>
              <div className="hidden md:block h-[1px] w-8 bg-surface-variant"></div>
              
              {/* Step 2: Active */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-primary text-white shadow-[0_0_0_4px_rgba(114,47,55,0.2)]">
                  <span className="text-base font-medium">02</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-primary uppercase tracking-widest">Step 02</span>
                  <span className="text-white text-base font-medium leading-tight">Bio-data</span>
                </div>
              </div>
              <div className="hidden md:block h-[1px] w-8 bg-surface-variant"></div>
              
              {/* Step 3: Locked */}
              <div className="flex items-center gap-3 opacity-60">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#1e293b] border border-[#334155] text-text-secondary">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest">Step 03</span>
                  <span className="text-text-secondary text-base font-medium leading-tight">SSC Quals</span>
                </div>
              </div>
              <div className="hidden md:block h-[1px] w-8 bg-surface-variant"></div>
              
              {/* Step 4: Locked */}
              <div className="flex items-center gap-3 opacity-60">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#1e293b] border border-[#334155] text-text-secondary">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest">Step 04</span>
                  <span className="text-text-secondary text-base font-medium leading-tight">Programme</span>
                </div>
              </div>
              <div className="hidden md:block h-[1px] w-8 bg-surface-variant"></div>
              
              {/* Step 5: Locked */}
              <div className="flex items-center gap-3 opacity-60">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-[#1e293b] border border-[#334155] text-text-secondary">
                  <span className="material-symbols-outlined text-[20px]">lock</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest">Step 05</span>
                  <span className="text-text-secondary text-base font-medium leading-tight">Review</span>
                </div>
              </div>

            </div>
          </div>

          {/* Main Content Area (Form Card) */}
          <div className="bg-[#1e293b] border border-surface-variant rounded-xl shadow-2xl overflow-hidden flex flex-col">
            
            {/* Header of the Card */}
            <div className="p-8 border-b border-surface-variant bg-[#131b2e]">
              <h2 className="text-xl font-medium text-white flex items-center gap-3">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>person_pin</span>
                Personal Bio-data Information
              </h2>
              <p className="text-sm text-text-secondary mt-1">Please ensure all information provided matches your official government identification documents.</p>
            </div>

            {/* Form Content */}
            <div className="p-8 md:p-12">
              <form id="bioDataForm" className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4" onSubmit={handleSubmit} data-testid="form-main">
                
                {bioDataMutation.isError && (
                  <div className="md:col-span-2 p-3 bg-error/20 border border-error rounded text-error text-sm mb-4">
                    Failed to save application data. Please ensure all fields are correctly formatted.
                  </div>
                )}

                {/* Full Name */}
                <div className="md:col-span-2">
                  <label className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mb-2 block">Full Legal Name</label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-[#0b1326] border border-surface-variant rounded-lg px-4 py-3 text-white text-base placeholder:text-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                    placeholder="e.g. Jonathan Alexander Smith"
                    type="text"
                    required
                  />
                </div>

                {/* Email */}
                <div className="md:col-span-2">
                  <label className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mb-2 block">Primary Email Address</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-[#0b1326] border border-surface-variant rounded-lg px-4 py-3 text-white text-base placeholder:text-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                    placeholder="j.smith@example.com"
                    type="email"
                    required
                    disabled // Email usually tied to account
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mb-2 block">Date of Birth</label>
                  <input
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full bg-[#0b1326] border border-surface-variant rounded-lg px-4 py-3 text-white text-base focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 appearance-none"
                    type="date"
                    required
                  />
                </div>

                {/* Gender */}
                <div>
                  <label className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mb-2 block">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full bg-[#0b1326] border border-surface-variant rounded-lg px-4 py-3 text-white text-base focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                    required
                  >
                    <option value="" disabled>Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other / Prefer not to say</option>
                  </select>
                </div>

                {/* State of Origin */}
                <div className="md:col-span-2">
                  <label className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mb-2 block">State of Origin</label>
                  <div className="relative">
                    <input
                      name="stateOfOrigin"
                      value={formData.stateOfOrigin}
                      onChange={handleChange}
                      className="w-full bg-[#0b1326] border border-surface-variant rounded-lg px-4 py-3 text-white text-base placeholder:text-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200"
                      placeholder="Search or type state name"
                      type="text"
                      required
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-text-secondary pointer-events-none">map</span>
                  </div>
                </div>

                {/* Additional Info Notice */}
                <div className="md:col-span-2 mt-4 p-4 bg-primary/10 border border-primary/20 rounded-lg flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <p className="text-sm text-[#f499a0]">
                    You will be required to upload digital copies of your identification in the "Review & Submit" phase. Ensure the data above is accurate to prevent processing delays.
                  </p>
                </div>

                {/* Hidden submit button to allow Enter key submission, UI buttons are in the footer */}
                <button type="submit" data-testid="button-submit" id="hidden-submit" className="hidden">Submit</button>
              </form>
            </div>

            {/* Navigation Footer (Internal to Card) */}
            <div className="px-8 py-6 bg-[#131b2e] border-t border-surface-variant flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-surface-variant text-white text-xs font-semibold uppercase tracking-widest hover:bg-surface-variant transition-colors group cursor-pointer">
                <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
                Previous
              </Link>
              <div className="flex items-center gap-4">
                <span className="hidden md:block text-sm text-text-secondary">Progress: 20% Completed</span>
                <button 
                  onClick={() => document.getElementById('hidden-submit')?.click()}
                  disabled={bioDataMutation.isPending || createMutation.isPending}
                  className="bg-primary text-white px-8 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-primary/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {(bioDataMutation.isPending || createMutation.isPending) ? 'Saving...' : 'Save & Continue'}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            </div>

          </div>

          {/* Trust Badges */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[32px]">verified_user</span>
              <span className="text-[10px] font-semibold uppercase tracking-tighter">Secured with 256-bit Encryption</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[32px]">school</span>
              <span className="text-[10px] font-semibold uppercase tracking-tighter">Accredited Institution</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[32px]">support_agent</span>
              <span className="text-[10px] font-semibold uppercase tracking-tighter">24/7 Admissions Support</span>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-[#060e20] border-t border-surface-variant">
        <div className="flex flex-col md:flex-row justify-between items-center py-8 px-4 md:px-12 max-w-[1440px] mx-auto">
          <div className="text-xl font-bold text-white mb-4 md:mb-0">
            Remington College
          </div>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex gap-6 mb-2">
              <span className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">Privacy Policy</span>
              <span className="text-xs font-semibold text-text-secondary hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">Terms of Service</span>
            </div>
            <p className="text-sm text-text-secondary">
              © 2024 Remington College. All rights reserved. Built for Medical Excellence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
