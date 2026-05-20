import React, { useEffect, useState } from 'react';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('course');

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const sections = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-x-32', '-translate-x-32', 'scale-95');
            entry.target.classList.add('opacity-100', 'translate-x-0', 'scale-100');
            
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const navTabs = [
    { id: 'course', label: 'Course' },
    { id: 'certificate', label: 'Certificate' },
    { id: 'enroll', label: 'Why Enroll' },
    { id: 'about', label: 'About Us' },
  ];

  return (
<div className="bg-[#030206] text-gray-300 font-sans antialiased selection:bg-[#581c87] selection:text-white min-h-screen relative overflow-x-hidden">
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] bg-gradient-to-b from-[#4c1d95]/20 via-[#1e1b4b]/10 to-transparent blur-[150px] pointer-events-none animate-[pulse_6s_infinite_ease-in-out]" />

{/* IISPPR Logo (Top Left Corner) */}
<div className=" z-[60]">
  <div className=" top-8 left-30 text-7xl font-black  uppercase select-none mx-10 my-6 ">
    <span className="bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#6366f1] bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
      IISPPR
    </span>
  </div>
</div>      <div className="fixed top-6 left-0 right-0 z-50 max-w-xl mx-auto px-4">
        <nav className="bg-[#0b0a10]/80 backdrop-blur-xl border border-[#581c87]/30 p-1.5 rounded-full shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex justify-between gap-1 relative overflow-hidden">
          <a href="#course" className="flex-1 text-center py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-500 relative z-10 text-gray-400 hover:text-white hover:bg-white/5">Course</a>
          <a href="#certificate" className="flex-1 text-center py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-500 relative z-10 text-gray-400 hover:text-white hover:bg-white/5">Certificate</a>
          <a href="#enroll" className="flex-1 text-center py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-500 relative z-10 text-gray-400 hover:text-white hover:bg-white/5">Why Enroll</a>
          <a href="#about" className="flex-1 text-center py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-500 relative z-10 text-gray-400 hover:text-white hover:bg-white/5">About Us</a>
        </nav>
      </div>
      {/* Main Container*/}
      <div className="max-w-6xl mx-auto px-6 pt-18 pb-24 space-y-40 relative z-10">

        {/* 1. COMPONENT: ABOUT THE ULTIMATE COURSE (Slides in from LEFT) */}
        <section 
          id="course" 
          className="scroll-animate opacity-0 -translate-x-32 scale-95 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] space-y-14 scroll-mt-30"
        >
          {/* Header Concept */}
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3b0764]/30 border border-[#581c87]/40 text-[#c084fc] text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] animate-ping"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#a855f7] absolute"></span> IISPPR Academy
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              About The <span className="bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#6366f1] bg-clip-text text-transparent animate-pulse">Ultimate Course</span>
            </h2>
            <p className="text-[#9ca3af] leading-relaxed text-xl max-w-3xl">
As part of this course, participants who demonstrate exceptional critical thinking, research skills, and policy analysis will be recognized at the highest level.

            </p>
          </div>

{/* CURRICULUM MATRIX */}
<div className="relative group">
  <div className="absolute -inset-1 bg-gradient-to-r from-[#7e22ce]/20 to-[#312e81]/20 rounded-2xl blur-xl opacity-70 animate-[pulse_4s_infinite_ease-in-out] group-hover:opacity-100 group-hover:from-[#a855f7]/40 transition-all duration-700" />
  
  <div className="relative bg-gradient-to-b from-[#0b0a10]/95 via-[#0e0d14]/98 to-[#050508]/95 backdrop-blur-2xl border border-[#581c87]/20 p-8 md:p-12 rounded-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 group-hover:border-[#a855f7]/40 overflow-hidden">
    <div className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.6s_ease-in-out] pointer-events-none" />
    
    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2e1065]/60 pb-8 mb-10 gap-6 relative z-10">
      <div>
        <div className="text-xs text-[#d8b4fe] tracking-widest uppercase font-bold">Curriculum Matrix</div>
        <h3 className="text-2xl font-bold text-white mt-1">Structured For Absolute Mastery</h3>
      </div>
      
      <button className="relative px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#6b21a8] to-[#4338ca] text-white font-semibold tracking-wide shadow-xl shadow-purple-950/40 hover:brightness-110 active:scale-[0.98] transition-all duration-300 border border-[#a855f7]/40 overflow-hidden">
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shine_3s_infinite_ease-in-out]" />
        <span className="relative z-10">Explore Full Syllabus Matrix</span>
      </button>
    </div>

    <div className="grid md:grid-cols-3 gap-6 relative z-10">
      {/* CARD 1 */}
      <div className="p-6 rounded-xl border border-[#1e1b4b]/80 bg-[#07060a]/90 hover:border-[#a855f7]/50 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]  transition-all duration-500 group/item hover:-translate-y-1.5">
        <div className="text-xs text-[#a855f7] font-mono font-bold mb-3 tracking-widest transition-transform duration-300 group-hover/item:translate-x-1">PHASE 01</div>
        <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-[#c084fc] transition-colors">Understanding and Writing a Literature Review
</h4>
        <p className="text-[#9ca3af] text-sm leading-relaxed">Foundations, Types & Conducting Steps

</p>
      </div>
      
      {/* CARD 2 */}
      <div className="p-6 rounded-xl border border-[#1e1b4b]/80 bg-[#07060a]/90 hover:border-[#a855f7]/50 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] animate-[pulse_5s_infinite_ease-in-out_1s] transition-all duration-500 group/item hover:-translate-y-1.5">
        <div className="text-xs text-[#a855f7] font-mono font-bold mb-3 tracking-widest transition-transform duration-300 group-hover/item:translate-x-1">PHASE 02</div>
        <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-[#c084fc] transition-colors">Searching and Identifying Relevant Literature
</h4>
        <p className="text-[#9ca3af] text-sm leading-relaxed">Translating complex methodologies into real-world, high-performance production toolkits.</p>
      </div>
      
      {/* CARD 3 */}
      <div className="p-6 rounded-xl border border-[#1e1b4b]/80 bg-[#07060a]/90 hover:border-[#a855f7]/50 shadow-lg hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]  transition-all duration-500 group/item hover:-translate-y-1.5">
        <div className="text-xs text-[#a855f7] font-mono font-bold mb-3 tracking-widest transition-transform duration-300 group-hover/item:translate-x-1">PHASE 03</div>
        <h4 className="text-white font-bold text-lg mb-2 group-hover/item:text-[#c084fc] transition-colors">Organizing and Analyzing Literature
</h4>
        <p className="text-[#9ca3af] text-sm leading-relaxed">Architecting your legacy project with 1:1 elite mentorship for industry domination.</p>
      </div>
    </div>

    <div className="mt-10 pt-8 border-t border-[#2e1065]/60 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center relative z-10">
      {/* STAT 1 */}
      <div className="group/stat transition-all duration-300 hover:scale-105">
        <span className="block text-3xl font-extrabold text-white tracking-tight group-hover/stat:text-[#c084fc] transition-colors">40+ Hours</span>
        <span className="text-xs text-[#6b7280] uppercase tracking-wider font-semibold mt-1 block">Premium Content</span>
      </div>
      {/* STAT 2 */}
      <div className="group/stat transition-all duration-300 hover:scale-105">
        <span className="block text-3xl font-extrabold text-white tracking-tight group-hover/stat:text-[#c084fc] transition-colors">1:1 Elite</span>
        <span className="text-xs text-[#6b7280] uppercase tracking-wider font-semibold mt-1 block">Mentorship</span>
      </div>
      {/* STAT 3 */}
      <div className="group/stat transition-all duration-300 hover:scale-105">
        <span className="block text-3xl font-extrabold text-white tracking-tight group-hover/stat:text-[#c084fc] transition-colors">12+ Weeks</span>
        <span className="text-xs text-[#6b7280] uppercase tracking-wider font-semibold mt-1 block">Cohort Duration</span>
      </div>
      {/* STAT 4 */}
      <div className="group/stat transition-all duration-300 hover:scale-105">
        <span className="block text-3xl font-extrabold text-white tracking-tight group-hover/stat:text-[#c084fc] transition-colors">Global</span>
        <span className="text-xs text-[#6b7280] uppercase tracking-wider font-semibold mt-1 block">Alumni Network</span>
      </div>
    </div>
  </div>
</div>        </section>



        {/* 2. COMPONENT: WHY GET RESEARCH CERTIFICATE FROM US (Slides in from RIGHT) */}
        <section 
          id="certificate" 
          className="scroll-animate opacity-0 translate-x-32 scale-95 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] space-y-14 scroll-mt-30"
        >
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              Why Get <span className="bg-gradient-to-r from-[#c084fc] to-[#818cf8] bg-clip-text text-transparent">Research Certificate</span> From Us
            </h2>
            <p className="text-[#9ca3af] text-base">Designed for policy professionals—learn without needing a CS background.

</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-b from-[#0b0a10]/80 to-[#050508]/95 border border-[#581c87]/20 p-8 rounded-2xl transition-all duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.12)] hover:border-[#a855f7]/40 hover:-translate-y-1.5 flex flex-col justify-between group/cert">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#3b0764]/20 flex items-center justify-center border border-[#581c87]/30 mb-6 transition-all duration-300 group-hover/cert:bg-[#581c87]/40 group-hover/cert:border-[#a855f7]/50">
                  <svg className="w-6 h-6 text-[#c084fc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover/cert:text-[#c084fc] transition-colors">Curated Datasets
</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">Access to exclusive public datasets and real-world policy case studies.

</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-b from-[#0b0a10]/80 to-[#050508]/95 border border-[#581c87]/20 p-8 rounded-2xl transition-all duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.12)] hover:border-[#a855f7]/40 hover:-translate-y-1.5 flex flex-col justify-between group/cert">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#3b0764]/20 flex items-center justify-center border border-[#581c87]/30 mb-6 transition-all duration-300 group-hover/cert:bg-[#581c87]/40 group-hover/cert:border-[#a855f7]/50">
                  <svg className="w-6 h-6 text-[#c084fc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover/cert:text-[#c084fc] transition-colors">Applied Focus
</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">Rigorous training specifically tailored for policy and governance contexts.

</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-gradient-to-b from-[#0b0a10]/80 to-[#050508]/95 border border-[#581c87]/20 p-8 rounded-2xl transition-all duration-500 hover:shadow-[0_0_50px_rgba(168,85,247,0.12)] hover:border-[#a855f7]/40 hover:-translate-y-1.5 flex flex-col justify-between group/cert">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#3b0764]/20 flex items-center justify-center border border-[#581c87]/30 mb-6 transition-all duration-300 group-hover/cert:bg-[#581c87]/40 group-hover/cert:border-[#a855f7]/50">
                  <svg className="w-6 h-6 text-[#c084fc]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover/cert:text-[#c084fc] transition-colors">Small Cohorts
</h3>
                <p className="text-[#9ca3af] text-sm leading-relaxed">Intimate learning environments for personalized 1-on-1 guidance.

</p>
              </div>
            </div>
          </div>
        </section>
        {/* 3. COMPONENT: WHY SHOULD ENROLL (Slides in from LEFT) */}
        <section 
          id="enroll" 
          className="scroll-animate opacity-0 -translate-x-32 scale-95 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] relative rounded-3xl scroll-mt-30 overflow-hidden border border-[#581c87]/30 p-8 md:p-14 bg-gradient-to-br from-[#0c0a12] to-[#040407] shadow-[0_20px_50px_rgba(0,0,0,0.8)] group"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#6b21a8]/10 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
          
          <div className="max-w-3xl space-y-8 relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Why You Should <span className="text-[#c084fc]">Enroll Now</span>
            </h2>
            <p className="text-[#9ca3af] text-lg leading-relaxed">
              This is not just another theoretical cohort. It’s an elite ecosystem meticulously crafted to accelerate your growth trajectory with execution templates.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 pt-2">
              {/* Item 1 */}
              <div className="flex items-start gap-4 group/list">
                <span className="text-[#a855f7] text-xl mt-0.5 transition-transform duration-300 group-hover/list:scale-125 group-hover/list:text-[#c084fc]">✦</span>
                <div>
                  <h4 className="font-bold text-white tracking-wide">Data Analysts & Research Professionals
</h4>
                  <p className="text-sm text-[#9ca3af] mt-1.5 leading-relaxed">Seeking to strengthen quantitative skills for evidence-based analysis, forecasting, and impact evaluation.

</p>
                </div>
              </div>
              {/* Item 2 */}
              <div className="flex items-start gap-4 group/list">
                <span className="text-[#a855f7] text-xl mt-0.5 transition-transform duration-300 group-hover/list:scale-125 group-hover/list:text-[#c084fc]">✦</span>
                <div>
                  <h4 className="font-bold text-white tracking-wide">Graduate Students
</h4>
                  <p className="text-sm text-[#9ca3af] mt-1.5 leading-relaxed">Aspiring to careers in public policy, governance, or advanced data analytics.

</p>
                </div>
              </div>
              {/* Item 3 */}
              <div className="flex items-start gap-4 group/list">
                <span className="text-[#a855f7] text-xl mt-0.5 transition-transform duration-300 group-hover/list:scale-125 group-hover/list:text-[#c084fc]">✦</span>
                <div>
                  <h4 className="font-bold text-white tracking-wide">Researchers & Practitioners
</h4>
                  <p className="text-sm text-[#9ca3af] mt-1.5 leading-relaxed">Development practitioners working with public datasets and social impact metrics.

</p>
                </div>
              </div>
              {/* Item 4 */}
              <div className="flex items-start gap-4 group/list">
                <span className="text-[#a855f7] text-xl mt-0.5 transition-transform duration-300 group-hover/list:scale-125 group-hover/list:text-[#c084fc]">✦</span>
                <div>
                  <h4 className="font-bold text-white tracking-wide">Social Entrepreneurs
</h4>
                  <p className="text-sm text-[#9ca3af] mt-1.5 leading-relaxed">Innovators designing data-driven interventions for social good.

</p>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* 4. COMPONENT: ABOUT US (Slides in from RIGHT) */}
        <section 
          id="about" 
          className="scroll-animate opacity-0 translate-x-32 scale-95 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] grid md:grid-cols-2 gap-16 items-center scroll-mt-30 border-t border-[#1f1a2e] pt-20"
        >
          {/* Interactive Quote Dashboard */}
          <div className="relative group/quote">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#9333ea]/20 to-[#4f46e5]/20 rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-all duration-700" />
            
            <div className="border border-[#581c87]/30 p-2 rounded-2xl bg-[#09080e] relative overflow-hidden group-hover:border-[#a855f7]/40 transition-all duration-500">
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shine_4s_infinite_ease-in-out]" />
              
              <div className="bg-gradient-to-tr from-[#0b0a10] to-[#161322] aspect-video rounded-xl flex items-center justify-center p-8 border border-[#1e1b4b]/60 text-center shadow-inner relative z-10">
                <div>
                  <div className="text-[#a855f7] text-6xl mb-2 font-serif opacity-60 transition-transform duration-700 group-hover/quote:rotate-[360deg] inline-block">“</div>
                  <p className="text-[#c084fc] font-medium italic text-base leading-relaxed tracking-wide">
In a world flooded with technical jargons and one-size-fits-all theories, most courses stay trapped in outdated models, ignoring the real need of computational techniques, data modeling, and research methods.

                  </p>
                  <div className="mt-4 text-xs tracking-widest text-[#6b7280] uppercase font-bold">— IISPPR Vsisitory Philosopy</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Dynamic Descriptive Content */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-md bg-[#1e1b4b]/60 border border-[#4338ca]/50 text-[#818cf8] text-xs font-mono tracking-wider uppercase">
              IISPPR ACademy
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              About <span className="bg-gradient-to-r from-[#c084fc] to-[#6366f1] bg-clip-text text-transparent animate-pulse">Us</span>
            </h2>
            <p className="text-[#9ca3af] leading-relaxed text-base">
              The International Institute of SDGs & Public Policy Research (IISPPR) offers a globally structured online program in Public Policy & Data Science, designed for students, professionals, and aspiring researchers.

           </p>
            <p className="text-[#9ca3af] leading-relaxed text-base">
              This flagship course blends rigorous policy analysis with practical data science tools, helping learners understand how policies are shaped—and how to influence them using data, research, and effective communication.

            </p>
            
          </div>
        </section>

      </div>

      {/* Footer Accent */}
      <footer className="border-t border-[#12101a] py-10 text-center text-xs text-[#4b5563] tracking-widest uppercase relative z-10">
        © 2026 IISPPR Academy. Crafted for Excellence.
      </footer>
    </div>
  );
}
