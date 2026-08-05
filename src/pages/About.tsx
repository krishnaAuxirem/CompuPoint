import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Target,
  Award,
  Globe,
  BookOpen,
  Wrench,
  Brain,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  X,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import AnimatedCounter from "@/components/features/AnimatedCounter";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function AboutWebGLShader() {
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

const milestones = [
  { year: "2018", event: "CompuPoint founded in Bangalore with 5 courses and 50 students" },
  { year: "2019", event: "Expanded to 10 cities, launched professional certification programs" },
  { year: "2020", event: "Launched online learning platform, grew to 10,000+ students" },
  { year: "2021", event: "Introduced hardware repair services and IT marketplace" },
  { year: "2022", event: "Enterprise training solutions, 50,000+ students milestone" },
  { year: "2023", event: "AI Learning Assistant launched, 100,000+ certifications issued" },
  { year: "2024", event: "Career placement hub launched, 96% placement success rate" },
  { year: "2025", event: "125,000+ students, expanded to 25+ cities across India" },
];

export default function About() {
  const { isLoggedIn } = useAuth();

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
      {/* WebGL Shader Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <AboutWebGLShader />
      </div>

      {/* Dark Ambient Overlay */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      <div className="relative z-10">
        {/* 1. Hero Header */}
        <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl mb-6 shadow-md">
            <Users className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#06B6D4]">Our Story & Mission</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white max-w-4xl mb-4 tracking-tight leading-tight">
            Empowering India&apos;s{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Digital Workforce
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Since 2018, CompuPoint has been on a mission to make quality IT education accessible, practical, and career-focused for every Indian student and professional.
          </p>
        </section>

        {/* 2. Stats Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="p-8 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-2xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: 125000, suffix: "+", label: "Students Trained" },
              { value: 280, suffix: "+", label: "Courses Available" },
              { value: 89000, suffix: "+", label: "Certifications Issued" },
              { value: 25, suffix: "+", label: "Cities Covered" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#06B6D4]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Mission & Vision */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-[#06B6D4]">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-white">Our Mission</h2>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                To provide accessible, high-quality computer education and IT services that transform students into skilled professionals, equipped to thrive in India&apos;s digital economy. We bridge the gap between theoretical knowledge and industry requirements through practical, hands-on learning experiences.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#06B6D4]/20 border border-[#06B6D4]/40 flex items-center justify-center text-[#06B6D4]">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-extrabold text-2xl text-white">Our Vision</h2>
              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                To become India&apos;s most trusted technology education and IT services ecosystem, enabling 1 million skilled IT professionals by 2030. We envision a future where quality tech education is available to every student, regardless of geography or economic background.
              </p>
            </div>
          </div>
        </section>

        {/* 4. What We Offer */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl text-white mb-3">What We Offer</h2>
            <p className="text-xs text-slate-300 max-w-xl mx-auto">A comprehensive ecosystem for all your IT education and service needs.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BookOpen, title: "Education Academy", desc: "280+ courses from basic computing to advanced programming and certifications." },
              { icon: Award, title: "Certifications", desc: "Industry-recognized credentials validated by top employers across India." },
              { icon: Brain, title: "AI Learning", desc: "Personalized AI assistant for doubt resolution, career guidance, and learning support." },
              { icon: Wrench, title: "Hardware Services", desc: "Complete computer repair, maintenance, AMC contracts, and spare parts marketplace." },
              { icon: TrendingUp, title: "Career Hub", desc: "Resume builder, job portal, internship listings, and placement assistance." },
              { icon: Globe, title: "IT Marketplace", desc: "Connect with verified IT professionals for web development, networking, and cloud services." },
            ].map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl space-y-3"
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-white">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Journey Timeline */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mb-3">Our Journey</h2>
            <p className="text-xs text-slate-300">Seven years of building India&apos;s most comprehensive IT education platform.</p>
          </div>

          <div className="relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2563EB] to-[#06B6D4]" />
            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={m.year} className={`flex items-start gap-6 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "sm:text-right" : "sm:text-left"}`}>
                    <div className="p-4 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl inline-block text-left shadow-lg">
                      <span className="text-xs font-extrabold text-[#06B6D4] block mb-1">{m.year}</span>
                      <p className="text-xs text-slate-200 leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full bg-[#2563EB] flex-shrink-0 mt-3 relative z-10 ring-4 ring-[#070D18]" />
                  <div className="flex-1 hidden sm:block" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Core Values */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl text-white mb-3">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Quality First", desc: "Every course, certification, and service meets the highest industry standards." },
              { title: "Accessible Education", desc: "Technology education should be available to all, regardless of background." },
              { title: "Practical Learning", desc: "Hands-on projects and real-world applications over theoretical knowledge." },
              { title: "Career Outcomes", desc: "Our success is measured by the careers we help build, not just courses completed." },
              { title: "Student Community", desc: "Building a supportive peer network for lifelong learning and growth." },
              { title: "Continuous Innovation", desc: "Constantly evolving our platform with the latest technology and industry trends." },
            ].map(({ title, desc }) => (
              <div key={title} className="p-5 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-white mb-1">{title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#06B6D4]/15 to-transparent border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">Join Our Growing Community</h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">Start your IT journey today with CompuPoint&apos;s comprehensive platform.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link
                to={isLoggedIn ? "/dashboard" : "/register"}
                className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-2xl shadow-xl shadow-[#2563EB]/30 flex items-center gap-2 group flex-shrink-0"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-2xl backdrop-blur-xl transition-all"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
