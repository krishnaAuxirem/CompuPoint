import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  ArrowRight,
  Star,
  Zap,
  Shield,
  ChevronDown,
  CreditCard,
  ShieldCheck,
  X,
  Sparkles,
  HelpCircle,
  Phone,
} from "lucide-react";
import { PRICING_PLANS, FAQ_ITEMS } from "@/constants";
import { formatCurrency, cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function PricingWebGLShader() {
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

export default function Pricing() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  // Payment Form States
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paymentLoading, setPaymentLoading] = useState(false);

  const handlePlanSelect = (plan: (typeof PRICING_PLANS)[0]) => {
    if (!isLoggedIn) {
      toast.info("Please register or log in to select a plan.");
      navigate("/register");
    } else {
      setSelectedPlan(plan);
      setCardName("");
      setCardNumber("");
      setCardExpiry("");
      setCardCvv("");
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
      toast.error("Please fill in all payment details.");
      return;
    }
    setPaymentLoading(true);
    setTimeout(() => {
      setPaymentLoading(false);
      setShowPaymentModal(false);
      const price = isYearly ? selectedPlan.yearlyPrice : selectedPlan.price;
      toast.success(
        `🎉 Payment of ${formatCurrency(price)} for ${selectedPlan.name} verified! Welcome to CompuPoint Premium.`
      );
      setTimeout(() => navigate("/dashboard"), 1200);
    }, 1500);
  };

  const comparisonRows = [
    { feature: "Courses Access", starter: "20+ Courses", pro: "100+ Courses", ent: "Unlimited Access" },
    { feature: "Certification Attempts", starter: "2 / month", pro: "Unlimited", ent: "Unlimited" },
    { feature: "AI Learning Assistant", starter: "Basic", pro: "Full Access 24/7", ent: "Dedicated Copilot" },
    { feature: "Live Mentor Sessions", starter: "—", pro: "Included", ent: "Priority Access" },
    { feature: "Resume Builder", starter: "—", pro: "Included", ent: "Included" },
    { feature: "Job Placement Portal", starter: "Basic", pro: "Full Access", ent: "Premium Access" },
    { feature: "Hardware Diagnostics Support", starter: "—", pro: "—", ent: "Included" },
    { feature: "Institute Management System", starter: "—", pro: "—", ent: "Full Suite" },
    { feature: "Analytics Dashboard", starter: "Basic", pro: "Advanced", ent: "Enterprise-grade" },
    { feature: "Customer Support", starter: "Email Support", pro: "Email & Live Chat", ent: "24/7 Phone + Manager" },
  ];

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
      {/* WebGL Simplex 2D Noise Shader Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <PricingWebGLShader />
      </div>

      {/* Dark Ambient Mask */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      <div className="relative z-10">
        {/* 1. PAGE HEADER / HERO SECTION */}
        <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl text-xs font-extrabold uppercase tracking-wider mb-6 shadow-md">
            <Zap className="w-4 h-4 text-[#06B6D4] animate-pulse" />
            <span className="text-[#06B6D4]">Simple & Transparent Pricing</span>
          </div>

          {/* Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white max-w-3xl mb-4 tracking-tight leading-tight">
            Simple Pricing,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Maximum Value
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
            Choose the plan that fits your tech goals. All plans include a 7-day free trial with no credit card required.
          </p>

          {/* 2. BILLING TOGGLE */}
          <div className="inline-flex items-center gap-2 p-1.5 bg-white/10 dark:bg-slate-900/80 border border-white/20 rounded-2xl shadow-xl backdrop-blur-xl">
            <button
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 focus:outline-none",
                !isYearly
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-[#2563EB]/25"
                  : "text-slate-300 hover:text-white"
              )}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 focus:outline-none",
                isYearly
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-[#2563EB]/25"
                  : "text-slate-300 hover:text-white"
              )}
            >
              <span>Yearly Billing</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold uppercase">
                Save 25%
              </span>
            </button>
          </div>
        </section>

        {/* 3. THE THREE PRICING CARDS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const price = isYearly ? plan.yearlyPrice : plan.price;
              const isFeatured = plan.highlighted;

              return (
                <motion.div
                  key={plan.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl",
                    isFeatured
                      ? "bg-gradient-to-b from-[#2563EB]/20 via-[#070D18]/90 to-[#070D18]/95 border-2 border-[#06B6D4] shadow-2xl shadow-[#2563EB]/30 md:-translate-y-2 z-10"
                      : "bg-white/10 dark:bg-slate-900/60 border border-white/20 shadow-xl"
                  )}
                >
                  {plan.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-[11px] font-extrabold uppercase tracking-wider shadow-lg shadow-[#2563EB]/30">
                        <Star className="w-3.5 h-3.5 fill-white" />
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="mb-6 pt-2">
                      <h2 className="font-heading font-extrabold text-2xl text-white mb-2">
                        {plan.name}
                      </h2>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    <div className="mb-8 pb-6 border-b border-white/10">
                      <div className="flex items-baseline gap-1">
                        <span className="font-heading font-extrabold text-4xl sm:text-5xl text-white">
                          {formatCurrency(price)}
                        </span>
                        <span className="text-xs font-bold text-slate-400">/ month</span>
                      </div>
                      {isYearly && (
                        <p className="text-[11px] font-bold text-emerald-400 mt-1.5">
                          Billed annually ({formatCurrency(price * 12)} / year)
                        </p>
                      )}
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-xs font-semibold text-slate-200">
                          <div className="w-5 h-5 rounded-full bg-[#2563EB]/20 text-[#06B6D4] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#2563EB]/30">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handlePlanSelect(plan)}
                    className={cn(
                      "w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 group active:scale-[0.98]",
                      isFeatured
                        ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white shadow-lg shadow-[#2563EB]/30 hover:shadow-xl"
                        : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                    )}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mt-14 pt-8 border-t border-white/10 text-xs font-bold text-slate-300">
            {["7-day free trial", "No credit card required", "Cancel anytime", "Encrypted SSL payments", "24/7 Dedicated Support"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. COMPARE PLANS FEATURE TABLE */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white mb-3">
              Compare Plan Features
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Detailed breakdown of what is included in each CompuPoint plan.
            </p>
          </div>

          <div className="hidden md:block rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-2xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-950/60 border-b border-white/10">
                  <th className="p-5 font-extrabold uppercase text-slate-400 tracking-wider">Features</th>
                  <th className="p-5 font-extrabold uppercase text-white text-center">Starter</th>
                  <th className="p-5 font-extrabold uppercase text-[#06B6D4] text-center">Professional</th>
                  <th className="p-5 font-extrabold uppercase text-white text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-white/5 transition-colors">
                    <td className="p-5 font-bold text-slate-200">{row.feature}</td>
                    <td className="p-5 text-center text-slate-300 font-semibold">{row.starter}</td>
                    <td className="p-5 text-center font-bold text-[#06B6D4]">{row.pro}</td>
                    <td className="p-5 text-center text-slate-200 font-semibold">{row.ent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-4">
            {comparisonRows.map((row) => (
              <div key={row.feature} className="p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-xl shadow-md space-y-3">
                <h4 className="font-extrabold text-sm text-white border-b border-white/10 pb-2">{row.feature}</h4>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-xl bg-slate-950/60">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Starter</p>
                    <p className="font-bold text-slate-300 mt-1">{row.starter}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-[#2563EB]/20 border border-[#2563EB]/30">
                    <p className="text-[10px] font-bold text-[#06B6D4] uppercase">Pro</p>
                    <p className="font-extrabold text-[#06B6D4] mt-1">{row.pro}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/60">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Enterprise</p>
                    <p className="font-bold text-slate-300 mt-1">{row.ent}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. PRICING FAQS ACCORDION SECTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-white/10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold uppercase tracking-wider mb-3">
              <HelpCircle className="w-4 h-4 text-[#06B6D4]" />
              <span className="text-[#06B6D4]">Got Questions?</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
              Pricing Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.filter((f) => f.category === "Pricing" || f.category === "Access").slice(0, 5).map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-md overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full p-5 text-left font-bold text-sm text-white flex items-center justify-between gap-4 focus:outline-none"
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
                        className="px-5 pb-5 pt-1 border-t border-white/10"
                      >
                        <p className="text-xs text-slate-300 leading-relaxed font-normal">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. BOTTOM TALK TO SALES CTA SECTION */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-r from-[#2563EB]/20 via-[#06B6D4]/15 to-transparent border border-white/20 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                Need a Custom Enterprise Solution?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                We offer custom team onboarding, volume institute discounts, dedicated cleanroom hardware contracts, and LMS integrations.
              </p>
            </div>

            <div className="flex items-center gap-4 flex-shrink-0">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] text-white font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-2xl shadow-xl shadow-[#2563EB]/30 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Talk to Sales</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* 7. CHECKOUT / PAYMENT MODAL */}
      {showPaymentModal && selectedPlan && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-md bg-slate-900 border border-white/20 rounded-3xl shadow-2xl p-6 overflow-hidden text-white"
          >
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/10 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#2563EB]/20 text-[#06B6D4] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white font-heading">
                    Secure Plan Checkout
                  </h3>
                  <p className="text-[10px] text-slate-400">Powered by 256-bit SSL encryption</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 flex justify-between items-center text-xs">
                <div>
                  <span className="font-extrabold text-white">{selectedPlan.name} Plan</span>
                  <span className="text-[10px] text-slate-400 block">{isYearly ? "Billed Annually" : "Billed Monthly"}</span>
                </div>
                <span className="text-xl font-extrabold text-[#06B6D4]">
                  {formatCurrency(isYearly ? selectedPlan.yearlyPrice : selectedPlan.price)}
                </span>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  Cardholder Name *
                </label>
                <input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  Card Number *
                </label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
                    setCardNumber(val);
                  }}
                  placeholder="4000 1234 5678 9010"
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                    Expiry *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    value={cardExpiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, "");
                      if (val.length > 2) {
                        val = val.substring(0, 2) + "/" + val.substring(2);
                      }
                      setCardExpiry(val);
                    }}
                    placeholder="MM/YY"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                    CVV/CVC *
                  </label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                    placeholder="123"
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-950 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-950 text-[10px] text-slate-400 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>256-Bit SSL Encrypted & PCI-DSS Compliant</span>
              </div>

              <button
                type="submit"
                disabled={paymentLoading}
                className="w-full py-3 bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-extrabold text-xs rounded-xl uppercase tracking-wider shadow-lg flex items-center justify-center"
              >
                {paymentLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  "Confirm Payment"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
