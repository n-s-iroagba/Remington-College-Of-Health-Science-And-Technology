'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { API } from '../../../../../config/api';
import { ROUTES } from '../../../../../config/routes';
import { apiClient } from '../../../../../lib/api-client';

export default function ExamSlip() {
  const params = useParams();
  const router = useRouter();
  const applicationId = params.id as string;

  const { data: documentData, isLoading } = useQuery({
    queryKey: ['documents', 'exam-slip', applicationId],
    queryFn: async () => {
      // Fetch the exam slip data
      const res = await apiClient.get(API.DOCUMENTS.EXAM_SLIP(applicationId));
      return res.data;
    },
    retry: 1
  });

  // Mock data fallback for UI consistency if backend missing
  const slip = documentData || {
    fullName: "Alicia Mendoza",
    candidateId: `RC-2024-${applicationId.substring(0, 4).toUpperCase()}`,
    programName: "Nursing Science",
    status: "VERIFIED",
    venue: "CBT Center A, Main Campus",
    venueDesc: "Remington Medical Complex",
    date: "July 15th, 2024",
    day: "Wednesday",
    time: "9:00 AM Prompt",
    photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_sLwXsyf_FQ9rTc8EF01i1RZPkwhqB2AeuCgxXbNbXMF3iOzMDdSjExz6SDEPIWOCZIya2jeU5EP3ioCq1ZljLXAx0QcqNa-BenswAjioeECbiZ4G5xXonuOyz1X7xnhF17-_GlLqVwzX-MyW3eCrXOlwoYmdWb0iYJjYPz0egqO_QP2M9CGkadGsgebxtVH9ZSAebT-uJgKwkZuflny-R4yulC39vN65jGZk0n1HSUL4Qd3QPiobTOM2fl2DyoQTaWsC7rCF8aw"
  };

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] font-sans transition-colors duration-300 min-h-screen">
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
            body { background: white !important; }
            .no-print { display: none !important; }
            .print-area {
                width: 210mm;
                height: 297mm;
                padding: 20mm;
                margin: 0;
                box-shadow: none !important;
                background: white !important;
                color: black !important;
            }
            .dark-print-override .print-area { background: white !important; color: #000 !important; }
            .dark-print-override .text-on-surface-variant { color: #444 !important; }
            .dark-print-override .border-surface-variant { border-color: #ddd !important; }
            .dark-print-override .bg-primary-container { background: #f3f4f6 !important; }
            .dark-print-override .text-primary { color: #722F37 !important; }
        }
        .a4-container {
            width: 210mm;
            min-height: 297mm;
            margin: 2rem auto;
            background: white;
            box-shadow: 0 0 20px rgba(0,0,0,0.5);
            position: relative;
        }
        .watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 8rem;
            opacity: 0.03;
            pointer-events: none;
            white-space: nowrap;
            z-index: 0;
        }
      `}} />

      {/* Top Action Bar (Non-Printable) */}
      <div className="no-print fixed top-0 left-0 right-0 z-[100] h-16 bg-[#1e293b] border-b border-surface-variant flex items-center justify-between px-4 md:px-12">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push(ROUTES.DASHBOARD.APPLICANT)} className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <span className="material-symbols-outlined text-primary">description</span>
          <h1 className="text-xl font-medium text-white">Print Preview: Examination Slip</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg text-xs font-semibold hover:brightness-110 transition-all active:scale-95" 
            onClick={() => window.print()}
          >
            <span className="material-symbols-outlined text-[18px]">print</span>
            PRINT SLIP
          </button>
        </div>
      </div>

      {/* Main Scrollable Canvas */}
      <main className="pt-24 pb-12 flex justify-center overflow-x-auto dark-print-override">
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center mt-20 text-primary">
             <span className="material-symbols-outlined animate-spin text-5xl mb-4">progress_activity</span>
             <p>Generating Examination Slip...</p>
          </div>
        ) : (
          /* A4 Document Page */
          <div className="a4-container print-area p-[25mm] relative overflow-hidden text-gray-900">
            <div className="watermark font-semibold select-none font-sans tracking-tight">REMINGTON COLLEGE</div>
            <div className="relative z-10 flex flex-col h-full">
              
              {/* Header */}
              <header className="flex justify-between items-start border-b-2 border-[#722f37] pb-8 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#722f37] flex items-center justify-center rounded-lg">
                    <span className="material-symbols-outlined text-white text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
                  </div>
                  <div>
                    <h2 className="text-3xl font-semibold text-[#722f37] tracking-tight leading-none" style={{ fontFamily: 'Outfit, sans-serif' }}>REMINGTON COLLEGE</h2>
                    <p className="text-xs font-semibold text-gray-600 mt-1 uppercase tracking-widest">OFFICE OF ADMISSIONS & RECORDS</p>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-widest">Entrance Examination Slip - 2024/2025 Academic Session</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="inline-block p-2 border border-gray-300 rounded">
                    <div className="bg-gray-100 p-1">
                      {/* Fake QR for UI Demo */}
                      <div className="w-16 h-16 bg-gray-200 border border-gray-300 flex flex-wrap gap-1 p-1">
                         <div className="w-4 h-4 bg-black"></div><div className="w-4 h-4 bg-transparent"></div><div className="w-4 h-4 bg-black"></div>
                         <div className="w-4 h-4 bg-transparent"></div><div className="w-4 h-4 bg-black"></div><div className="w-4 h-4 bg-transparent"></div>
                         <div className="w-4 h-4 bg-black"></div><div className="w-4 h-4 bg-black"></div><div className="w-4 h-4 bg-transparent"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </header>

              {/* Section 1: Candidate Information */}
              <section className="mb-8">
                <div className="flex justify-between">
                  <div className="flex-grow pr-6">
                    <h3 className="text-xs font-semibold text-[#722f37] uppercase tracking-widest mb-4 border-b border-gray-300 pb-1">Candidate Information</h3>
                    <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                      <div>
                        <p className="text-xs font-semibold text-gray-500">FULL NAME</p>
                        <p className="text-xl text-gray-900 font-bold">{slip.fullName}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500">CANDIDATE ID</p>
                        <p className="text-xl text-gray-900 font-bold">{slip.candidateId}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs font-semibold text-gray-500">PROGRAMME CHOICE</p>
                        <p className="text-xl text-gray-900 font-medium">{slip.programName}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500">APPLICATION STATUS</p>
                        <span className="inline-flex items-center text-xs font-bold text-[#722f37]">{slip.status}</span>
                      </div>
                    </div>
                  </div>
                  {/* Photo Placeholder */}
                  <div className="flex-shrink-0">
                    <div className="w-[140px] h-[160px] border-2 border-dashed border-gray-400 flex flex-col items-center justify-center bg-gray-50 text-center p-4 overflow-hidden">
                      <img className="w-full h-full object-cover" src={slip.photoUrl} alt="Candidate" />
                    </div>
                    <p className="text-[10px] text-center mt-2 text-gray-500 uppercase font-bold">Passport Photo</p>
                  </div>
                </div>
              </section>

              {/* Section 2: Schedule Details */}
              <section className="mb-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-xs font-semibold text-[#722f37] uppercase tracking-widest mb-4 border-b border-gray-300 pb-1">Examination Schedule</h3>
                <div className="grid grid-cols-3 gap-8">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-[#722f37] text-[18px]">location_on</span>
                      <p className="text-xs font-semibold text-gray-500">VENUE</p>
                    </div>
                    <p className="text-base text-gray-900 font-bold">{slip.venue}</p>
                    <p className="text-xs text-gray-500">{slip.venueDesc}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-[#722f37] text-[18px]">calendar_today</span>
                      <p className="text-xs font-semibold text-gray-500">DATE</p>
                    </div>
                    <p className="text-base text-gray-900 font-bold">{slip.date}</p>
                    <p className="text-xs text-gray-500">{slip.day}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="material-symbols-outlined text-[#722f37] text-[18px]">schedule</span>
                      <p className="text-xs font-semibold text-gray-500">TIME</p>
                    </div>
                    <p className="text-base text-gray-900 font-bold uppercase tracking-tight">{slip.time}</p>
                    <p className="text-xs text-gray-500">Late entry prohibited</p>
                  </div>
                </div>
              </section>

              {/* Section 3: Instructions */}
              <section className="mb-8 flex-grow">
                <h3 className="text-xs font-semibold text-[#722f37] uppercase tracking-widest mb-4 border-b border-gray-300 pb-1">Candidate Instructions</h3>
                <ul className="space-y-2 text-sm text-gray-800 ml-4 list-disc marker:text-[#722f37]">
                  <li className="pl-2">You MUST present a physical printed copy of this slip at the entrance for verification.</li>
                  <li className="pl-2">No calculators, mobile phones, smartwatches, or any electronic devices are permitted inside the hall.</li>
                  <li className="pl-2">Candidates are advised to arrive at least 30 minutes before the scheduled time for biometric screening.</li>
                  <li className="pl-2">Impersonation or any form of examination malpractice will lead to immediate disqualification.</li>
                  <li className="pl-2">Use of writing materials: Only transparent pens are allowed if required. Scratch sheets will be provided.</li>
                </ul>
              </section>

              {/* Section 4: Verification */}
              <footer className="mt-auto pt-8 border-t-2 border-[#722f37]">
                <div className="flex justify-between items-end">
                  <div className="w-64">
                    <div className="h-12 border-b border-gray-400"></div>
                    <p className="text-xs font-semibold text-gray-500 mt-2 text-center uppercase">Candidate's Signature</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="w-32 h-32 relative opacity-80">
                      <span className="absolute inset-0 flex items-center justify-center text-[#722f37]/10 text-6xl material-symbols-outlined" style={{ fontVariationSettings: "'wght' 200" }}>verified_user</span>
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <p className="text-[8px] font-bold text-gray-400 tracking-tighter leading-none mb-1">OFFICIAL SEAL</p>
                        <span className="material-symbols-outlined text-[#722f37] text-3xl">policy</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-64">
                    <div className="h-12 border-b border-gray-400 flex items-end justify-center pb-1">
                      <span className="italic font-serif text-gray-400 text-sm opacity-50 select-none">Authorized Signatory</span>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 mt-2 text-center uppercase">Invigilator's Signature</p>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-gray-300 flex justify-between items-center text-[10px] text-gray-500 uppercase tracking-widest font-medium">
                  <p>© 2024 Remington College - Medical Admissions Portal</p>
                  <p>Ref ID: ADM-DOC-{applicationId.substring(0,8).toUpperCase()}-X</p>
                </div>
              </footer>

            </div>
          </div>
        )}

      </main>

      {/* Floating Help Button (Non-Printable) */}
      <div className="fixed bottom-8 right-8 no-print flex flex-col gap-2">
        <div className="bg-[#1e293b] p-4 rounded-xl shadow-lg border border-surface-variant max-w-xs text-sm mb-2 transform transition-all hover:scale-105">
          <p className="font-bold text-primary mb-1">Pro Tip:</p>
          <p className="text-text-secondary">For best results, ensure "Background Graphics" is checked in your browser's print settings.</p>
        </div>
      </div>
    </div>
  );
}
