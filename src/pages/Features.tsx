import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Award,
  Brain,
  Wrench,
  Code2,
  ShoppingBag,
  Briefcase,
  BarChart3,
  Monitor,
  Globe,
  Shield,
  Search,
  ArrowRight,
  CheckCircle2,
  Star,
  X,
  Check,
  AlertCircle,
  Cpu,
  Sparkles,
} from "lucide-react";
import { COURSES } from "@/constants";
import { formatCurrency, cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function FeaturesWebGLShader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (!gl) return;

    let animationFrameId: number;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;

      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                 -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
          dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 a0 = x - floor(x + 0.5);
        vec3 g = a0 * vec3(x0.x,x12.xz) + h * vec3(x0.y,x12.yw);
        return 130.0 * dot(m, g);
      }

      void main() {
          vec2 uv = v_texCoord;
          float t = u_time * 0.15;
          
          float n1 = snoise(uv * 3.0 + vec2(t, t * 0.5)) * 0.5 + 0.5;
          float n2 = snoise(uv * 2.0 - vec2(t * 0.3, t)) * 0.5 + 0.5;
          float n3 = snoise(uv * 4.0 + vec2(sin(t), cos(t))) * 0.5 + 0.5;
          
          vec3 color1 = vec3(0.145, 0.388, 0.922); // #2563EB
          vec3 color2 = vec3(0.024, 0.714, 0.831); // #06B6D4
          vec3 color3 = vec3(0.07, 0.11, 0.18);    // #070D18
          
          vec3 baseColor = mix(color3, color1, n1);
          vec3 finalColor = mix(baseColor, color2, n2 * 0.6);
          
          float shimmer = pow(n3, 10.0) * 0.4;
          finalColor += shimmer * color2;
          
          float vignette = 1.0 - length(uv - 0.5) * 0.6;
          
          gl_FragColor = vec4(finalColor * vignette, 1.0);
      }
    `;

    function compileShader(type: number, source: string) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    }

    const vertShader = compileShader(gl.VERTEX_SHADER, vs);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLocation = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLocation);
    gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

    const uTimeLocation = gl.getUniformLocation(program, "u_time");
    const uResLocation = gl.getUniformLocation(program, "u_resolution");

    function resize() {
      if (!canvas) return;
      const displayWidth = canvas.clientWidth || window.innerWidth;
      const displayHeight = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
        canvas.width = displayWidth;
        canvas.height = displayHeight;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    resize();
    window.addEventListener("resize", resize);

    const startTime = performance.now();
    function render(t: number) {
      resize();
      if (uTimeLocation) gl.uniform1f(uTimeLocation, (t - startTime) * 0.001);
      if (uResLocation) gl.uniform2f(uResLocation, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

const featureCategories = [
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certification", label: "Certification", icon: Award },
  { id: "ai", label: "AI Learning", icon: Brain },
  { id: "services", label: "IT Services", icon: Wrench },
  { id: "career", label: "Career", icon: Briefcase },
];

const allFeatures = [
  {
    category: "education",
    title: "Computer Education Academy",
    description: "Comprehensive IT learning with 280+ structured courses from basic computing to advanced programming, covering MS Office, Tally, web development, graphic design, and digital marketing.",
    icon: GraduationCap,
    benefits: ["280+ structured courses", "Video + live sessions", "Hands-on projects", "Expert instructors", "Beginner to advanced"],
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=350&fit=crop",
  },
  {
    category: "certification",
    title: "Professional Certification Center",
    description: "Industry-recognized certification programs with online exams, practice tests, skill assessments, and verified digital certificates accepted by 5000+ employers.",
    icon: Award,
    benefits: ["Online proctored exams", "Practice test library", "Digital certificates", "Verification portal", "Employer-trusted credentials"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=350&fit=crop",
  },
  {
    category: "ai",
    title: "AI Learning & Technical Assistant",
    description: "Your 24/7 intelligent learning companion that answers technical questions, personalizes your learning path, provides career recommendations, and helps troubleshoot IT issues.",
    icon: Brain,
    benefits: ["24/7 doubt resolution", "Personalized study plans", "Technical troubleshooting", "Career recommendations", "IT skill assessment"],
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&h=350&fit=crop",
  },
  {
    category: "services",
    title: "Hardware & Repair Services",
    description: "Complete computer maintenance ecosystem with on-site repair booking, AMC contracts, hardware diagnostics, spare parts marketplace, and professional technicians.",
    icon: Wrench,
    benefits: ["On-site repair booking", "AMC management", "Hardware diagnostics", "Spare parts store", "Service tracking"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=350&fit=crop",
  },
  {
    category: "career",
    title: "Career & Placement Hub",
    description: "End-to-end career development platform with AI-powered resume builder, job portal with 500+ listings, interview preparation, internship opportunities, and dedicated placement support.",
    icon: Briefcase,
    benefits: ["AI resume builder", "500+ job listings", "Mock interviews", "Internship portal", "Placement assistance"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=350&fit=crop",
  },
];

const capabilities = [
  { id: "marketplace", icon: Globe, title: "IT Services Marketplace", desc: "Hire verified IT professionals for web development, networking, and cloud setup." },
  { id: "store", icon: ShoppingBag, title: "Computer Store", desc: "Buy laptops, accessories, networking gear, and software licenses at competitive prices." },
  { id: "institute", icon: Monitor, title: "Institute Management", desc: "Complete management system for training institutes with batch, fee, and performance tracking." },
  { id: "analytics", icon: BarChart3, title: "Analytics Dashboard", desc: "Powerful business and learning intelligence with detailed reports and actionable insights." },
  { id: "cyber", icon: Shield, title: "Cybersecurity Training", desc: "Ethical hacking, network security, and cybersecurity programs for IT professionals." },
  { id: "support", icon: Code2, title: "Software Support", desc: "Professional software installation, OS setup, remote support, and license management." },
  { id: "roadmaps", icon: Brain, title: "Career Roadmaps", desc: "AI-curated career paths for every IT discipline with skill gap analysis and recommendations." },
  { id: "student", icon: CheckCircle2, title: "Student Management", desc: "Track attendance, performance, assignments, and progress for individual students or batches." },
];

export default function Features() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("education");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("All");
  const [selectedLevelFilter, setSelectedLevelFilter] = useState("All");
  const [selectedCap, setSelectedCap] = useState<string | null>(null);

  // Enrollment Modal states
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<{ title: string; price: number } | null>(null);
  const [enrollForm, setEnrollForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [enrollLoading, setEnrollLoading] = useState(false);

  // Custom Capability Form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formDetails, setFormDetails] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const cleanHash = hash.replace("#", "");
        if (cleanHash === "certifications" || cleanHash === "certification") {
          setActiveCategory("certification");
        } else if (cleanHash === "services") {
          setActiveCategory("services");
        } else if (cleanHash === "career") {
          setActiveCategory("career");
        } else if (cleanHash === "education") {
          setActiveCategory("education");
        } else if (cleanHash === "ai") {
          setActiveCategory("ai");
        }
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const activeFeature = allFeatures.find((f) => f.category === activeCategory);

  const courseCategories = ["All", ...Array.from(new Set(COURSES.map((c) => c.category)))];
  const courseLevels = ["All", "beginner", "intermediate", "advanced"];

  const filteredCourses = COURSES.filter((c) => {
    const matchesSearch =
      !searchTerm ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategoryFilter === "All" || c.category === selectedCategoryFilter;
    const matchesLevel = selectedLevelFilter === "All" || c.level === selectedLevelFilter;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const openEnrollModal = (course: { title: string; price: number }) => {
    if (!isLoggedIn) {
      toast.error("Please sign in to enroll in courses.");
      navigate("/login");
      return;
    }
    setSelectedCourse(course);
    setEnrollForm({ name: user?.name || "", email: user?.email || "", phone: "", notes: "" });
    setEnrollModalOpen(true);
  };

  const submitEnrollment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      toast.error("Please sign in to enroll in courses.");
      navigate("/login");
      return;
    }
    if (!enrollForm.name || !enrollForm.email) {
      toast.error("Please fill in your name and email address.");
      return;
    }
    setEnrollLoading(true);
    setTimeout(() => {
      setEnrollLoading(false);
      setEnrollModalOpen(false);
      toast.success(`🎉 Successfully enrolled in "${selectedCourse?.title}"!`);
      setTimeout(() => navigate("/dashboard"), 1200);
    }, 1200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      toast.error("Please sign in to submit inquiries.");
      navigate("/login");
      return;
    }
    if (!formName || !formEmail) {
      toast.error("Please fill in Name and Email address.");
      return;
    }
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      toast.success("✨ Request submitted successfully! Our team will contact you shortly.");
      setSelectedCap(null);
      setFormName("");
      setFormEmail("");
      setFormDetails("");
    }, 1200);
  };

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
      {/* WebGL Simplex Noise Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <FeaturesWebGLShader />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      <div className="relative z-10">
        {/* Hero Header */}
        <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl mb-6 shadow-md">
            <Star className="w-4 h-4 text-[#06B6D4] animate-pulse" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#06B6D4]">
              Comprehensive Platform Capabilities
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white max-w-4xl mb-4 tracking-tight leading-tight">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Excel in Technology
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            From learning and certification to IT support and career placement, CompuPoint integrates every core tool into a single ecosystem.
          </p>
        </section>

        {/* Feature Category Tabs */}
        <section id="features-tabs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {featureCategories.map(({ id, label, icon: Icon }) => {
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveCategory(id)}
                  className={cn(
                    "flex items-center gap-2.5 px-6 py-3 rounded-2xl text-xs font-bold transition-all duration-200 focus:outline-none",
                    isActive
                      ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-xl shadow-[#2563EB]/30 scale-105"
                      : "bg-white/10 dark:bg-slate-900/60 hover:bg-white/20 border border-white/20 text-slate-300 backdrop-blur-xl"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Feature Preview Card */}
          {activeFeature && (
            <div className="p-8 lg:p-12 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-2xl grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white shadow-lg">
                  <activeFeature.icon className="w-7 h-7" />
                </div>
                <h2 className="font-heading font-extrabold text-3xl text-white">
                  {activeFeature.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeFeature.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeFeature.benefits.map((b) => (
                    <div key={b} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] flex-shrink-0" />
                      <span className="text-xs font-semibold text-slate-200">{b}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <Link
                    to={isLoggedIn ? "/dashboard" : "/register"}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs px-8 py-4 rounded-2xl shadow-xl shadow-[#2563EB]/25 uppercase tracking-wider group"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl aspect-video">
                <img src={activeFeature.image} alt={activeFeature.title} className="w-full h-full object-cover" />
              </div>
            </div>
          )}
        </section>

        {/* More Capabilities Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl text-white mb-3">More Platform Capabilities</h2>
            <p className="text-xs text-slate-300">Click any card below to launch interactive tools or submit inquiries.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map(({ id, icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.03 }}
                onClick={() => setSelectedCap(id)}
                className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl cursor-pointer hover:border-[#06B6D4]/50 group transition-all"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-extrabold text-base text-white mb-2 group-hover:text-[#06B6D4] transition-colors">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{desc}</p>
                <div className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#06B6D4] group-hover:translate-x-1 transition-transform">
                  <span>Open Tool</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#06B6D4]/15 to-transparent border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                Ready to Explore All Features?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Start your 7-day free trial today and access everything CompuPoint has to offer.
              </p>
            </div>
            <Link
              to={isLoggedIn ? "/dashboard" : "/register"}
              className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-2xl shadow-xl shadow-[#2563EB]/30 flex items-center gap-2 group flex-shrink-0"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </section>
      </div>

      {/* Interactive Capability Action Modal */}
      {selectedCap && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 border border-white/20 rounded-3xl shadow-2xl p-6 overflow-hidden text-white">
            <button
              onClick={() => setSelectedCap(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedCap === "marketplace" && (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Globe className="w-5 h-5 text-[#06B6D4]" />
                  <h3 className="text-lg font-extrabold text-white font-heading">IT Services Inquiries</h3>
                </div>
                <p className="text-xs text-slate-300">Hire certified CompuPoint experts for web development, cloud setup, or networking projects.</p>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Full Name</label>
                  <input type="text" required value={formName} onChange={e => setFormName(e.target.value)} placeholder="Full Name" className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Email Address</label>
                  <input type="email" required value={formEmail} onChange={e => setFormEmail(e.target.value)} placeholder="email@example.com" className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl text-white" />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">Project Requirements</label>
                  <textarea rows={3} required value={formDetails} onChange={e => setFormDetails(e.target.value)} placeholder="Describe what you need built..." className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl text-white" />
                </div>
                <button type="submit" disabled={formLoading} className="w-full py-3 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-bold text-xs rounded-xl uppercase">
                  {formLoading ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}

            {selectedCap === "store" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <ShoppingBag className="w-5 h-5 text-[#06B6D4]" />
                  <h3 className="text-lg font-extrabold text-white font-heading">Computer Store</h3>
                </div>
                <p className="text-xs text-slate-300">Direct purchases of RAM modules, SSDs, and accessories.</p>
                <div className="space-y-3">
                  {[
                    { name: '16GB DDR4 RAM Module', price: 3499 },
                    { name: '500GB NVMe SSD Drive', price: 4200 },
                    { name: 'USB-C Multiport Hub Adapter', price: 1899 }
                  ].map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-950 rounded-2xl border border-white/10">
                      <div className="flex items-center gap-3">
                        <Cpu className="w-5 h-5 text-[#06B6D4]" />
                        <div>
                          <h4 className="text-xs font-bold text-white">{p.name}</h4>
                          <span className="text-xs font-extrabold text-[#06B6D4]">{formatCurrency(p.price)}</span>
                        </div>
                      </div>
                      <button onClick={() => toast.success(`Added ${p.name} to checkout!`)} className="px-4 py-1.5 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-[10px] font-bold rounded-xl uppercase">Buy</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}