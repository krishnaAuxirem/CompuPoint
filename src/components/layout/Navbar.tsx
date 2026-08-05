import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import {
  Monitor,
  Search,
  Bell,
  Menu,
  X,
  User,
  Settings,
  LayoutDashboard,
  LogOut,
  Sun,
  Moon,
  ChevronRight,
  Check,
  Trash2,
  BookOpen,
  Compass,
  Bot,
  Users,
  FileText,
  Home,
  CheckCircle2,
  AlertTriangle,
  Info,
  ArrowRight,
  Cpu,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/hooks/useTheme";
import { getInitials, cn } from "@/lib/utils";

// --- Types & Search Database ---
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Courses", href: "/courses", icon: BookOpen },
  { label: "Features", href: "/features", icon: Compass },
  { label: "Pricing", href: "/pricing", icon: FileText },
  { label: "Blog", href: "/blog", icon: FileText },
  { label: "About", href: "/about", icon: Users },
];

interface SearchResult {
  id: string;
  title: string;
  category: "Courses" | "AI Tools" | "Explorer" | "Research";
  href: string;
  description: string;
}

const SEARCH_DATABASE: SearchResult[] = [
  { id: "1", title: "Full-Stack React & Node.js Mastery", category: "Courses", href: "/courses", description: "Master modern web app development from scratch." },
  { id: "2", title: "Python Data Science Fundamentals", category: "Courses", href: "/courses", description: "Learn Python, Pandas, and Machine Learning algorithms." },
  { id: "3", title: "AI Code Assistant & Debugger", category: "AI Tools", href: "/ai-tools", description: "Real-time AI automated code analysis and suggestions." },
  { id: "4", title: "Automated Resume & Portfolio Builder", category: "AI Tools", href: "/ai-tools", description: "Generate ATS-friendly technical resumes powered by AI." },
  { id: "5", title: "Interactive Skill Assessment Explorer", category: "Explorer", href: "/features", description: "Test your IT and software engineering competency." },
  { id: "6", title: "State of Web Development 2026", category: "Research", href: "/blog", description: "In-depth research paper on modern frontend frameworks." },
];

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning";
  read: boolean;
  time: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "AI Tools Platform Launched",
    message: "Explore our brand new AI-powered learning workspace.",
    type: "info",
    read: false,
    time: "10 mins ago",
  },
  {
    id: "n2",
    title: "Certificate Approved",
    message: "Your Full-Stack Web Development certification is ready to download.",
    type: "success",
    read: false,
    time: "2 hours ago",
  },
  {
    id: "n3",
    title: "System Maintenance Scheduled",
    message: "Brief database optimization at 02:00 UTC tonight.",
    type: "warning",
    read: true,
    time: "1 day ago",
  },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();

  // Scroll Hide/Show & Background Opacity State
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prevScrollY = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = prevScrollY.current;
    if (latest > 60 && latest > previous + 5) {
      setHidden(true);
    } else if (latest < previous - 5 || latest < 20) {
      setHidden(false);
    }
    setIsScrolled(latest > 20);
    prevScrollY.current = latest;
  });

  const currentPath = location.pathname;

  // Search Overlay State
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Notification Popover State
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const notifRef = useRef<HTMLDivElement>(null);

  // User Profile Dropdown State
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Mobile Drawer State
  const [mobileOpen, setMobileOpen] = useState(false);

  // Click Outside Detection
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
        setUserMenuOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  // Close menus on route change
  useEffect(() => {
    setSearchOpen(false);
    setNotifOpen(false);
    setUserMenuOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  // Notification Handlers
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleNotifRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const deleteNotif = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Filtered Search Results
  const filteredResults = searchQuery.trim()
    ? SEARCH_DATABASE.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCH_DATABASE.slice(0, 4);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (href: string) => {
    if (href === "/") return currentPath === "/";
    return currentPath.startsWith(href);
  };

  return (
    <>
      {/* Floating Header Container */}
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-140%", opacity: 0 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 left-0 right-0 z-50 px-2 sm:px-4 lg:px-6 max-w-[96%] xl:max-w-[1440px] mx-auto w-full pointer-events-none"
      >
        <motion.nav
          className={cn(
            "pointer-events-auto rounded-2xl transition-all duration-300 border flex items-center justify-between px-4 sm:px-6 lg:px-8 py-2.5 shadow-xl backdrop-blur-xl gap-3 md:gap-6",
            isScrolled
              ? "bg-white/95 dark:bg-slate-900/95 border-slate-200/80 dark:border-slate-800 shadow-slate-900/10 dark:shadow-black/40"
              : "bg-white/15 dark:bg-slate-900/40 border-white/25 dark:border-white/15 shadow-xl backdrop-blur-xl"
          )}
        >
          {/* 1. BRAND LOGO - PROPERLY STYLED & FLEX-SHRINK PREVENTED */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none flex-shrink-0 select-none z-10"
          >
            <motion.div
              whileHover={{ scale: 1.06, rotate: 2 }}
              whileTap={{ scale: 0.94 }}
              className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] via-[#3B82F6] to-[#06B6D4] text-white shadow-md shadow-[#2563EB]/25 group-hover:shadow-lg group-hover:shadow-[#2563EB]/40 transition-all duration-300"
            >
              <Monitor className="w-5 h-5 text-white" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#06B6D4] ring-2 ring-white dark:ring-slate-900 animate-ping" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#06B6D4] ring-2 ring-white dark:ring-slate-900" />
            </motion.div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-heading font-extrabold text-base sm:text-lg leading-none tracking-tight text-[#1E293B] dark:text-white">
                Compu<span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent">Point</span>
              </span>
              <span className="text-[9px] font-extrabold tracking-widest uppercase text-[#64748B] dark:text-slate-400 mt-0.5">
                Tech Hub & AI
              </span>
            </div>
          </Link>

          {/* 2. DESKTOP NAVIGATION LINKS WITH ANIMATED ACTIVE PILL */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-100/70 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200/50 dark:border-slate-700/50 flex-shrink-0">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "relative px-3 xl:px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors duration-200 flex items-center gap-1.5 focus:outline-none whitespace-nowrap select-none",
                    active
                      ? "text-[#2563EB] dark:text-[#06B6D4]"
                      : "text-[#64748B] dark:text-slate-300 hover:text-[#1E293B] dark:hover:text-white"
                  )}
                >
                  {/* Animated Active Pill */}
                  {active && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-[#2563EB]/20 dark:border-[#06B6D4]/30"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                    <Icon className={cn("w-3.5 h-3.5 flex-shrink-0", active ? "text-[#2563EB] dark:text-[#06B6D4]" : "opacity-70")} />
                    <span>{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* 3. RIGHT CONTROLS: SEARCH, NOTIFICATIONS, THEME, PROFILE/AUTH */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Live Search Trigger */}
            <div className="relative" ref={searchRef}>
              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Open search modal"
                className={cn(
                  "h-9 px-2.5 sm:px-3 rounded-xl border flex items-center gap-1.5 sm:gap-2 text-xs font-medium transition-all duration-200 focus:outline-none whitespace-nowrap",
                  searchOpen
                    ? "bg-white dark:bg-slate-800 border-[#2563EB] text-[#2563EB] ring-2 ring-[#2563EB]/15"
                    : "bg-slate-100/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 text-[#64748B] dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-[#1E293B] dark:hover:text-white"
                )}
              >
                <Search className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#06B6D4] flex-shrink-0" />
                <span className="hidden md:inline">Search...</span>
                <kbd className="hidden md:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-[#64748B] dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-2xs">
                  ⌘K
                </kbd>
              </button>

              {/* Interactive Live Search Dropdown Overlay */}
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute right-0 sm:-right-8 md:right-0 top-12 w-[88vw] sm:w-[400px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50"
                  >
                    {/* Search Input Bar */}
                    <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-2 bg-slate-50/50 dark:bg-slate-900/50">
                      <Search className="w-4 h-4 text-[#2563EB] dark:text-[#06B6D4] flex-shrink-0" />
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search courses, AI tools, topics..."
                        className="w-full text-xs font-medium bg-transparent text-[#1E293B] dark:text-white placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery("")}
                          className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Results Dropdown */}
                    <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-100 dark:divide-slate-800/60">
                      {filteredResults.length === 0 ? (
                        <div className="py-8 text-center text-xs text-[#64748B] dark:text-slate-400">
                          No results found matching &quot;<span className="text-[#1E293B] dark:text-slate-200 font-semibold">{searchQuery}</span>&quot;
                        </div>
                      ) : (
                        filteredResults.map((item) => (
                          <Link
                            key={item.id}
                            to={item.href}
                            onClick={() => setSearchOpen(false)}
                            className="group p-2.5 rounded-xl flex items-start justify-between hover:bg-gradient-to-r hover:from-[#2563EB]/5 hover:to-[#06B6D4]/5 transition-colors duration-150"
                          >
                            <div>
                              <div className="flex items-center gap-2 mb-0.5">
                                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#06B6D4]/15 dark:text-[#06B6D4]">
                                  {item.category}
                                </span>
                                <h4 className="text-xs font-bold text-[#1E293B] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#06B6D4] transition-colors">
                                  {item.title}
                                </h4>
                              </div>
                              <p className="text-[11px] text-[#64748B] dark:text-slate-400 line-clamp-1">
                                {item.description}
                              </p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all self-center flex-shrink-0" />
                          </Link>
                        ))
                      )}
                    </div>

                    {/* Modal Footer */}
                    <div className="px-3 py-2 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-[#64748B] dark:text-slate-400 font-medium">
                      <span>Quick Search</span>
                      <span className="flex items-center gap-1">
                        Press <kbd className="px-1 py-0.5 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">ESC</kbd> to close
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Popover Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                className={cn(
                  "relative w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 focus:outline-none",
                  notifOpen
                    ? "bg-white dark:bg-slate-800 border-[#2563EB] text-[#2563EB]"
                    : "bg-slate-100/70 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-700/80 text-[#64748B] dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-[#1E293B] dark:hover:text-white"
                )}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900 shadow-sm animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover Menu */}
              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute right-0 top-12 w-[85vw] sm:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-[#1E293B] dark:text-white">Notifications</span>
                        {unreadCount > 0 && (
                          <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#06B6D4]/20 dark:text-[#06B6D4]">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-[11px] font-semibold text-[#2563EB] hover:text-[#1d4ed8] dark:text-[#06B6D4] transition-colors"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center flex flex-col items-center justify-center">
                          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-2">
                            <Bell className="w-4 h-4" />
                          </div>
                          <p className="text-xs font-semibold text-[#1E293B] dark:text-slate-200">All caught up!</p>
                          <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">No notifications at this time.</p>
                        </div>
                      ) : (
                        notifications.map((n) => {
                          const isSuccess = n.type === "success";
                          const isWarning = n.type === "warning";
                          return (
                            <div
                              key={n.id}
                              className={cn(
                                "p-3.5 flex gap-3 group relative transition-colors duration-150",
                                !n.read
                                  ? "bg-[#2563EB]/5 dark:bg-[#06B6D4]/5"
                                  : "hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                              )}
                            >
                              <div className="flex-shrink-0 mt-0.5">
                                <div
                                  className={cn(
                                    "w-7 h-7 rounded-lg flex items-center justify-center",
                                    isSuccess && "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400",
                                    isWarning && "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400",
                                    !isSuccess && !isWarning && "bg-blue-50 text-[#2563EB] dark:bg-blue-950/30 dark:text-[#06B6D4]"
                                  )}
                                >
                                  {isSuccess && <CheckCircle2 className="w-3.5 h-3.5" />}
                                  {isWarning && <AlertTriangle className="w-3.5 h-3.5" />}
                                  {!isSuccess && !isWarning && <Info className="w-3.5 h-3.5" />}
                                </div>
                              </div>

                              <div className="flex-1 min-w-0 pr-6">
                                <div className="flex items-center gap-1.5">
                                  <p className={cn("text-xs font-bold truncate", n.read ? "text-[#1E293B] dark:text-slate-300" : "text-[#1E293B] dark:text-white")}>
                                    {n.title}
                                  </p>
                                  {!n.read && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] dark:bg-[#06B6D4] flex-shrink-0" />
                                  )}
                                </div>
                                <p className="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5 leading-snug">
                                  {n.message}
                                </p>
                                <span className="text-[10px] text-slate-400 block mt-1 font-medium">
                                  {n.time}
                                </span>
                              </div>

                              <div className="absolute right-2 top-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={(e) => toggleNotifRead(n.id, e)}
                                  className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500"
                                  title={n.read ? "Mark unread" : "Mark read"}
                                >
                                  <Check className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={(e) => deleteNotif(n.id, e)}
                                  className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-800/60 text-[#64748B] dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:text-[#1E293B] dark:hover:text-white flex items-center justify-center transition-all duration-200 focus:outline-none flex-shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#2563EB]" />}
            </button>

            {/* 4. USER PROFILE & AUTHENTICATION CTA */}
            {isLoggedIn && user ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] rounded-xl shadow-md shadow-[#2563EB]/20 transition-all whitespace-nowrap"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>View Dashboard</span>
                </Link>
                <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 focus:outline-none"
                  aria-label="User menu dropdown"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-lg object-cover ring-2 ring-[#2563EB]/30" />
                  ) : (
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] text-white font-bold text-xs flex items-center justify-center shadow-sm">
                      {getInitials(user.name)}
                    </div>
                  )}
                  <span className="hidden sm:inline text-xs font-bold text-[#1E293B] dark:text-slate-200 max-w-[90px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                </button>

                {/* Profile Dropdown */}
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute right-0 top-12 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50"
                    >
                      <div className="p-3 bg-slate-50/80 dark:bg-slate-950/40 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-[#1E293B] dark:text-white truncate">{user.name}</p>
                          <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#06B6D4]/20 dark:text-[#06B6D4]">
                            PRO
                          </span>
                        </div>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">{user.email}</p>
                      </div>

                      <div className="p-1.5 space-y-0.5">
                        <Link
                          to="/dashboard"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#1E293B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-[#2563EB] dark:text-[#06B6D4]" /> Dashboard
                        </Link>
                        <Link
                          to="/dashboard?tab=profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#1E293B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                        >
                          <User className="w-4 h-4 text-[#2563EB] dark:text-[#06B6D4]" /> Profile
                        </Link>
                        <Link
                          to="/dashboard?tab=settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#1E293B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                        >
                          <Settings className="w-4 h-4 text-[#2563EB] dark:text-[#06B6D4]" /> Settings
                        </Link>

                        <div className="my-1 border-t border-slate-100 dark:border-slate-800" />

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors text-left"
                        >
                          <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                </div>
              </div>
            ) : (
              /* Signed-Out State CTAs */
              <div className="hidden lg:flex items-center gap-1.5 lg:gap-2 flex-shrink-0">
                <Link
                  to="/login"
                  className="px-2.5 lg:px-3.5 py-2 text-xs font-bold text-[#1E293B] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-[#06B6D4] transition-colors whitespace-nowrap"
                >
                  Sign In
                </Link>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-shrink-0">
                  <Link
                    to="/register"
                    className="px-3 lg:px-3.5 xl:px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#06B6D4] hover:from-[#1d4ed8] hover:to-[#0891b2] rounded-xl shadow-md shadow-[#2563EB]/20 hover:shadow-lg hover:shadow-[#2563EB]/30 transition-all flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Get Started</span> <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              </div>
            )}

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Mobile Menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-slate-100/70 dark:bg-slate-800/60 text-[#1E293B] dark:text-white flex items-center justify-center transition-all focus:outline-none flex-shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* 5. MOBILE DRAWER MENU OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
            />

            {/* Mobile Drawer */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed top-20 left-4 right-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-5 overflow-hidden z-50 space-y-4"
            >
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4 h-4 text-[#2563EB] dark:text-[#06B6D4]" />
                <input
                  type="text"
                  placeholder="Search courses, AI tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[#1E293B] dark:text-white placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              {/* Navigation Stack */}
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-xl text-xs font-bold transition-all",
                        active
                          ? "bg-gradient-to-r from-[#2563EB]/10 to-[#06B6D4]/15 text-[#2563EB] dark:text-[#06B6D4] border border-[#2563EB]/20"
                          : "text-[#1E293B] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={cn("w-4 h-4", active ? "text-[#2563EB] dark:text-[#06B6D4]" : "text-slate-400")} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
                {isLoggedIn && user ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-lg object-cover" />
                      ) : (
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] text-white font-bold text-xs flex items-center justify-center">
                          {getInitials(user.name)}
                        </div>
                      )}
                      <div>
                        <p className="text-xs font-bold text-[#1E293B] dark:text-white">{user.name}</p>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400">{user.email}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        to="/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="py-2.5 text-center text-xs font-bold rounded-xl bg-slate-100 dark:bg-slate-800 text-[#1E293B] dark:text-white"
                      >
                        Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="py-2.5 text-center text-xs font-bold rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 text-center text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 text-[#1E293B] dark:text-white"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMobileOpen(false)}
                      className="py-2.5 text-center text-xs font-bold rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
