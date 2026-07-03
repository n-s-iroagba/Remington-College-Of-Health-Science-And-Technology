'use client';

import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { API } from '../../../config/api';
import { ROUTES } from '../../../config/routes';
import { apiClient } from '../../../lib/api-client';

export default function AdmissionStatus() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fetch Current User
  const { data: user } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const res = await apiClient.get(API.AUTH.ME);
      return res.data;
    }
  });

  // Fetch Applicant's Application
  const { data: applications, isLoading } = useQuery({
    queryKey: ['applications', 'my'],
    queryFn: async () => {
      const res = await apiClient.get(API.APPLICATIONS.MY);
      return res.data;
    },
    enabled: !!user,
  });

  const application = applications && applications.length > 0 ? applications[0] : null;

  // Mock scoring for UI if backend returns empty or null for now
  const aggregateScore = application?.score ? application.score.totalScore : "88.5";
  const programName = "Medical Sciences"; 
  const isAdmitted = application?.status === 'ADMITTED' || application?.status === 'ACCEPTANCE_PAID';

  // Confetti Animation Effect
  useEffect(() => {
    if (!isAdmitted) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Particle {
      x: number;
      y: number;
      size: number;
      speed: number;
      color: string;
      rotation: number;
      rotationSpeed: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height - canvas!.height;
        this.size = Math.random() * 6 + 2;
        this.speed = Math.random() * 2 + 1;
        this.color = Math.random() > 0.5 ? '#722F37' : '#ffb2b8';
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 5;
      }
      update() {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;
        if (this.y > canvas!.height) {
          this.y = -20;
          this.x = Math.random() * canvas!.width;
        }
      }
      draw() {
        ctx!.save();
        ctx!.translate(this.x, this.y);
        ctx!.rotate(this.rotation * Math.PI / 180);
        ctx!.fillStyle = this.color;
        ctx!.globalAlpha = 0.6;
        ctx!.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx!.restore();
      }
    }

    for (let i = 0; i < 40; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isAdmitted]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0b1326] flex items-center justify-center text-primary">
        <span className="material-symbols-outlined animate-spin text-4xl">progress_activity</span>
      </div>
    );
  }

  return (
    <div className="bg-[#0b1326] text-[#dae2fd] font-sans overflow-x-hidden min-h-screen selection:bg-primary-hover selection:text-white">
      {/* TopAppBar */}
      <header className="bg-[#0b1326] w-full top-0 border-b border-surface-variant z-50 fixed">
        <div className="flex justify-between items-center px-4 md:px-12 h-16 w-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[28px]">school</span>
            <h1 className="text-2xl font-bold text-primary">Remington College</h1>
          </div>
          <div className="w-10 h-10 rounded-full border border-surface-variant overflow-hidden bg-secondary flex items-center justify-center">
             <span className="material-symbols-outlined text-text-secondary">person</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 px-4 max-w-lg mx-auto space-y-8">
        
        {/* Hero Section with Background Animation Effect */}
        {isAdmitted ? (
          <section className="relative overflow-hidden rounded-xl p-8 text-center bg-[#131b2e] border border-surface-variant shadow-[0_0_80px_-20px_rgba(114,47,55,0.4)]">
            <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full pointer-events-none z-[1]"></canvas>
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/20 mb-2">
                <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
              </div>
              <h2 className="text-3xl font-semibold text-white tracking-tight">Congratulations!</h2>
              <p className="text-base text-text-secondary max-w-xs mx-auto">
                  You have been offered Provisional Admission into <span className="text-primary font-semibold">{programName}</span> for the 2024/2025 Academic Session.
              </p>
            </div>
          </section>
        ) : (
          <section className="relative overflow-hidden rounded-xl p-8 text-center bg-[#131b2e] border border-surface-variant">
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-surface-variant mb-2">
                <span className="material-symbols-outlined text-text-secondary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
              </div>
              <h2 className="text-2xl font-semibold text-white tracking-tight">Status Pending</h2>
              <p className="text-sm text-text-secondary max-w-xs mx-auto">
                  Your application is currently under review or awaiting examination. Please check back later.
              </p>
            </div>
          </section>
        )}

        {/* Stats Card: Aggregate Score */}
        {application?.status !== 'DRAFT' && application?.status !== 'PAID' && application?.status !== 'SUBMITTED' && (
          <section className="grid grid-cols-1 gap-6">
            <div className="bg-[#1e293b] p-6 rounded-xl border border-surface-variant flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-text-secondary uppercase">Aggregate Score</p>
                <h3 className="text-5xl font-semibold text-white">{aggregateScore}<span className="text-primary text-xl ml-1">%</span></h3>
              </div>
              <div className="h-16 w-16 rounded-full border-4 border-primary flex items-center justify-center relative">
                <div className="absolute inset-0 border-4 border-primary rounded-full" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 88%, 0 88%)' }}></div>
                <span className="material-symbols-outlined text-primary">analytics</span>
              </div>
            </div>
          </section>
        )}

        {/* Progress Timeline (Contextual Brand Element) */}
        <section className="space-y-4 px-2">
          <h4 className="text-xs font-semibold text-text-secondary uppercase">Application Progress</h4>
          <div className="relative h-1 bg-surface-variant rounded-full overflow-hidden">
            <div className={`absolute h-full bg-primary ${isAdmitted ? 'w-2/3' : 'w-1/3'}`}></div>
          </div>
          <div className="flex justify-between items-center text-xs text-[#abb9d2] font-medium">
            <div className="flex items-center gap-1 text-primary">
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              <span>Applied</span>
            </div>
            <div className={`flex items-center gap-1 ${isAdmitted ? 'text-primary' : 'opacity-40'}`}>
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: isAdmitted ? "'FILL' 1" : "" }}>{isAdmitted ? 'check_circle' : 'pending'}</span>
              <span>Admitted</span>
            </div>
            <div className={`flex items-center gap-1 ${application?.status === 'ACCEPTANCE_PAID' ? 'text-primary' : 'opacity-40'}`}>
              <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: application?.status === 'ACCEPTANCE_PAID' ? "'FILL' 1" : "" }}>{application?.status === 'ACCEPTANCE_PAID' ? 'check_circle' : 'pending'}</span>
              <span>Enrolled</span>
            </div>
          </div>
        </section>

        {/* Next Steps Section */}
        <section className="space-y-4">
          <h4 className="text-xl font-medium text-white px-2">Next Steps</h4>
          <div className="space-y-4">
            
            {/* Primary CTA */}
            {isAdmitted && application?.status !== 'ACCEPTANCE_PAID' && (
              <Link href={`${ROUTES.PAYMENT.CHECKOUT}?type=acceptance`} className="w-full bg-primary text-white py-5 px-6 rounded-xl text-xl flex items-center justify-between group active:scale-[0.98] transition-transform duration-150 border-t border-white/20">
                <div className="text-left">
                  <span className="block text-white font-bold">Accept Offer</span>
                  <span className="block text-[14px] opacity-80 font-normal">Pay Acceptance Fee (₦50,000)</span>
                </div>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
            )}

            {/* Secondary Disabled CTA */}
            <div className="relative group">
              {application?.status === 'ACCEPTANCE_PAID' ? (
                <Link href={ROUTES.DOCUMENTS.ADMISSION_LETTER(application.id)} className="w-full bg-success/20 text-success py-5 px-6 rounded-xl border border-success/40 flex items-center justify-between transition-all duration-150 hover:bg-success/30">
                  <div className="text-left">
                    <span className="block font-bold">Download Admission Letter</span>
                    <span className="block text-[12px] font-normal italic">Ready for download</span>
                  </div>
                  <span className="material-symbols-outlined">download</span>
                </Link>
              ) : (
                <button className="w-full bg-[#222a3d] text-[#abb9d2]/40 py-5 px-6 rounded-xl border border-surface-variant/30 flex items-center justify-between cursor-not-allowed" disabled>
                  <div className="text-left">
                    <span className="block font-bold">Download Admission Letter</span>
                    <span className="block text-[12px] font-normal italic">Unlocks after payment</span>
                  </div>
                  <span className="material-symbols-outlined">lock</span>
                </button>
              )}
            </div>

            {application?.status !== 'ACCEPTANCE_PAID' && (
              <div className="mt-4 pt-4 border-t border-surface-variant">
                <Link href={ROUTES.DASHBOARD.APPLICANT} className="w-full text-center block text-text-secondary hover:text-white py-3 text-sm transition-colors">
                  Return to Dashboard
                </Link>
              </div>
            )}

          </div>
        </section>

        {/* Institutional Trust Message */}
        <footer className="text-center pt-8 opacity-50 space-y-2">
          <p className="text-xs">Remington College Office of Admissions</p>
          <p className="text-[10px]">Academic Year 2024/2025 • Ver. 4.1.2</p>
        </footer>

      </main>

      {/* BottomNavBar for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-[#171f33] border-t border-surface-variant shadow-lg">
        <Link href={ROUTES.DASHBOARD.APPLICANT} className="flex flex-col items-center justify-center text-text-secondary hover:text-primary transition-colors">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[12px] font-semibold">Home</span>
        </Link>
        <Link href={ROUTES.APPLICATION.STATUS} className="flex flex-col items-center justify-center bg-primary/20 text-primary rounded-full px-4 py-1 duration-150">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
          <span className="text-[12px] font-semibold">Status</span>
        </Link>
      </nav>
    </div>
  );
}
