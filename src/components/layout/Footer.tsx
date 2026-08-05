import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Monitor,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Instagram,
  ArrowRight,
  Shield,
  Award,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

const footerLinks = {
  Platform: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Certifications", href: "/certifications" },
    { label: "IT Services", href: "/services" },
  ],
  "Learn & Grow": [
    { label: "Courses", href: "/courses" },
    { label: "Blog", href: "/blog" },
    { label: "Career Hub", href: "/career" },
    { label: "FAQ", href: "/faq" },
    { label: "About Us", href: "/about" },
  ],
  Support: [
    { label: "Contact Us", href: "/contact" },
    { label: "Help Center", href: "/help" },
    { label: "Service Requests", href: "/service-requests" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
};

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

// WebGL Shader Component for Footer
function FooterWebGLShader() {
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
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m ; m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 a0 = x - floor(x + 0.5);
        vec3 g = a0 * vec3(x0.x,x12.xz) + h * vec3(x0.y,x12.yw);
        return 130.0 * dot(m, g);
      }

      void main() {
          vec2 uv = v_texCoord;
          float t = u_time * 0.1;
          
          vec3 color1 = vec3(0.145, 0.388, 0.922); // #2563EB
          vec3 color2 = vec3(0.024, 0.714, 0.831); // #06B6D4
          vec3 bg = vec3(0.07, 0.11, 0.18);       // #070D18

          float n = snoise(uv * 2.0 + t);
          float lines = sin(uv.y * 100.0 + n * 10.0 + t * 5.0);
          lines = smoothstep(0.8, 1.0, lines);
          
          vec3 color = mix(bg, color1, n * 0.5 + 0.5);
          color += lines * color2 * 0.4;
          
          gl_FragColor = vec4(color, 1.0);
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
    const uMouseLocation = gl.getUniformLocation(program, "u_mouse");

    let mouse = { x: canvas.width / 2, y: canvas.height / 2 };
    const handleMouseMove = (event: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        const nx = (event.clientX - rect.left) / rect.width;
        const ny = 1.0 - (event.clientY - rect.top) / rect.height;
        mouse.x = nx * canvas.width;
        mouse.y = ny * canvas.height;
      }
    };
    window.addEventListener("mousemove", handleMouseMove);

    function resize() {
      if (!canvas) return;
      const displayWidth = canvas.clientWidth || 1280;
      const displayHeight = canvas.clientHeight || 720;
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
      if (uMouseLocation) gl.uniform2f(uMouseLocation, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Subscribed! Welcome to CompuPoint newsletter.");
    setEmail("");
    setLoading(false);
  };

  return (
    <footer className="relative bg-[#0B1120] text-slate-300 overflow-hidden select-none">
      {/* WebGL Shader Background Animation */}
      <div className="absolute inset-0 w-full h-full opacity-35 mix-blend-screen pointer-events-none z-0">
        <FooterWebGLShader />
      </div>

      {/* Dark Vignette Mask Overlays for Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/90 via-[#0F172A]/70 to-[#0B1120]/95 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-transparent via-[#0B1120]/40 to-[#0B1120]/90 pointer-events-none z-0" />

      <div className="relative z-10">
        {/* Newsletter Bar */}
        <div className="border-b border-white/10 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                  <h3 className="text-xl font-heading font-extrabold text-white">
                    Stay Ahead in Technology
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  Weekly insights on IT trends, AI tools, new courses, and career opportunities.
                </p>
              </div>
              <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 md:w-72 px-4 py-2.5 bg-white/10 dark:bg-slate-900/80 border border-white/20 dark:border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-xs font-medium transition-all backdrop-blur-md"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-[#2563EB]/25 hover:shadow-xl transition-all uppercase flex items-center justify-center gap-2 flex-shrink-0"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Subscribe <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Links & Info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-4">
              <Link to="/" className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#06B6D4] flex items-center justify-center text-white shadow-md shadow-[#2563EB]/30">
                  <Monitor className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col whitespace-nowrap">
                  <span className="font-heading font-extrabold text-lg text-white">
                    Compu<span className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] bg-clip-text text-transparent">Point</span>
                  </span>
                  <span className="text-[9px] font-extrabold tracking-widest uppercase text-slate-400">
                    Tech Hub & AI
                  </span>
                </div>
              </Link>
              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                AI-powered computer education and IT services platform offering software training, hardware diagnostics, certifications, and career guidance in one ecosystem.
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Mail className="w-4 h-4 text-[#06B6D4] flex-shrink-0" />
                  <a href="mailto:hello@compupoint.in" className="hover:text-white transition-colors">
                    hello@compupoint.in
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-300">
                  <Phone className="w-4 h-4 text-[#06B6D4] flex-shrink-0" />
                  <a href="tel:+918001234567" className="hover:text-white transition-colors">
                    +91 800 123 4567
                  </a>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-300">
                  <MapPin className="w-4 h-4 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                  <span>Bangalore, Karnataka, India</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 hover:bg-[#2563EB] hover:border-transparent flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 group backdrop-blur-md"
                  >
                    <Icon className="w-3.5 h-3.5 text-slate-300 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-4">
                  {category}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-xs text-slate-300 hover:text-[#06B6D4] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-slate-400">
              &copy; {new Date().getFullYear()} CompuPoint Technologies Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>ISO 9001 Certified</span>
              </div>
              <div className="flex items-center gap-4">
                <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy
                </Link>
                <Link to="/terms-and-conditions" className="text-slate-400 hover:text-white transition-colors">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}