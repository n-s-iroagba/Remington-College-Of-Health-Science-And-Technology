import Link from 'next/link';
import { ROUTES } from './config/routes';

export default function LandingPage() {
  return (
    <div className="selection:bg-primary-container selection:text-white min-h-screen flex flex-col">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-surface-variant">
        <div className="flex justify-between items-center h-20 px-8 max-w-[1440px] mx-auto">
          <div className="text-2xl font-bold text-surface tracking-tight">
            Remington College
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <Link href={ROUTES.LANDING} className="text-sm text-primary font-bold border-b-2 border-primary pb-1 transition-all">
              Admissions
            </Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
              Academics
            </Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
              Research
            </Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
              Campus Life
            </Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
              About
            </Link>
          </nav>
          <Link 
            href={ROUTES.AUTH.LOGIN}
            data-testid="link-apply-nav"
            className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-lg text-sm font-bold shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] transition-all"
          >
            Apply Now
          </Link>
        </div>
      </header>

      <main className="pt-20 flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[870px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(128,0,32,0.15),transparent),radial-gradient(circle_at_bottom_left,rgba(128,0,32,0.05),transparent)]"></div>
          <div className="relative z-10 max-w-[1440px] mx-auto px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary mb-8">
              <span className="text-sm uppercase tracking-widest font-semibold">2024 Enrollment Open</span>
            </div>
            <h1 className="text-5xl md:text-6xl text-white font-bold mb-6 leading-tight max-w-4xl mx-auto">
              Remington College of <span className="text-primary">Health Science</span> and Technology Admissions Portal
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-10">
              Your journey toward medical excellence begins here. Access our streamlined administrative portal to manage applications, track credentials, and connect with faculty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={ROUTES.AUTH.REGISTER} data-testid="link-apply-hero" className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-xl text-xl font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:scale-105 active:scale-95 transition-all">
                Start Application
              </Link>
              <Link href={ROUTES.LANDING} className="border border-surface-variant hover:bg-secondary text-white px-8 py-4 rounded-xl text-xl font-medium transition-all flex items-center justify-center gap-2">
                View Programs <span>→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Bento Grid Feature Overview */}
        <section className="py-32 bg-background">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="mb-16">
              <h2 className="text-4xl font-bold text-white mb-4">Admissions Path</h2>
              <div className="w-20 h-1 bg-primary"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Major Program Card */}
              <div className="md:col-span-8 bg-secondary border border-surface-variant p-8 rounded-xl flex flex-col justify-between hover:border-primary transition-all group hover:-translate-y-1">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded text-sm font-bold">Priority Status</span>
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-4">Academic Programs</h3>
                  <p className="text-base text-text-secondary mb-6">Explore our diverse range of health science degrees, from Nursing Excellence to Advanced Radiography. Each program is curated for high-efficiency clinical training.</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background p-4 rounded-lg border border-surface-variant">
                      <div className="text-primary font-bold mb-1">BSN</div>
                      <div className="text-sm text-text-secondary">Bachelor of Nursing</div>
                    </div>
                    <div className="bg-background p-4 rounded-lg border border-surface-variant">
                      <div className="text-primary font-bold mb-1">DPT</div>
                      <div className="text-sm text-text-secondary">Physical Therapy</div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <Link className="text-primary font-bold inline-flex items-center gap-2 group-hover:gap-4 transition-all" href={ROUTES.LANDING}>
                    Download Prospectus <span>↓</span>
                  </Link>
                </div>
              </div>

              {/* Steps Card */}
              <div className="md:col-span-4 bg-secondary border border-surface-variant p-8 rounded-xl flex flex-col hover:border-primary transition-all hover:-translate-y-1">
                <h3 className="text-2xl font-medium text-white mb-6">Steps to Apply</h3>
                <ul className="space-y-6 flex-grow">
                  <li className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-bold text-sm">1</span>
                    <div>
                      <p className="text-white font-bold">Profile Creation</p>
                      <p className="text-sm text-text-secondary">Setup your portal credentials.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-bold text-sm">2</span>
                    <div>
                      <p className="text-white font-bold">Document Upload</p>
                      <p className="text-sm text-text-secondary">Transcripts and Certifications.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full border border-primary text-primary flex items-center justify-center font-bold text-sm">3</span>
                    <div>
                      <p className="text-white font-bold">Faculty Interview</p>
                      <p className="text-sm text-text-secondary">Virtual department assessment.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10"></div>
          <div className="max-w-[1440px] mx-auto px-8 text-center relative z-10">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Lead in Health Science?</h2>
            <p className="text-lg text-text-secondary mb-12 max-w-2xl mx-auto">
              Join an institution committed to surgical precision, administrative excellence, and human compassion.
            </p>
            <Link href={ROUTES.AUTH.LOGIN} data-testid="link-apply-cta" className="bg-primary hover:bg-primary-hover text-white px-12 py-5 rounded-full text-2xl font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:shadow-2xl transition-all">
              Initialize Enrollment Portal
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-surface-variant">
        <div className="flex flex-col md:flex-row justify-between items-center py-8 px-8 max-w-[1440px] mx-auto">
          <div className="mb-6 md:mb-0">
            <div className="text-xl font-bold text-surface mb-2">Remington College</div>
            <div className="text-sm text-text-secondary">© 2024 Remington College. All rights reserved. Built for Medical Excellence.</div>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">Privacy Policy</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">Terms of Service</Link>
            <Link href={ROUTES.LANDING} className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">Contact Us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
