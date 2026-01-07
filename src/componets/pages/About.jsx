// src/components/pages/About.jsx
import React from 'react';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4 animate-fade-in">
            {/* প্রোফাইল কার্ড */}
            <div className="card lg:card-side bg-base-100 shadow-2xl border border-base-200 overflow-hidden">
                {/* বাম পাশ: ইনিশিয়াল বা ইমেজ */}
                <div className="lg:w-1/3 bg-gradient-to-br from-primary to-accent flex items-center justify-center p-12">
                    <h1 className="text-8xl font-black text-white tracking-tighter">RR</h1>
                </div>

                {/* ডান পাশ: ইনফরমেশন */}
                <div className="card-body lg:w-2/3 p-8">
                    <div className="badge badge-primary badge-outline font-bold mb-2 uppercase tracking-widest text-xs">
                        Profile Summary
                    </div>
                    <h2 className="text-4xl font-extrabold text-base-content mb-1">Md. Rajib Reza</h2>
                    <p className="text-lg font-medium text-primary mb-6">Software Engineer (AI & Web Product Development)</p>

                    <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-base-content/50 uppercase tracking-widest">Education</span>
                            <p className="font-semibold italic">B.Sc. in Software Engineering (2025)</p>
                            <p className="text-sm opacity-80">Daffodil International University</p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-base-content/50 uppercase tracking-widest">Specialized In</span>
                            <div className="flex flex-wrap gap-2 mt-1">
                                <span className="badge badge-neutral">Prompt Engineering</span>
                                <span className="badge badge-neutral">FastAPI</span>
                                <span className="badge badge-neutral">QA Testing</span>
                                <span className="badge badge-neutral">React.js</span>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-base-200">
                            <p className="text-base-content/70 italic leading-relaxed">
                                "I am passionate about building AI-driven applications and ensuring product quality. 
                                Ready to contribute to <span className="font-bold text-base-content">IP3 Consulting Limited</span>."
                            </p>
                        </div>
                    </div>

                    <div className="card-actions justify-end mt-8">
                        <button className="btn btn-primary rounded-xl px-8 shadow-lg shadow-primary/20">
                            Download CV
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;