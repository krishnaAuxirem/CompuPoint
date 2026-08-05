import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Clock,
  Eye,
  Heart,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  Send,
  Share2,
  Award,
  Sparkles,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { BLOG_POSTS } from "@/constants";
import { formatDate, cn } from "@/lib/utils";
import { toast } from "sonner";

// WebGL Simplex 2D Noise Shader Background (ANIMATION_26)
function BlogWebGLShader() {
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

const categories = ["All", "Career", "Certification", "Technology", "Programming", "Hardware"];

const blogContentMap: Record<string, string[]> = {
  "1": [
    "As we progress into 2026, the global technology landscape continues to evolve at a blistering pace. Industry demands are shifting from generic programming capabilities toward specialized, AI-collaborative engineering and multi-cloud solutions.",
    "1. Artificial Intelligence & Prompt Engineering: Generative AI is no longer a novelty; it is a core productivity driver.",
    "2. Cloud Infrastructure Architecture: Multi-cloud expertise in GCP, AWS, and Azure remains highly sought after.",
    "3. Full-Stack Web Development: Demand for modern web architectures (React, Next.js, Node.js) continues to surge.",
    "4. Cybersecurity Audits: Data privacy regulations mean cybersecurity is every developer's responsibility."
  ],
  "2": [
    "Earning your CompTIA A+ certification is widely regarded as the gateway into the IT support industry. This guide breaks down a proven 30-day timeline to pass on your first attempt.",
    "Days 1-10: Mastering Hardware Fundamentals. Focus heavily on mobile devices, networking hardware, and virtualization.",
    "Days 11-20: Operating Systems & Software. Learn troubleshooting workflows, command-line tools, and operational procedures.",
    "Days 21-30: Simulated Testing. Perform timed practice exams and identify lowest-scoring domains."
  ],
};

export default function Blog() {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPost, setSelectedPost] = useState<(typeof BLOG_POSTS)[0] | null>(null);

  const [comments, setComments] = useState<Record<string, { author: string; text: string; date: string }[]>>({
    "1": [
      { author: "Siddharth Sen", text: "Incredibly accurate. AI skills are definitely transforming the job market here in Mumbai.", date: "1 hour ago" },
      { author: "Komal Patil", text: "Great write-up! Enrolling in the Full-Stack Web Development course next week.", date: "Yesterday" },
    ],
  });
  const [newCommentAuthor, setNewCommentAuthor] = useState("");
  const [newCommentText, setNewCommentText] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = activeCategory === "All" || post.category === activeCategory;
    return matchSearch && matchCat;
  });

  const handleShare = (postTitle: string) => {
    navigator.clipboard.writeText(window.location.href);
    toast.success(`Share link for "${postTitle}" copied to clipboard!`);
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      toast.error("Please sign in to post comments on articles.");
      navigate("/login");
      return;
    }
    if (!newCommentAuthor.trim() || !newCommentText.trim()) {
      toast.error("Please fill in your name and comment message.");
      return;
    }
    const newComment = {
      author: newCommentAuthor,
      text: newCommentText,
      date: "Just now",
    };
    setComments((prev) => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] || [])],
    }));
    setNewCommentAuthor("");
    setNewCommentText("");
    toast.success("Comment posted successfully!");
  };

  if (selectedPost) {
    const paragraphs = blogContentMap[selectedPost.id] || [selectedPost.excerpt];
    const postComments = comments[selectedPost.id] || [];
    const relatedPosts = BLOG_POSTS.filter((p) => p.category === selectedPost.category && p.id !== selectedPost.id).slice(0, 3);

    return (
      <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
          <BlogWebGLShader />
        </div>
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setSelectedPost(null)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#06B6D4] hover:text-white transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Blog Articles
          </button>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <article className="lg:col-span-8 bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 space-y-6">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden border border-white/10">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-full object-cover" />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
                <span className="px-3 py-1 rounded-full bg-[#2563EB]/20 text-[#06B6D4] font-bold uppercase border border-[#2563EB]/30">
                  {selectedPost.category}
                </span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{selectedPost.readTime} min read</span>
                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{selectedPost.views.toLocaleString()} views</span>
                <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-rose-400" />{selectedPost.likes} likes</span>
              </div>

              <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight">
                {selectedPost.title}
              </h1>

              <div className="flex items-center justify-between py-4 border-y border-white/10">
                <div className="flex items-center gap-3">
                  <img src={selectedPost.authorAvatar} alt={selectedPost.author} className="w-10 h-10 rounded-full object-cover ring-2 ring-[#06B6D4]/40" />
                  <div>
                    <p className="text-sm font-bold text-white">{selectedPost.author}</p>
                    <p className="text-[10px] text-slate-400">Published on {formatDate(selectedPost.publishedAt)}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleShare(selectedPost.title)}
                  className="p-2.5 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
                  title="Copy share link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-4 font-normal">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Comments */}
              <div className="pt-8 border-t border-white/10 space-y-6">
                <h3 className="font-heading font-extrabold text-xl text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#06B6D4]" />
                  Comments ({postComments.length})
                </h3>

                <form onSubmit={(e) => handleAddComment(selectedPost.id, e)} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={newCommentAuthor}
                    onChange={(e) => setNewCommentAuthor(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full px-4 py-2.5 text-xs bg-slate-950/80 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="Write your comment..."
                    className="w-full px-4 py-2.5 text-xs bg-slate-950/80 border border-white/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white font-bold text-xs px-6 py-2.5 rounded-xl uppercase tracking-wider shadow-lg flex items-center gap-1.5"
                  >
                    <span>Post Comment</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

                <div className="space-y-3 pt-2">
                  {postComments.map((comment, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-white">
                        <span>{comment.author}</span>
                        <span className="text-[10px] text-slate-400">{comment.date}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl text-center space-y-3">
                <img src={selectedPost.authorAvatar} alt={selectedPost.author} className="w-16 h-16 rounded-full object-cover mx-auto ring-2 ring-[#06B6D4]/50" />
                <h4 className="font-heading font-extrabold text-base text-white">{selectedPost.author}</h4>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#06B6D4] block">IT Staff Writer</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  IT specialist covering cloud systems, software architectures, and cybersecurity.
                </p>
              </div>

              {relatedPosts.length > 0 && (
                <div className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl space-y-4">
                  <h4 className="font-heading font-extrabold text-sm text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#06B6D4]" />
                    Related Articles
                  </h4>
                  <div className="space-y-3">
                    {relatedPosts.map((related) => (
                      <div
                        key={related.id}
                        onClick={() => { setSelectedPost(related); window.scrollTo(0, 0); }}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <img src={related.image} className="w-14 h-14 rounded-xl object-cover flex-shrink-0 border border-white/10" alt="" />
                        <div>
                          <h5 className="text-xs font-bold text-white line-clamp-2 group-hover:text-[#06B6D4] transition-colors leading-snug">
                            {related.title}
                          </h5>
                          <span className="text-[9px] text-slate-400 block mt-1">{formatDate(related.publishedAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#070D18] text-white pt-24 pb-20 overflow-hidden select-none">
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <BlogWebGLShader />
      </div>
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center max-w-4xl mx-auto mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl mb-6 shadow-md">
            <BookOpen className="w-4 h-4 text-[#06B6D4]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#06B6D4]">CompuPoint Tech Blog</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 tracking-tight leading-tight">
            IT Insights &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4]">
              Tech Knowledge
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
            Expert articles, tutorials, certification guides, and career advice from IT professionals.
          </p>

          <div className="relative w-full max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles or topics..."
              className="w-full pl-12 pr-4 py-3.5 bg-white/10 dark:bg-slate-950/80 border border-white/20 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] shadow-xl backdrop-blur-xl"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setSelectedPost(null); }}
                className={cn(
                  "px-5 py-2 rounded-xl text-xs font-bold transition-all duration-200 focus:outline-none",
                  isActive
                    ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-lg shadow-[#2563EB]/30"
                    : "bg-white/10 hover:bg-white/20 border border-white/20 text-slate-300 backdrop-blur-xl"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => { setSelectedPost(post); window.scrollTo(0, 0); }}
              className="group relative bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl rounded-3xl overflow-hidden flex flex-col cursor-pointer shadow-xl hover:shadow-2xl hover:border-[#2563EB]/50 transition-all"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold text-[#06B6D4] uppercase tracking-wider border border-white/20">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime} min</span>
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{post.views.toLocaleString()}</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base text-white mb-2 line-clamp-2 group-hover:text-[#06B6D4] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-300 mb-6 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full object-cover" />
                    <span className="text-xs font-bold text-slate-200">{post.author}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-semibold">{formatDate(post.publishedAt)}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
