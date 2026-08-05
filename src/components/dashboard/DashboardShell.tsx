// Shared dashboard layout component used by all role dashboards
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Monitor, Bell, Menu, X, LogOut, User, Settings,
  Sun, Moon, Camera, Mail, Phone, MapPin, Building2,
  Lock, Globe, Palette, Shield, Save, Edit3,
  CheckCircle2, AlertTriangle, Info, Check, Trash2
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { getInitials, cn } from "@/lib/utils";
import { NOTIFICATIONS } from "@/constants";
import { toast } from "sonner";
import type { LucideIcon } from "lucide-react";

// WebGL Matrix Digital Stream Shader Background (ANIMATION_34)
function DashboardWebGLShader() {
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

      float hash(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
      }

      void main() {
          vec2 uv = v_texCoord;
          vec2 st = uv * vec2(u_resolution.x/u_resolution.y, 1.0);
          
          vec3 color1 = vec3(0.145, 0.388, 0.922); // #2563EB
          vec3 color2 = vec3(0.024, 0.714, 0.831); // #06B6D4
          vec3 bg = vec3(0.07, 0.11, 0.18);        // #070D18

          float t = u_time * 0.5;
          vec2 grid = st * 30.0;
          vec2 ipos = floor(grid);
          vec2 fpos = fract(grid);

          float h = hash(ipos);
          float vel = (h * 2.0 - 1.0) * 0.5;
          float offset = fract(t * vel + h);
          
          float stream = smoothstep(0.9, 1.0, 1.0 - abs(fpos.x - 0.5));
          stream *= smoothstep(0.2, 0.0, abs(fpos.y - offset));
          
          vec3 color = mix(bg, color1, stream * h);
          color = mix(color, color2, stream * (1.0-h) * 0.5);
          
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

export interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
}

interface DashboardShellProps {
  sidebarItems: SidebarItem[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
  title: string;
  roleColor?: string;
  roleBg?: string;
}

export function DashboardShell({
  sidebarItems,
  activeTab,
  onTabChange,
  children,
  title,
  roleColor = "text-[#06B6D4]",
  roleBg = "bg-[#2563EB]/20 border border-[#2563EB]/40",
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Handle ?tab=profile or ?tab=settings from URL
  useEffect(() => {
    const tabParam = searchParams.get("tab");
    if (tabParam === "profile" || tabParam === "settings") {
      onTabChange(tabParam);
    }
  }, [searchParams]);

  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const deleteNotif = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  useEffect(() => {
    const handler = () => setNotifOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success("Signed out successfully.");
    navigate("/");
  };

  const allSidebarItems: SidebarItem[] = [
    ...sidebarItems.filter(i => i.id !== "settings"),
    { id: "profile", label: "My Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const activeItem = allSidebarItems.find((i) => i.id === activeTab);

  if (!user) return null;

  return (
    <div className="relative flex h-screen bg-[#070D18] text-white overflow-hidden select-none">
      {/* WebGL Matrix Digital Stream Background (ANIMATION_34) */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40 mix-blend-screen">
        <DashboardWebGLShader />
      </div>

      {/* Dark Ambient Mask Overlay */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-gradient-to-b from-[#070D18]/70 via-transparent to-[#070D18]/90" />

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed lg:static inset-y-0 left-0 z-50 w-[240px] bg-slate-900/80 dark:bg-slate-900/90 border-r border-white/10 backdrop-blur-xl flex flex-col transition-transform duration-300 ease-in-out",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-white/10 flex-shrink-0">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setSidebarOpen(false)}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] flex items-center justify-center shadow-lg">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <span className="font-heading font-extrabold text-base text-white tracking-tight">
              Compu<span className="text-[#06B6D4]">Point</span>
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400 hover:text-white p-1.5 rounded-xl bg-white/5">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-4 border-b border-white/10 flex-shrink-0">
          <div className="flex items-center gap-3">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl object-cover ring-2 ring-[#06B6D4]/40 flex-shrink-0" />
            ) : (
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white font-extrabold text-xs flex-shrink-0">
                {getInitials(user.name)}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{user.name}</p>
              <span className={cn("text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-0.5", roleBg, roleColor)}>
                {user.role}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {allSidebarItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => { onTabChange(id); setSidebarOpen(false); }}
              className={cn(
                "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200",
                activeTab === id
                  ? "bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-lg shadow-[#2563EB]/25"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              {badge !== undefined && (
                <span className="ml-auto px-2 py-0.5 text-[10px] font-extrabold bg-[#2563EB] text-white rounded-full leading-none">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/10 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 w-full px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/20 transition-colors"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        {/* Topbar */}
        <header className="h-16 bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-slate-400 hover:text-white p-2 rounded-xl bg-white/5"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm font-extrabold text-white font-heading">{title}</h1>
              <p className="text-[10px] text-[#06B6D4] font-bold uppercase tracking-wider hidden sm:block">{activeItem?.label}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#06B6D4]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors relative"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#06B6D4] rounded-full animate-pulse" />
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-12 w-96 bg-slate-900 border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50 animate-scale-in text-white">
                  <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-slate-950/60">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-extrabold bg-[#2563EB]/20 text-[#06B6D4] rounded-full border border-[#2563EB]/30">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-[10px] font-bold text-[#06B6D4] uppercase hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-white/10 max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center flex flex-col items-center justify-center">
                        <Bell className="w-6 h-6 text-slate-500 mb-2" />
                        <p className="text-xs font-bold text-white">All caught up!</p>
                      </div>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          className={cn(
                            "p-4 flex gap-3 relative transition-colors hover:bg-white/5",
                            !n.read && "bg-[#2563EB]/10"
                          )}
                        >
                          <div className="flex-1 min-w-0 pr-6">
                            <p className="text-xs font-bold text-white truncate">{n.title}</p>
                            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">{n.message}</p>
                          </div>
                          <button
                            onClick={(e) => deleteNotif(n.id, e)}
                            className="text-slate-400 hover:text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <button
              onClick={() => onTabChange("profile")}
              className="w-9 h-9 rounded-xl overflow-hidden ring-2 ring-[#06B6D4]/40 hover:ring-[#06B6D4] transition-all"
            >
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white text-xs font-bold">
                  {getInitials(user.name)}
                </div>
              )}
            </button>
          </div>
        </header>

        {/* Content Viewport */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === "profile" ? (
            <ProfileTab user={user} roleColor={roleColor} roleBg={roleBg} />
          ) : activeTab === "settings" ? (
            <SettingsTab />
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}

// ─── Inline Profile Tab ─────────────────────────────────────────────────────
function ProfileTab({ user, roleColor, roleBg }: { user: NonNullable<ReturnType<typeof useAuth>["user"]>; roleColor: string; roleBg: string }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [location, setLocation] = useState(user.location || "");

  const handleSave = () => {
    setEditing(false);
    toast.success("Profile updated successfully.");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <SectionHeader title="My Profile" subtitle="Manage your personal information and professional details" />

      {/* Profile Card */}
      <div className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 border border-white/20">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-extrabold text-[#06B6D4]">
                  {getInitials(user.name)}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-heading font-extrabold text-white">{user.name}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className={cn("text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full", roleBg, roleColor)}>
                    {user.role}
                  </span>
                  {user.specialization && (
                    <span className="text-xs text-slate-300">· {user.specialization}</span>
                  )}
                </div>
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold border border-white/20 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all flex-shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                {editing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mt-4 text-xs text-slate-300">
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#06B6D4]" /><span className="truncate">{user.email}</span></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#06B6D4]" /><span>{user.phone || "Not set"}</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#06B6D4]" /><span>{user.location || "Not set"}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Courses Enrolled", value: user.coursesEnrolled },
          { label: "Certifications", value: user.certifications },
          { label: "Points Earned", value: user.points.toLocaleString() },
        ].map(({ label, value }) => (
          <div key={label} className="p-5 rounded-2xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl text-center shadow-lg">
            <p className="text-2xl font-extrabold text-[#06B6D4]">{value}</p>
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Inline Settings Tab ─────────────────────────────────────────────────────
function SettingsTab() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <SectionHeader title="Settings" subtitle="Manage your account preferences and security" />
      <div className="p-6 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl space-y-4">
        <h3 className="font-heading font-extrabold text-lg text-white">Appearance & Preferences</h3>
        <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/80 border border-white/10">
          <div>
            <p className="text-xs font-bold text-white">Theme Mode</p>
            <p className="text-[10px] text-slate-400">Toggle dark mode visual state</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-xs font-bold uppercase"
          >
            {isDark ? "Dark Theme Active" : "Light Theme Active"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Reusable Components ──────────────────────────────────────────────────────
export function StatCard({
  icon: Icon, label, value, change, sub
}: {
  icon: LucideIcon; label: string; value: string | number; change?: string;
  color?: "blue" | "green" | "purple" | "orange" | "cyan" | "red" | "indigo"; sub?: string;
}) {
  return (
    <div className="p-5 rounded-3xl bg-white/10 dark:bg-slate-900/60 border border-white/20 backdrop-blur-xl shadow-xl hover:-translate-y-1 transition-all">
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] flex items-center justify-center text-white mb-3 shadow-md">
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-2xl font-heading font-extrabold text-white leading-none">{value}</p>
      <p className="text-xs font-bold text-slate-300 uppercase tracking-wider mt-1">{label}</p>
      {change && <p className="text-xs font-bold text-[#06B6D4] mt-1.5">{change}</p>}
      {sub && <p className="text-[10px] text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

export function SectionHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl font-heading font-extrabold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-300 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function WelcomeBanner({
  name, message, icon: Icon,
}: {
  name: string; message: string; icon: LucideIcon; gradient?: string;
}) {
  return (
    <div className="p-6 rounded-3xl bg-gradient-to-r from-[#2563EB]/30 via-[#06B6D4]/20 to-transparent border border-white/20 backdrop-blur-xl text-white flex items-center justify-between shadow-2xl">
      <div>
        <h2 className="font-heading font-extrabold text-2xl">Good day, {name.split(" ")[0]}!</h2>
        <p className="text-slate-200 text-xs sm:text-sm mt-1">{message}</p>
      </div>
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] items-center justify-center flex-shrink-0 hidden sm:flex text-white shadow-lg">
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#2563EB]/20 text-[#06B6D4] border border-[#2563EB]/30">
      {status.replace("-", " ")}
    </span>
  );
}

export { Bell };
