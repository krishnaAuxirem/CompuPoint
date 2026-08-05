import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Star,
  BookOpen,
  Clock,
  GraduationCap,
  ArrowRight,
  Zap,
  Award,
  ShieldCheck,
  Phone,
  Mail,
  Bookmark,
  Sparkles,
  Bot,
  Flame,
  CheckCircle2,
  Users,
} from "lucide-react";
import { COURSES } from "@/constants";
import { formatCurrency, cn } from "@/lib/utils";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function CoursesWebGLShader() {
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

export default function Courses() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All");
  const [category, setCategory] = useState("All");
  const [quizScore, setQuizScore] = useState<string | null>(null);
  const [selectedInterest, setSelectedInterest] = useState("");
  const [showAiTooltip, setShowAiTooltip] = useState(false);

  // Enrollment Modal States
  const [activeCourse, setActiveCourse] = useState<any>(null);
  const [enrollName, setEnrollName] = useState("");
  const [enrollEmail, setEnrollEmail] = useState("");
  const [enrollPhone, setEnrollPhone] = useState("");
  const [enrollType, setEnrollType] = useState("free-trial");
  const [enrollLoading, setEnrollLoading] = useState(false);

  const categories = ["All", ...Array.from(new Set(COURSES.map((c) => c.category)))];
  const levels = ["All", "beginner", "intermediate", "advanced"];

  const filtered = COURSES.filter((c) => {
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    const matchLevel = level === "All" || c.level.toLowerCase() === level.toLowerCase();
    const matchCat = category === "All" || c.category === category;
    return matchSearch && matchLevel && matchCat;
  });

  const handleQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInterest) {
      toast.error("Please select an area of interest.");
      return;
    }
    if (selectedInterest === "coding") {
      setQuizScore("Based on your interest, we recommend: Full-Stack Web Development or Python Programming.");
    } else if (selectedInterest === "office") {
      setQuizScore("Based on your interest, we recommend: Complete MS Office Mastery or Tally Prime & Accounting.");
    } else if (selectedInterest === "marketing") {
      setQuizScore("Based on your interest, we recommend: Digital Marketing Professional.");
    } else {
      setQuizScore("Based on your interest, we recommend starting with computer essentials or web basics.");
    }
  };

  const handleEnrollClick = (course: any) => {
    if (!user) {
      toast.error("Please sign in to enroll in courses.");
      navigate("/login");
      return;
    }
    setActiveCourse(course);
    setEnrollName(user.name || "");
    setEnrollEmail(user.email || "");
    setEnrollPhone("");
    setEnrollType("free-trial");
  };

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollName.trim() || !enrollEmail.trim() || !enrollPhone.trim()) {
      toast.error("Please fill all required fields.");
      return;
    }
    setEnrollLoading(true);
    setTimeout(() => {
      setEnrollLoading(false);
      setActiveCourse(null);
      toast.success(`🎉 Successfully enrolled in ${activeCourse?.title}! Welcome to the class.`);
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-20 overflow-hidden select-none">
      {/* 1. Immersive WebGL Shader Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-45 mix-blend-screen">
        <CoursesWebGLShader />
      </div>

      {/* Dark Ambient Mask */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      {/* Page Content Container */}
      <div className="relative z-10">
        {/* 2. Hero Section */}
        <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl mb-6 shadow-md">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-ping" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#06B6D4]">
              New Fall 2024 Catalog Live
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white max-w-4xl mb-4 tracking-tight leading-tight">
            Master the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Future of Technology
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
            Choose from 280+ expert-led courses across AI, Cyber Security, Cloud Engineering, and Software Development. Engineered for immediate career impact.
          </p>

          {/* Search & Filter Bar */}
          <div className="w-full max-w-4xl bg-white/10 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/20 rounded-2xl p-2.5 flex flex-col md:flex-row items-center gap-3 shadow-2xl">
            <div className="flex-1 w-full flex items-center bg-white/10 dark:bg-slate-950/80 rounded-xl px-4 py-3 border border-white/15 focus-within:border-[#2563EB] transition-colors">
              <Search className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses, skills, or instructors..."
                className="w-full bg-transparent border-none outline-none text-sm text-white placeholder-slate-400 focus:ring-0"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
              <button
                onClick={() => setLevel("All")}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  level === "All"
                    ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-lg shadow-[#2563EB]/25"
                    : "bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15"
                )}
              >
                All Levels
              </button>
              <button
                onClick={() => setLevel("beginner")}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  level === "beginner"
                    ? "bg-[#2563EB] text-white shadow-lg"
                    : "bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15"
                )}
              >
                Beginner
              </button>
              <button
                onClick={() => setLevel("intermediate")}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  level === "intermediate"
                    ? "bg-[#2563EB] text-white shadow-lg"
                    : "bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15"
                )}
              >
                Intermediate
              </button>
              <button
                onClick={() => setLevel("advanced")}
                className={cn(
                  "px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  level === "advanced"
                    ? "bg-[#2563EB] text-white shadow-lg"
                    : "bg-white/10 hover:bg-white/20 text-slate-300 border border-white/15"
                )}
              >
                Advanced
              </button>
            </div>
          </div>
        </section>

        {/* 3. Featured Stats Bar */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-y border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="border-l-2 border-[#2563EB] pl-4">
              <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white block">280+</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Courses</span>
            </div>
            <div className="border-l-2 border-[#06B6D4] pl-4">
              <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white block">94%</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Placement Rate</span>
            </div>
            <div className="border-l-2 border-[#2563EB] pl-4">
              <span className="font-heading font-extrabold text-3xl sm:text-4xl text-white block">15K+</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Alumni Network</span>
            </div>
            <div className="border-l-2 border-[#06B6D4] pl-4">
              <span className="font-heading font-extrabold text-3xl sm:text-4xl text-[#06B6D4] flex items-center gap-2">
                Top 1% <Award className="w-5 h-5 text-[#06B6D4]" />
              </span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Instructors</span>
            </div>
          </div>
        </section>

        {/* 4. Course Pathways Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Featured Pathways</h2>
            <button
              onClick={() => { setSearch(""); setLevel("All"); setCategory("All"); }}
              className="text-xs font-bold text-[#06B6D4] hover:text-white transition-colors flex items-center gap-1 group uppercase tracking-wider"
            >
              <span>View All Paths</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course) => (
                <article
                  key={course.id}
                  className="group relative bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1.5 transition-all duration-300 hover:shadow-2xl hover:border-[#2563EB]/50"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold text-white uppercase tracking-wider border border-white/20">
                      {course.category}
                    </div>
                    <button
                      onClick={() => {
                        if (!user) {
                          toast.error("Please sign in to bookmark courses.");
                          navigate("/login");
                          return;
                        }
                        toast.success(`Bookmarked ${course.title}!`);
                      }}
                      className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center border border-white/20 text-white hover:text-[#06B6D4] transition-colors"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2 text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                        <span>{course.level}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-500" />
                        <span>{course.duration}</span>
                      </div>
                      <h3 className="font-heading font-extrabold text-lg text-white mb-2 line-clamp-1 group-hover:text-[#06B6D4] transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-xs text-slate-300 mb-6 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    <div>
                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-xs font-bold text-[#06B6D4]">
                            {course.instructor.charAt(0)}
                          </div>
                          <span className="text-xs font-bold text-slate-200">{course.instructor}</span>
                        </div>
                        <span className="font-heading font-extrabold text-lg text-white">
                          {formatCurrency(course.price)}
                        </span>
                      </div>

                      <div className="pt-4">
                        <button
                          onClick={() => handleEnrollClick(course)}
                          className="w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs py-3 rounded-xl uppercase tracking-wider shadow-lg shadow-[#2563EB]/25 hover:shadow-xl transition-all flex items-center justify-center gap-2 group/btn"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="p-16 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl text-center">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-heading font-bold text-white mb-2">No courses found</h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                Try adjusting your search terms or filters to discover other courses in our academy.
              </p>
              <button
                onClick={() => { setSearch(""); setLevel("All"); setCategory("All"); }}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs px-6 py-3 rounded-xl uppercase tracking-wider transition-all"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* 5. Why Study at CompuPoint Academy */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl text-white mb-3">Why Study at CompuPoint?</h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              Our platform is engineered to deliver high-quality computer education aligned with industrial requirements.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: ShieldCheck, title: "Verifiable Badges", desc: "Share secure verification URLs with hiring managers." },
              { icon: Zap, title: "AI Learning Buddy", desc: "Get help with coding syntax and math queries 24/7." },
              { icon: Award, title: "Expert Instructors", desc: "Learn from technical architects with decades of experience." },
              { icon: CheckCircle2, title: "Lab Projects", desc: "Build standard web portfolios and diagnostic test sets." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/30 flex items-center justify-center text-[#06B6D4]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-white text-base">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Interactive Skill Quiz CTA Banner */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="p-8 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#06B6D4]/15 to-transparent border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-md">
              <h2 className="font-heading font-extrabold text-2xl text-white mb-2">Unsure which path to choose?</h2>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Take our quick interest recommender. Tell us your primary career interest, and we&apos;ll suggest matching professional courses.
              </p>

              <form onSubmit={handleQuiz} className="flex flex-col sm:flex-row gap-2">
                <select
                  value={selectedInterest}
                  onChange={(e) => { setSelectedInterest(e.target.value); setQuizScore(null); }}
                  className="px-3.5 py-2.5 bg-slate-950/80 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  required
                >
                  <option value="" className="bg-slate-900 text-white">Select Interest...</option>
                  <option value="coding" className="bg-slate-900 text-white">Coding & Web Dev</option>
                  <option value="office" className="bg-slate-900 text-white">Business & Accounts</option>
                  <option value="marketing" className="bg-slate-900 text-white">SEO & Ads</option>
                </select>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs py-2.5 px-5 rounded-xl uppercase tracking-wider shadow-lg"
                >
                  Get Recommendation
                </button>
              </form>

              {quizScore && (
                <div className="mt-4 p-3.5 rounded-xl border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-xs font-bold text-[#06B6D4]">
                  {quizScore}
                </div>
              )}
            </div>

            <div className="w-full md:w-auto text-center">
              <button
                onClick={() => handleEnrollClick({ title: "Any Selected Course" })}
                className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs py-3.5 px-7 rounded-2xl uppercase tracking-wider shadow-xl flex items-center gap-2 justify-center w-full md:w-auto"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 7. Floating AI Assistant Widget */}
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
          {showAiTooltip && (
            <div className="bg-slate-900/90 backdrop-blur-xl text-white p-4 rounded-2xl shadow-2xl max-w-xs border border-white/20 text-xs space-y-2">
              <p className="leading-relaxed">Need help choosing a path? I can analyze your current skills and recommend a course.</p>
              <button
                onClick={() => {
                  toast.info("AI Skills Assessment Assistant started! Select your interest above.");
                  setShowAiTooltip(false);
                }}
                className="text-[#06B6D4] font-bold uppercase tracking-wider hover:underline block"
              >
                Start Assessment
              </button>
            </div>
          )}

          <button
            onMouseEnter={() => setShowAiTooltip(true)}
            onMouseLeave={() => setShowAiTooltip(false)}
            onClick={() => setShowAiTooltip(!showAiTooltip)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform relative group focus:outline-none"
          >
            <span className="absolute inset-0 rounded-full border border-[#06B6D4] animate-ping opacity-75" />
            <Bot className="w-6 h-6" />
          </button>
        </div>

        {/* 8. Course Enrollment Dialog Modal */}
        <Dialog open={activeCourse !== null} onOpenChange={(open) => !open && setActiveCourse(null)}>
          <DialogContent className="max-w-md p-6 rounded-3xl bg-slate-900 border border-white/20 text-white">
            <DialogHeader className="mb-2">
              <DialogTitle className="text-lg font-heading font-extrabold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#06B6D4]" />
                Enroll in Course
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-300">
                Submit your request to enroll in <strong>{activeCourse?.title}</strong>.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleEnrollSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enroll-name" className="block text-[11px] font-semibold text-slate-300 mb-1">Full Name *</label>
                  <input
                    id="enroll-name"
                    type="text"
                    required
                    value={enrollName}
                    onChange={(e) => setEnrollName(e.target.value)}
                    placeholder="e.g. Arjun Verma"
                    className="w-full px-3 py-2 text-xs bg-slate-950/80 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white placeholder-slate-500"
                  />
                </div>
                <div>
                  <label htmlFor="enroll-email" className="block text-[11px] font-semibold text-slate-300 mb-1">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                    <input
                      id="enroll-email"
                      type="email"
                      required
                      value={enrollEmail}
                      onChange={(e) => setEnrollEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-8 pr-3 py-2 text-xs bg-slate-950/80 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white placeholder-slate-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="enroll-phone" className="block text-[11px] font-semibold text-slate-300 mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    id="enroll-phone"
                    type="tel"
                    required
                    value={enrollPhone}
                    onChange={(e) => setEnrollPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full pl-8 pr-3 py-2 text-xs bg-slate-950/80 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enroll-type" className="block text-[11px] font-semibold text-slate-300 mb-1">Select Enrollment Track</label>
                <select
                  id="enroll-type"
                  value={enrollType}
                  onChange={(e) => setEnrollType(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-950/80 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white font-medium"
                >
                  <option value="free-trial" className="bg-slate-900 text-white">Free 7-Day Trial (Access to base contents)</option>
                  <option value="premium" className="bg-slate-900 text-white">Premium Track (Includes assignments & projects)</option>
                  <option value="certified" className="bg-slate-900 text-white">Certification Fast-Track (Includes exam registration)</option>
                </select>
              </div>

              <DialogFooter className="mt-6 gap-2">
                <button
                  type="button"
                  onClick={() => setActiveCourse(null)}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-white/20 text-slate-300 hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={enrollLoading}
                  className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs px-5 py-2 rounded-xl uppercase tracking-wider shadow-lg flex items-center justify-center min-w-[100px]"
                >
                  {enrollLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    "Enroll Class"
                  )}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
