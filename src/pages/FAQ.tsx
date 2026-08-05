import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Search, ArrowRight, Sparkles } from "lucide-react";
import { FAQ_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function FAQWebGLShader() {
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

const categories = ["All", "Courses", "Certification", "AI Features", "Services", "Pricing", "Support", "Access", "Institute"];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || item.category === activeCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
      {/* WebGL Shader Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <FAQWebGLShader />
      </div>

      {/* Dark Ambient Mask */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl mb-6 shadow-md">
            <HelpCircle className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#06B6D4]">Help Center & Knowledgebase</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Questions
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-xl mb-8 leading-relaxed">
            Find answers to common questions about CompuPoint&apos;s courses, certifications, hardware services, and plans.
          </p>

          <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions or keywords..."
              className="w-full pl-12 pr-4 py-3.5 bg-white/10 dark:bg-slate-950/80 border border-white/20 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] shadow-xl backdrop-blur-xl"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 focus:outline-none",
                  isActive
                    ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-lg shadow-[#2563EB]/25"
                    : "bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 backdrop-blur-xl"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        {filtered.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl text-center">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-300 text-sm font-semibold">No matching questions found. Try a different search term.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-lg overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-sm text-white focus:outline-none gap-4"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={cn("w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300", isOpen && "rotate-180 text-[#06B6D4]")}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-5 pb-5 pt-1 border-t border-white/10 space-y-3"
                      >
                        <p className="text-xs text-slate-300 leading-relaxed font-normal">
                          {item.answer}
                        </p>
                        <span className="inline-block px-3 py-1 rounded-full bg-[#2563EB]/20 text-[#06B6D4] text-[10px] font-extrabold uppercase tracking-wider border border-[#2563EB]/30">
                          {item.category}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        {/* Contact CTA */}
        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#06B6D4]/15 to-transparent border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="font-heading font-extrabold text-2xl text-white mb-1">Still need help?</h3>
            <p className="text-xs text-slate-300">Our support team is available Monday–Saturday, 9AM–7PM IST.</p>
          </div>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-2xl shadow-xl flex items-center gap-2 flex-shrink-0"
          >
            <span>Contact Support</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
