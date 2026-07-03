'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { API } from '../../../../../config/api';
import { ROUTES } from '../../../../../config/routes';
import { apiClient } from '../../../../../lib/api-client';

export default function AdmissionLetter() {
  const params = useParams();
  const router = useRouter();
  const applicationId = params.id as string;

  const { data: documentData, isLoading } = useQuery({
    queryKey: ['documents', 'admission-letter', applicationId],
    queryFn: async () => {
      // Fetch the admission letter data
      const res = await apiClient.get(API.DOCUMENTS.ADMISSION_LETTER(applicationId));
      return res.data;
    },
    retry: 1
  });

  // Mock data fallback for UI consistency if backend missing
  const letter = documentData || {
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    refId: `RC/ADM/2024/${applicationId.substring(0, 4).toUpperCase()}`,
    candidateName: "John Doe",
    addressLine1: "15 Maple Avenue",
    addressLine2: "Springfield",
    programName: "Nursing Science",
    academicSession: "2024/2025",
    acceptanceFee: "50,000",
  };

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] font-sans antialiased flex flex-col min-h-screen">
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
            body { background: white !important; }
            .no-print { display: none !important; }
            .print-container { 
                box-shadow: none !important; 
                margin: 0 !important; 
                border: none !important;
                width: 100% !important;
                height: 100% !important;
                background: white !important;
                color: black !important;
            }
            .dark-print-override .print-container { background: white !important; color: #000 !important; }
            .page-break { page-break-before: always; }
        }

        .watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 0.04;
            pointer-events: none;
            z-index: 0;
            width: 400px;
        }

        .serif-text { font-family: 'Merriweather', serif; }
      `}} />

      {/* Top Navigation Bar (Non-Printable) */}
      <header className="no-print w-full h-16 sticky top-0 z-40 bg-[#1e293b] border-b border-surface-variant flex justify-between items-center px-4 md:px-12">
        <div className="flex items-center gap-4">
          <button onClick={() => router.push(ROUTES.APPLICATION.STATUS)} className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-200">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <span className="font-medium text-white">Admissions Executive Suite</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => window.print()} className="bg-primary text-white py-1.5 px-4 rounded-lg font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 text-sm">
             <span className="material-symbols-outlined text-[18px]">print</span>
             Print Letter
          </button>
        </div>
      </header>

      <div className="flex-grow flex justify-center py-12 px-4 dark-print-override overflow-x-auto">
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center text-primary mt-20">
             <span className="material-symbols-outlined animate-spin text-5xl mb-4">progress_activity</span>
             <p>Generating Admission Letter...</p>
          </div>
        ) : (
          /* Main Letter Canvas */
          <main className="w-full max-w-[210mm] min-h-[297mm] mx-auto print-container shadow-2xl relative overflow-hidden bg-white text-black mb-12">
            
            {/* Formal Decorative Border */}
            <div className="absolute inset-0 border-[16px] border-slate-50 pointer-events-none"></div>
            <div className="absolute inset-[20px] border border-slate-200 pointer-events-none"></div>
            
            {/* Watermark Placeholder (using text for fallback) */}
            <div className="watermark text-center select-none text-[80px] font-bold text-gray-500 leading-none">
              REMINGTON<br/>COLLEGE
            </div>
            
            <div className="relative z-10 p-16 h-full flex flex-col text-black serif-text">
              
              {/* Header Section */}
              <header className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight mb-4 font-sans text-[#722f37]">REMINGTON COLLEGE</h1>
                <div className="mb-4 flex justify-center">
                  <div className="h-20 w-20 border-4 border-[#722f37] rounded-full flex flex-col items-center justify-center p-1 text-[#722f37]">
                    <span className="material-symbols-outlined text-[32px]">health_and_safety</span>
                    <span className="text-[6px] font-bold uppercase text-center font-sans tracking-widest mt-1">Health Science</span>
                  </div>
                </div>
                <address className="not-italic text-sm text-gray-700 leading-relaxed border-b border-gray-200 pb-6 font-sans">
                  122 Academic Way, Medical District, RC 2024<br/>
                  Office of the Registrar | admissions@remington.edu.ng | +234 (0) 800-REMINGTON
                </address>
              </header>

              {/* Document Info & Recipient */}
              <div className="flex justify-between mb-8 text-base">
                <div>
                  <p><strong>Date:</strong> {letter.date}</p>
                  <p><strong>Ref:</strong> {letter.refId}</p>
                </div>
              </div>
              <div className="mb-10 text-base leading-relaxed">
                <p><strong>{letter.candidateName}</strong></p>
                <p>{letter.addressLine1}</p>
                <p>{letter.addressLine2}</p>
              </div>

              {/* Subject Line */}
              <div className="text-center mb-8">
                <h2 className="text-lg font-bold underline uppercase">OFFER OF PROVISIONAL ADMISSION FOR THE {letter.academicSession} ACADEMIC SESSION</h2>
              </div>

              {/* Letter Body */}
              <article className="flex-grow space-y-6 text-justify leading-relaxed text-base">
                <p>Dear {letter.candidateName.split(' ')[0]},</p>
                <p>We are pleased to inform you that following the recent screening exercise and review of your academic credentials, you have been offered <strong>Provisional Admission</strong> into the Bachelor of Science program in <strong>{letter.programName}</strong> at Remington College for the {letter.academicSession} Academic Session.</p>
                
                <p>This offer is subject to the following conditions and requirements, which must be fulfilled prior to final registration and matriculation:</p>
                <ul className="list-decimal pl-8 space-y-3 font-sans">
                  <li><strong>Payment of Acceptance Fee:</strong> A non-refundable fee of N{letter.acceptanceFee} must be paid through the college portal within fourteen (14) days of receiving this letter.</li>
                  <li><strong>Physical Verification:</strong> Submission and physical verification of original O-Level (WAEC/NECO) results and birth certificate at the Academic Affairs Office.</li>
                  <li><strong>Medical Fitness:</strong> Submission of a comprehensive medical fitness certificate from the Remington College Teaching Hospital or a recognized Government General Hospital.</li>
                </ul>
                
                <p>Please note that the College reserves the right to withdraw this offer if it is discovered at any time that you do not possess the entry requirements or have provided false information during the application process.</p>
                <p>Congratulations on your admission to this prestigious institution. We look forward to welcoming you to the Medical District.</p>
              </article>

              {/* Footer / Signature */}
              <footer className="mt-12 flex justify-end">
                <div className="text-center w-64 relative">
                  <div className="mb-4 flex justify-center">
                    <span className="font-serif italic text-3xl text-[#0f172a] opacity-80" style={{ transform: 'rotate(-5deg)', display: 'inline-block' }}>Dr. Sarah Vance</span>
                  </div>
                  <div className="border-t border-black pt-2">
                    <p className="font-bold font-sans">Dr. Sarah Vance</p>
                    <p className="text-sm font-sans text-gray-600">Registrar</p>
                  </div>
                  
                  {/* Official Stamp Placeholder */}
                  <div className="absolute -left-20 top-0 w-24 h-24 border-2 border-slate-300 rounded-full flex flex-col items-center justify-center opacity-40" style={{ transform: 'rotate(12deg)' }}>
                    <span className="text-[10px] text-center font-bold uppercase leading-tight px-2 font-sans text-[#722f37]">Official Stamp<br/>Remington<br/>College</span>
                  </div>
                </div>
              </footer>

            </div>
          </main>
        )}

      </div>
    </div>
  );
}
