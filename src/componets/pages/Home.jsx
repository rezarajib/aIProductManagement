import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi"; // icons এর জন্য (ইন্সটল না থাকলে বাদ দিতে পারেন)

const Home = () => {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-base-100">
            {/* Background Decorative Circles - AI Tech Look */}
            <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

            <div className="hero z-10">
                <div className="hero-content text-center">
                    <div className="max-w-3xl">
                        {/* Status Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/20 mb-8 animate-bounce">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </span>
                            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
                                Software Engineering Graduate 2025
                            </span>
                        </div>

                        {/* Main Heading with Gradient */}
                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                            Building <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI MVPs</span> <br />
                            & <span className="italic underline decoration-primary/30">Software Quality</span>
                        </h1>

                        {/* Description */}
                        <p className="py-6 text-lg md:text-xl text-base-content/70 leading-relaxed max-w-2xl mx-auto">
                            Hi, I'm <span className="text-base-content font-bold">Md. Rajib Reza</span>. 
                            I specialize in building and testing AI product prototypes using 
                            <span className="badge badge-ghost mx-1 font-mono">Python</span> 
                            <span className="badge badge-ghost mx-1 font-mono">React</span> 
                            <span className="badge badge-ghost mx-1 font-mono">FastAPI</span>.
                            Passionate about AI product development at <strong>IP3 Consulting Limited</strong>.
                        </p>

                        {/* Action Buttons */}
                        <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
                            <Link 
                                to="/ai-prototype" 
                                className="btn btn-primary btn-lg px-8 rounded-2xl shadow-xl hover:scale-105 transition-transform group"
                            >
                                AI Prototype 
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                            
                            <Link 
                                to="/qa-dashboard" 
                                className="btn btn-outline btn-lg px-8 rounded-2xl hover:bg-neutral hover:text-white transition-all"
                            >
                                QA Reports & Metrics
                            </Link>
                        </div>

                        {/* Quick Stats - যা আপনার সিভিকে রিপ্রেজেন্ট করে */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16 border-t border-base-300 pt-10">
                            <div>
                                <div className="text-3xl font-bold text-primary italic">2+</div>
                                <div className="text-xs uppercase tracking-widest opacity-60">Projects Built</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-primary italic">100%</div>
                                <div className="text-xs uppercase tracking-widest opacity-60">QA Focus</div>
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <div className="text-3xl font-bold text-primary italic">AI/ML</div>
                                <div className="text-xs uppercase tracking-widest opacity-60">Specialization</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;