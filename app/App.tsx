import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, animate } from "motion/react";
import { 
  ArrowRight, Menu, X, Globe, Play, 
  Users, EyeOff, TrendingUp, ArrowUpRight, ArrowDownRight, 
  Target, Layers, Blocks, Bot, Activity, Sparkles, 
  CheckCircle2, ShieldCheck, Lock, Wand2, Rocket, 
  Facebook, Instagram, TrendingDown, ArrowDown,
  BookOpen, Store, MonitorSmartphone, ShoppingBag, Smartphone, Building, MapPin,
  Globe2, Check, HelpCircle, Image, Lightbulb, BarChart3, Filter, PencilLine,
} from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";
import { Tooltip, TooltipContent, TooltipTrigger } from "./components/ui/tooltip";
import { HeroProductDemo } from "./components/HeroProductDemo";

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[95%] max-w-6xl z-50 transition-all duration-500 rounded-full ${
        scrolled 
          ? "bg-white/50 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] ring-1 ring-white/60" 
          : "bg-white/30 backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] ring-1 ring-white/50"
      }`}
    >
      <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-b from-white/60 to-transparent opacity-40 mix-blend-overlay"></div>

      <div className="relative px-6 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-7 h-7 drop-shadow-sm" viewBox="0 0 24 24" fill="url(#logo-gradient)" stroke="url(#logo-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <defs>
              <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c084fc" />
                <stop offset="100%" stopColor="#7e22ce" />
              </linearGradient>
            </defs>
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
          </svg>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">Levins</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          <a href="#features" className="text-sm font-medium text-gray-800 hover:text-indigo-600 transition-colors antialiased">核心能力</a>
          <a href="#cases" className="text-sm font-medium text-gray-800 hover:text-indigo-600 transition-colors antialiased">真实案例</a>
          <a href="#pricing" className="text-sm font-medium text-gray-800 hover:text-indigo-600 transition-colors antialiased">价格方案</a>
        </div>

        <div className="hidden md:flex">
          <button className="group relative px-6 py-2.5 bg-white/40 hover:bg-white/60 backdrop-blur-2xl ring-1 ring-white/60 rounded-full text-sm font-bold text-gray-800 transition-all duration-300 shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_24px_rgba(99,102,241,0.2)] hover:-translate-y-0.5 overflow-hidden">
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/80 to-transparent opacity-50 pointer-events-none"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            
            <span className="relative z-10 flex items-center gap-2 antialiased">
              Get Started
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform text-indigo-600" />
            </span>
          </button>
        </div>

        <button className="md:hidden text-gray-900 relative z-10 p-2 rounded-full bg-white/40 ring-1 ring-white/60 backdrop-blur-md shadow-sm" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute top-20 left-0 right-0 md:hidden bg-white/70 backdrop-blur-2xl ring-1 ring-white/60 shadow-[0_16px_40px_rgba(0,0,0,0.1)] rounded-3xl mx-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent opacity-50 pointer-events-none"></div>
          <div className="relative flex flex-col px-6 py-6 gap-6">
            <a href="#features" className="text-base font-medium text-gray-900 hover:text-indigo-600 transition-colors antialiased" onClick={() => setMobileMenuOpen(false)}>核心能力</a>
            <a href="#cases" className="text-base font-medium text-gray-900 hover:text-indigo-600 transition-colors antialiased" onClick={() => setMobileMenuOpen(false)}>真实案例</a>
            <a href="#pricing" className="text-base font-medium text-gray-900 hover:text-indigo-600 transition-colors antialiased" onClick={() => setMobileMenuOpen(false)}>价格方案</a>
            <button className="w-full mt-2 py-3 bg-white/40 hover:bg-white/60 backdrop-blur-xl ring-1 ring-white/60 shadow-[0_4px_12px_rgba(0,0,0,0.05)] text-gray-900 rounded-xl text-sm font-bold transition-all relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-b from-white/70 to-transparent opacity-50 pointer-events-none"></div>
               <span className="relative z-10 antialiased">Get Started</span>
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
export function Hero() {
  const underlineTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const underlineScheduleStarted = useRef(false);
  const [underlineReveal, setUnderlineReveal] = useState(false);

  const handleLine3IntroComplete = () => {
    if (underlineScheduleStarted.current) return;
    underlineScheduleStarted.current = true;
    underlineTimerRef.current = setTimeout(() => {
      setUnderlineReveal(true);
      underlineTimerRef.current = null;
    }, 600);
  };

  useEffect(() => {
    return () => {
      if (underlineTimerRef.current != null) clearTimeout(underlineTimerRef.current);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#F4F6FB] pb-12 pt-24 lg:pb-20 lg:pt-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-indigo-400/50 to-purple-500/50 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-blue-400/50 to-cyan-300/50 blur-[120px]" />
        
        <svg className="absolute w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-4 items-center">
          
          <div className="lg:col-span-5 z-20">
            <h1 className="relative z-30 mb-6 text-[2.45rem] font-extrabold leading-[1.12] tracking-tight text-gray-900 sm:text-[2.55rem] md:text-[2.65rem] lg:text-[3.1rem]">
              <motion.span
                className="block whitespace-nowrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
              >
                投了广告，没有客户来？
              </motion.span>
              <motion.span
                className="mt-1 block whitespace-nowrap"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: "easeOut" }}
              >
                问题不在预算，在于
              </motion.span>
              <motion.span
                className="mt-1 block"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
                onAnimationComplete={handleLine3IntroComplete}
              >
                <span className="relative ml-0 inline-block whitespace-nowrap pb-1">
                  <span className="relative z-10 block overflow-hidden rounded-sm">
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                      找错了人
                    </span>
                  </span>
                  <div className="absolute -bottom-2 left-0 h-3 w-full overflow-hidden text-indigo-300/80">
                    <div
                      className="h-full overflow-hidden transition-[width] duration-[400ms] ease-out"
                      style={{ width: underlineReveal ? "100%" : "0%" }}
                      aria-hidden
                    >
                      <svg
                        className="h-3 min-w-[120px] w-full"
                        viewBox="0 0 100 10"
                        preserveAspectRatio="none"
                      >
                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                      </svg>
                    </div>
                  </div>
                </span>
              </motion.span>
            </h1>

            <motion.p
              className="relative z-30 mb-6 max-w-lg text-lg font-medium leading-relaxed text-gray-600 whitespace-pre-line"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
            >
              {`Levins 自动分析你的业务，找到真正会转化的受众，
3 分钟上线第一条广告。`}
            </motion.p>

            <motion.div
              className="relative z-30 mb-2 flex flex-col gap-4 sm:flex-row"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.4, ease: "easeOut" }}
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl text-base font-semibold overflow-hidden transition-all hover:shadow-[0_8px_30px_rgb(99,102,241,0.35)] hover:-translate-y-0.5 flex items-center justify-center gap-2">
                <span className="relative z-10">立即生成第一个广告 →</span>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative w-full lg:-right-4">
            <HeroProductDemo />
          </div>

        </div>
      </div>
    </section>
  );
}
export function VideoSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#F4F6FB] to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-400/10 blur-[100px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
          >
            30 秒看懂 <span className="text-indigo-600 font-extrabold">Levins</span> 如何<span className="text-indigo-600 font-extrabold">优化</span>你的广告投放
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-700 font-medium leading-relaxed"
          >
            从生成广告到识别高质量客户，再到自动优化投放策略，整个过程无需人工干预。
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto p-[1.5px] rounded-[1.5rem] bg-gradient-to-br from-indigo-300 via-white/20 to-cyan-300 shadow-[0_30px_80px_rgba(108,93,211,0.25)] hover:scale-[1.02] transition-transform duration-500 ease-out group cursor-pointer"
        >
          <div className="relative rounded-[calc(1.5rem-1.5px)] overflow-hidden bg-gray-900 w-full aspect-[16/9]">
            <div className="absolute inset-0 bg-indigo-900/20 mix-blend-overlay z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1626540327046-b9ce0dc3b92d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
              alt="Dashboard Preview" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            
            <div className="absolute inset-0 flex items-center justify-center z-20">
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 bg-white/20 rounded-full"
                  animate={{ scale: [1, 1.4], opacity: [0.8, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                />
                
                <div className="relative w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors shadow-[0_0_40px_rgba(79,70,229,0.5)] border border-white/30">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.1)]">
                    <Play className="w-6 h-6 text-indigo-600 ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mt-16"
        >
          <div className="flex flex-col items-center justify-center text-center group cursor-default">
            <span className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-500 mb-2 transition-transform duration-300 group-hover:scale-105">
              35<span className="text-2xl md:text-3xl font-semibold">%+</span>
            </span>
            <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">ROI 提升</span>
          </div>
          
          <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent opacity-50"></div>
          
          <div className="flex flex-col items-center justify-center text-center group cursor-default">
            <span className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-indigo-600 to-purple-500 mb-2 transition-transform duration-300 group-hover:scale-105">
              80<span className="text-2xl md:text-3xl font-semibold">%</span>
            </span>
            <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">节省手动操作</span>
          </div>

          <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent opacity-50"></div>
          
          <div className="flex flex-col items-center justify-center text-center group cursor-default">
            <span className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-500 mb-2 transition-transform duration-300 group-hover:scale-105">
              24<span className="text-2xl md:text-3xl font-semibold">/7</span>
            </span>
            <span className="text-sm font-medium text-gray-500 tracking-wide uppercase">AI 自动调优</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export function CoreValues() {
  const features = [
    {
      title: "知道哪个客户是有效的",
      description:
        "通过内置埋点系统将用户行为实时回传至 Meta，\n自动区分高价值客户与无效流量，\n让广告持续找到真正会买单的人。",
      points: ["埋点实时回传用户行为", "区分高价值与无效流量", "持续找到会买单的人"],
    },
    {
      title: "不同的人，看到不同的广告",
      description:
        "AI 理解你的产品和目标用户，\n针对不同场景自动生成对应的广告创意，\n每一类人看到最适合他们的内容。",
      points: ["多场景自动生成创意", "内容与受众精准匹配", "一类人一面孔"],
    },
    {
      title: "广告在你睡觉时也在变好",
      description:
        "系统每天自动分析投放数据，\n持续调整出价策略和素材组合，\n广告效果随时间累积提升。",
      points: ["每日自动分析投放", "出价与素材持续迭代", "效果随时间累积提升"],
    },
    {
      title: "不需要自己搞定 Meta 后台",
      description:
        "无需申请账号或研究后台规则，\nLevins 提供即开即用的专业投放环境，\n3 分钟上线第一条广告。",
      points: ["免申请即开即用", "专业投放环境", "3 分钟上线首条广告"],
    },
    {
      title: "广告图，不比专业设计师差",
      description:
        "接入顶级图像生成模型，自动产出符合\nMeta 投放规范的高清广告素材。\n无需设计经验，无需任何工具。",
      points: ["Nanobanana 2 顶级图像生成", "Gemini 加持，文案更能打动人"],
    },
    {
      title: "数据会说话，结果一目了然",
      description:
        "健康度评分、转化漏斗、AI 优化建议实时呈现，\n系统直接告诉你下一步该做什么。",
      points: ["广告健康度实时评分", "转化漏斗精准定位断链", "AI 直接告诉你下一步怎么做"],
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#FAFAFC] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight"
          >
            让真正有需求的人先看到你
          </motion.h2>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          <div className="flex flex-col gap-6 md:gap-8 xl:min-h-[300px] xl:flex-row xl:items-stretch">
            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[38]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#804bee] to-[#6d28d9] rounded-[2rem] overflow-hidden shadow-xl shadow-purple-900/10 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] bg-black/10 rounded-full blur-[80px] pointer-events-none"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[0].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium">
                  {features[0].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: -10 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -3, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] right-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><Users className="w-5 h-5 text-emerald-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[0].points[0]}</span>
                  </div>
                  <div className="flex items-end justify-between mt-3">
                    <div className="h-10 w-28 bg-gray-100 rounded-md flex items-end gap-1.5 p-1.5">
                      <div className="w-full bg-emerald-200 rounded-sm h-[30%]"></div>
                      <div className="w-full bg-emerald-300 rounded-sm h-[60%]"></div>
                      <div className="w-full bg-emerald-500 rounded-sm h-[100%]"></div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1.5 rounded-md flex items-center"><ArrowUpRight className="w-3 h-3 mr-1" /> 34% 提升</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: -30, scale: 0.9, rotate: 12 }, hover: { opacity: 1, x: 0, scale: 1, rotate: 5, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 right-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0"><EyeOff className="w-5 h-5 text-rose-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[0].points[1]}</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-1.5">
                    <div className="w-[15%] h-full bg-rose-500 rounded-full"></div>
                  </div>
                  <div className="text-[10px] font-semibold text-gray-400 text-right uppercase tracking-wider">Filtered Low-Quality</div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: -8 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -2, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] right-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0"><TrendingUp className="w-5 h-5 text-indigo-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-snug">{features[0].points[2]}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-50 rounded-lg p-2 flex flex-col border border-slate-100">
                      <span className="text-[10px] font-bold text-gray-400 mb-0.5">CPA</span>
                      <span className="text-base font-black text-gray-900 flex items-center gap-1"><ArrowDownRight className="w-3 h-3 text-emerald-500" /> $12.4</span>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2 flex flex-col border border-slate-100">
                      <span className="text-[10px] font-bold text-gray-400 mb-0.5">ROAS</span>
                      <span className="text-base font-black text-gray-900 flex items-center gap-1"><ArrowUpRight className="w-3 h-3 text-indigo-500" /> 2.8x</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[62]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563eb] to-[#0891b2] rounded-[2rem] overflow-hidden shadow-xl shadow-blue-900/10 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,#ffffff20_0%,transparent_60%)] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: 20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 ml-auto flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-right text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[1].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium text-right">
                  {features[1].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: 10 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 4, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] left-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0"><Target className="w-5 h-5 text-blue-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[1].points[0]}</span>
                  </div>
                  <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100 flex gap-2">
                    <div className="flex-1 h-6 bg-blue-100 rounded-md overflow-hidden relative"><div className="absolute left-0 bottom-0 top-0 bg-blue-500 w-[85%]"></div></div>
                    <div className="w-1/3 h-6 bg-blue-100 rounded-md overflow-hidden relative"><div className="absolute left-0 bottom-0 top-0 bg-blue-400 w-[60%]"></div></div>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: 30, scale: 0.9, rotate: -12 }, hover: { opacity: 1, x: 0, scale: 1, rotate: -3, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 left-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shrink-0"><Blocks className="w-5 h-5 text-cyan-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[1].points[1]}</span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="w-full h-2 bg-cyan-100 rounded-full"><div className="w-[40%] h-full bg-cyan-500 rounded-full"></div></div>
                    <div className="w-full h-2 bg-cyan-100 rounded-full"><div className="w-[70%] h-full bg-cyan-400 rounded-full"></div></div>
                    <div className="w-full h-2 bg-cyan-100 rounded-full"><div className="w-[90%] h-full bg-cyan-600 rounded-full"></div></div>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: 6 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 2, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] left-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0"><Layers className="w-5 h-5 text-teal-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[1].points[2]}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col gap-6 md:gap-8 xl:min-h-[300px] xl:flex-row xl:items-stretch">
            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[62]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] to-[#312e81] rounded-[2rem] overflow-hidden shadow-xl shadow-indigo-950/20 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#6366f130_0%,transparent_60%)] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[2].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium">
                  {features[2].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: -8 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -2, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] right-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0"><Bot className="w-5 h-5 text-indigo-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[2].points[0]}</span>
                    <div className="ml-auto w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)] animate-pulse"></div>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: -30, scale: 0.9, rotate: 10 }, hover: { opacity: 1, x: 0, scale: 1, rotate: 4, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 right-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0"><Activity className="w-5 h-5 text-blue-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[2].points[1]}</span>
                  </div>
                  <div className="w-full bg-slate-50 rounded-lg h-10 flex items-center justify-between px-3 border border-slate-100">
                    <div className="flex gap-1.5 items-end h-5 w-full">
                        {[40, 60, 45, 80, 55, 90, 100, 60, 85].map((h, i) => (
                          <motion.div key={i} className="flex-1 bg-blue-500 rounded-t-sm" animate={{ height: [`${h}%`, `${h*0.5}%`, `${h}%`] }} transition={{ repeat: Infinity, duration: 1.5, delay: i*0.1 }} style={{ height: `${h}%` }}></motion.div>
                        ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: -12 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -4, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] right-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center shrink-0"><Sparkles className="w-5 h-5 text-purple-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[2].points[2]}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[38]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#059669] to-[#0f766e] rounded-[2rem] overflow-hidden shadow-xl shadow-emerald-900/10 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: 20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 ml-auto flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-right text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[3].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium text-right">
                  {features[3].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: 8 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 3, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] left-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><CheckCircle2 className="w-5 h-5 text-emerald-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[3].points[0]}</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: 30, scale: 0.9, rotate: -10 }, hover: { opacity: 1, x: 0, scale: 1, rotate: -4, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 left-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center shrink-0"><ShieldCheck className="w-5 h-5 text-teal-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[3].points[1]}</span>
                  </div>
                  <div className="flex items-center gap-3 bg-teal-50 p-3 rounded-lg border border-teal-100">
                    <div className="flex-1 h-2.5 bg-white rounded-full overflow-hidden"><div className="w-full h-full bg-teal-500 rounded-full"></div></div>
                    <span className="text-[11px] font-black text-teal-700 tracking-wider">SECURE</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: 6 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 2, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] left-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"><Lock className="w-5 h-5 text-emerald-700" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[3].points[2]}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>

          <div className="flex flex-col gap-6 md:gap-8 xl:min-h-[300px] xl:flex-row xl:items-stretch">
            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[58]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] to-[#1E293B] rounded-[2rem] overflow-hidden shadow-xl shadow-slate-900/30 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,#6366f118_0%,transparent_55%)] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: -20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[4].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium">
                  {features[4].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: -10 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -3, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] right-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0"><Image className="w-5 h-5 text-slate-700" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[4].points[0]}</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: -30, scale: 0.9, rotate: 12 }, hover: { opacity: 1, x: 0, scale: 1, rotate: 5, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 right-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center shrink-0"><PencilLine className="w-5 h-5 text-violet-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[4].points[1]}</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: -8 }, hover: { opacity: 1, y: 0, scale: 1, rotate: -2, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] right-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <span className="inline-block rounded-full bg-violet-600 px-[10px] py-1 text-xs font-semibold text-white">
                      Gemini
                    </span>
                    <div className="mt-3 space-y-2.5 text-left">
                      <p className="text-[13px] font-medium text-violet-600">Grow your business faster</p>
                      <p className="text-[12px] text-gray-700">
                        Reach the right aud
                        <span className="inline-block animate-pulse font-medium text-gray-800">|</span>
                      </p>
                      <div className="h-2 w-[60%] rounded-full bg-[#E5E7EB]" aria-hidden />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-[#F3F4F6] px-2 py-1 text-xs text-gray-600">✓ 高转化率文案</span>
                      <span className="rounded-full bg-[#F3F4F6] px-2 py-1 text-xs text-gray-600">✓ 多语言支持</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial="initial" whileHover="hover"
              className="relative flex h-auto min-h-[220px] w-full min-w-0 flex-col cursor-default group z-10 hover:z-50 transition-all duration-500 xl:min-h-0 xl:basis-0 xl:grow-[42]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2D1B69] to-[#4C1D95] rounded-[2rem] overflow-hidden shadow-xl shadow-violet-950/30 transition-transform duration-500 group-hover:scale-[0.98]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,#a78bfa22_0%,transparent_50%)] pointer-events-none"></div>
              </div>

              <motion.div
                variants={{
                  initial: { x: 0 },
                  hover: { x: 20, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
                }}
                className="relative z-10 ml-auto flex max-w-md flex-col justify-start p-[28px] pointer-events-none"
              >
                <h3 className="text-right text-[clamp(1rem,2.4vw,1.75rem)] font-bold leading-[1.2] tracking-tight text-white whitespace-nowrap lg:text-[1.65rem] xl:text-[1.75rem]">
                  {features[5].title}
                </h3>
                <p className="mt-[calc(0.75rem+35px)] whitespace-pre-line text-right text-[0.95rem] lg:text-base text-white/90 leading-relaxed font-medium">
                  {features[5].description}
                </p>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none z-20">
                <motion.div 
                  variants={{ initial: { opacity: 0, y: 30, scale: 0.9, rotate: 10 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 4, transition: { duration: 0.5, delay: 0.05, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[-50px] left-[15%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center shrink-0"><BarChart3 className="w-5 h-5 text-violet-700" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[5].points[0]}</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, x: 30, scale: 0.9, rotate: -12 }, hover: { opacity: 1, x: 0, scale: 1, rotate: -3, transition: { duration: 0.5, delay: 0.15, type: "spring", bounce: 0.4 } } }} 
                  className="absolute top-[50%] -translate-y-1/2 left-[-100px] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center shrink-0"><Filter className="w-5 h-5 text-purple-700" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[5].points[1]}</span>
                  </div>
                </motion.div>

                <motion.div 
                  variants={{ initial: { opacity: 0, y: -30, scale: 0.9, rotate: 6 }, hover: { opacity: 1, y: 0, scale: 1, rotate: 2, transition: { duration: 0.5, delay: 0.25, type: "spring", bounce: 0.4 } } }} 
                  className="absolute bottom-[-50px] left-[25%] w-[290px] bg-white/95 backdrop-blur-xl rounded-[1.25rem] p-5 shadow-[0_25px_50px_rgba(0,0,0,0.12)] border border-white"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0"><Lightbulb className="w-5 h-5 text-amber-600" /></div>
                    <span className="text-[1rem] font-bold text-gray-800 leading-tight">{features[5].points[2]}</span>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col items-center">
                      <div
                        className="relative grid h-[104px] w-[104px] place-items-center rounded-full p-[10px]"
                        style={{
                          background:
                            "conic-gradient(#7c3aed 0deg 280.8deg, #e9d5ff 280.8deg 360deg)",
                        }}
                      >
                        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white">
                          <span className="text-3xl font-black tracking-tight text-gray-900">78</span>
                          <span className="text-[9px] font-semibold text-gray-400">健康度</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-stretch justify-center gap-4 border-t border-slate-100 pt-3">
                      <div className="flex flex-1 flex-col items-center gap-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">CPA</span>
                        <span className="flex items-center gap-0.5 text-sm font-black text-emerald-600">
                          <ArrowDownRight className="h-4 w-4" />
                          $12.4
                        </span>
                      </div>
                      <span className="w-px shrink-0 self-stretch min-h-[2rem] bg-slate-200" aria-hidden />
                      <div className="flex flex-1 flex-col items-center gap-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wide text-gray-400">ROAS</span>
                        <span className="flex items-center gap-0.5 text-sm font-black text-emerald-600">
                          <ArrowUpRight className="h-4 w-4" />
                          2.8x
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
export function Execution() {
  const [activeCycleId, setActiveCycleId] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCycleId((prev) => (prev + 1) % 4);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    {
      id: 0,
      title: "输入网址（AI分析业务）",
      desc: "粘贴官网或店铺链接，系统自动理解你的产品与目标受众。",
      icon: <Globe2 className="w-6 h-6 text-white" />,
      color: "from-[#0066FF] to-[#00F0FF]",
      glow: "rgba(0,198,255,0.35)",
    },
    {
      id: 1,
      title: "AI生成广告素材（文案+图像）",
      desc: "基于业务信息自动生成投放文案与配图，减少从零撰写与设计的成本。",
      icon: <Wand2 className="w-6 h-6 text-white" />,
      color: "from-[#8A2BE2] to-[#FF00FF]",
      glow: "rgba(255,0,255,0.35)",
    },
    {
      id: 2,
      title: "一键上线投放",
      desc: "无需繁琐配置，快速发布广告并进入投放。",
      icon: <Rocket className="w-6 h-6 text-white" />,
      color: "from-[#FF0055] to-[#FF8C00]",
      glow: "rgba(255,0,85,0.35)",
    },
    {
      id: 3,
      title: "自动分析 + 持续优化",
      desc: "追踪关键指标并自动迭代素材与策略，让投放持续向好。",
      icon: <Activity className="w-6 h-6 text-white" />,
      color: "from-[#4338CA] to-[#8B5CF6]",
      glow: "rgba(139,92,246,0.35)",
    },
  ];

  return (
    <section className="py-32 bg-[#FAFAFC] relative overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[80%] bg-[#E9D5FF]/30 rounded-full blur-[140px]"></div>
        <div className="absolute top-[10%] right-[-10%] w-[70%] h-[90%] bg-[#E2E8F0]/40 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-[#FFFFFF]/60 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16 relative z-30">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            输入网址，
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]">3 分钟</span>
            上线第一条广告
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-500 font-medium leading-[1.8] max-w-2xl mx-auto tracking-wide"
          >
            Levins 不只是帮你生成和投放广告，更会在广告上线后持续分析效果并自动优化策略，让数据在系统中持续流动循环。
          </motion.p>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-stretch lg:justify-between gap-4 lg:gap-2 w-full max-w-6xl mx-auto">
          {steps.map((step, idx) => (
            <React.Fragment key={step.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                animate={{
                  scale: activeCycleId === step.id ? 1.03 : 1,
                  y: activeCycleId === step.id ? -4 : 0,
                }}
                className="flex-1 min-w-0 bg-white/60 backdrop-blur-[30px] rounded-[28px] p-6 flex flex-col gap-4 relative overflow-hidden transition-all duration-500"
                style={{
                  boxShadow:
                    activeCycleId === step.id
                      ? `inset 0 0 0 1px rgba(255,255,255,0.8), 0 0 28px ${step.glow}, 0 12px 32px rgba(0,0,0,0.06)`
                      : `inset 0 0 0 1px rgba(255,255,255,0.6), 0 8px 32px rgba(0,0,0,0.03)`,
                }}
              >
                <motion.div
                  animate={{
                    boxShadow:
                      activeCycleId === step.id
                        ? [
                            "inset 0 2px 4px rgba(255,255,255,0.3)",
                            `inset 0 2px 4px rgba(255,255,255,0.3), 0 0 18px ${step.glow}`,
                            "inset 0 2px 4px rgba(255,255,255,0.3)",
                          ]
                        : "inset 0 2px 4px rgba(255,255,255,0.3)",
                  }}
                  transition={{ duration: 2, repeat: activeCycleId === step.id ? Infinity : 0 }}
                  className={`w-12 h-12 rounded-[14px] bg-gradient-to-br ${step.color} flex items-center justify-center shrink-0`}
                >
                  {step.icon}
                </motion.div>
                <div>
                  <h3 className="text-[1.05rem] md:text-[1.12rem] font-semibold text-gray-900 mb-2 tracking-tight leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-[1.75] text-[0.9rem] md:text-[0.95rem] font-medium tracking-wide">
                    {step.desc}
                  </p>
                </div>
              </motion.div>

              {idx < steps.length - 1 && (
                <>
                  <div className="hidden lg:flex items-center justify-center shrink-0 w-6 text-indigo-400 self-center" aria-hidden>
                    <ArrowRight className="w-7 h-7" strokeWidth={2} />
                  </div>
                  <div className="flex lg:hidden items-center justify-center text-indigo-400 py-0" aria-hidden>
                    <ArrowDown className="w-7 h-7" strokeWidth={2} />
                  </div>
                </>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CaseStudies() {
  const cases = [
    {
      industry: "跨境电商",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1612703769284-0103b1e5ef70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "ROI 提升", value: "+210%" },
        { label: "成本下降", value: "-55%" }
      ],
      desc: "自动识别高转化人群"
    },
    {
      industry: "教育行业",
      icon: BookOpen,
      image: "https://images.unsplash.com/photo-1758611971270-89ce7ed506e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "线索成本", value: "-60%" },
        { label: "转化率", value: "+130%" }
      ],
      desc: "分场景广告提升转化"
    },
    {
      industry: "本地服务",
      icon: Store,
      image: "https://images.unsplash.com/photo-1760636803392-85a2a18e562d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "获客提升", value: "+300%" },
        { label: "人工操作", value: "-90%" }
      ],
      desc: "自动优化实现稳定增长"
    },
    {
      industry: "SaaS 产品",
      icon: MonitorSmartphone,
      image: "https://images.unsplash.com/photo-1604870560288-2209dc046e01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "注册成本", value: "-48%" },
        { label: "试用转化", value: "+95%" }
      ],
      desc: "提高高质量用户占比"
    },
    {
      industry: "电商独立站（DTC）",
      icon: ShoppingBag,
      image: "https://images.unsplash.com/photo-1758522484646-c8694d1784fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "ROAS", value: "+180%" },
        { label: "跳出率", value: "-35%" }
      ],
      desc: "优化用户转化路径"
    },
    {
      industry: "APP 推广",
      icon: Smartphone,
      image: "https://images.unsplash.com/photo-1646737554389-49329965ef01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "安装成本", value: "-52%" },
        { label: "次日留存", value: "+40%" }
      ],
      desc: "精准识别高质量用户"
    },
    {
      industry: "B2B 服务",
      icon: Building,
      image: "https://images.unsplash.com/photo-1769740333462-9a63bfa914bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "有效线索", value: "+170%" },
        { label: "无效流量", value: "-60%" }
      ],
      desc: "聚焦真实需求客户"
    },
    {
      industry: "线下门店",
      icon: MapPin,
      image: "https://images.unsplash.com/photo-1648808694138-6706c5efc80a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      stats: [
        { label: "到店转化", value: "+120%" },
        { label: "获客成本", value: "-45%" }
      ],
      desc: "强化本地精准投放"
    }
  ];

  return (
    <section id="cases" className="py-24 bg-[#FAFAFC] relative overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex items-center justify-center">
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-[#A78BFA]/15 rounded-full blur-[120px] mix-blend-multiply opacity-80"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#60A5FA]/15 rounded-full blur-[100px] mix-blend-multiply opacity-80"></div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
        .pause-on-hover:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-semibold text-gray-900 mb-6 tracking-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            真实投放数据
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 tracking-wide"
          >
            以下数据来自 Levins 用户的实际投放记录
          </motion.p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden pause-on-hover group">
        <div className="absolute top-0 bottom-0 left-0 w-48 bg-gradient-to-r from-[#FAFAFC] via-[#FAFAFC]/90 to-transparent z-30 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-48 bg-gradient-to-l from-[#FAFAFC] via-[#FAFAFC]/90 to-transparent z-30 pointer-events-none"></div>

        <div className="flex w-max animate-marquee gap-10 py-16 px-6 relative z-20 items-center">
          {[...cases, ...cases].map((item, idx) => {
            const Icon = item.icon;
            const staggerOffset = idx % 2 === 0 ? "translate-y-8" : "-translate-y-8";
            
            return (
              <div
                key={idx}
                className={`relative flex-shrink-0 transition-transform duration-700 ease-out ${staggerOffset}`}
              >
                <div className="relative p-[1px] rounded-[2.5rem] w-[340px] h-[460px] cursor-pointer group/card transition-all duration-700 hover:-translate-y-2 z-10 shadow-[10px_20px_40px_-15px_rgba(0,0,0,0.06)] hover:shadow-[20px_30px_60px_-15px_rgba(0,0,0,0.12)]">
                  <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-white/90 via-white/10 to-[#8B5CF6]/30 opacity-60 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                  <div className="relative h-full w-full bg-[#FAFAFC] rounded-[calc(2.5rem-1px)] overflow-hidden flex flex-col shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_1px_0_1px_rgba(255,255,255,0.4)]">
                    
                    <div className="absolute inset-0 w-full h-full z-0">
                      <img 
                        src={item.image} 
                        alt={item.industry} 
                        className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-1000 ease-out opacity-95" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 mix-blend-multiply"></div>
                    </div>
                    
                    <div className="absolute top-5 left-5 px-3 py-1.5 rounded-full bg-black/15 backdrop-blur-md border border-white/20 shadow-sm flex items-center gap-1.5 z-20">
                      <Icon className="w-3.5 h-3.5 text-white/90" strokeWidth={1.5} />
                      <span className="text-[11px] font-medium text-white/95 tracking-widest uppercase">
                        {item.industry}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 p-5 flex flex-col gap-4 bg-white border border-gray-100/50 rounded-[calc(2.5rem-16px)] shadow-[0_12px_30px_rgba(0,0,0,0.08)] z-10 transition-transform duration-700 group-hover/card:-translate-y-1">
                      
                      <div className="flex justify-between items-start w-full gap-2">
                        {item.stats.map((stat, i) => {
                          const isNegative = stat.value.includes('-');
                          const colorClass = isNegative ? "text-[#8E8E93]" : "text-[#00D26A]";
                          const glowColor = isNegative ? "transparent" : "rgba(0,210,106,0.2)";

                          return (
                            <div key={i} className="flex flex-col gap-0.5">
                              <div className="flex items-center gap-0.5">
                                {isNegative ? (
                                  <TrendingDown className={`w-4 h-4 ${colorClass}`} strokeWidth={2.5} />
                                ) : (
                                  <ArrowUpRight className={`w-4 h-4 ${colorClass}`} strokeWidth={2.5} />
                                )}
                                <span 
                                  className={`text-[1.35rem] font-semibold tracking-tight ${colorClass} font-sans`}
                                  style={{ textShadow: `0 0 12px ${glowColor}` }}
                                >
                                  {stat.value}
                                </span>
                              </div>
                              <span className="text-[10.5px] text-gray-500 font-medium tracking-widest uppercase ml-0.5">
                                {stat.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-3 border-t border-black/5">
                        <p className="text-[13px] text-gray-800 leading-relaxed font-medium tracking-wide">
                          {item.desc}
                        </p>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-snug mt-1">
                        数据来源：Levins 平台 2025 年投放记录
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-16 mb-4 relative z-20 flex justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center px-8 py-3 rounded-full bg-gradient-to-r from-gray-200/20 via-gray-300/30 to-gray-200/20 backdrop-blur-md border border-gray-300/30 shadow-[0_2px_15px_rgba(0,0,0,0.02)]"
        >
          <span className="text-[13px] font-medium text-gray-500 tracking-widest">
            无论你的行业是什么，Levins 都能帮你找到更高转化的人群，并持续优化投放效果
          </span>
        </motion.div>
      </div>
    </section>
  );
}
function Counter({ 
  from = 0, 
  to, 
  duration = 2, 
  prefix = "", 
  suffix = "",
  className = ""
}: { 
  from?: number; 
  to: number | string; 
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && nodeRef.current && typeof to === 'number') {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = `${prefix}${Math.round(value)}${suffix}`;
          }
        }
      });
      return () => controls.stop();
    } else if (inView && nodeRef.current && typeof to === 'string') {
      nodeRef.current.textContent = `${prefix}${to}${suffix}`;
    }
  }, [inView, from, to, duration, prefix, suffix]);

  return (
    <span ref={nodeRef} className={className}>
      {typeof to === 'number' ? `${prefix}0${suffix}` : `${prefix}${to}${suffix}`}
    </span>
  );
}

export function GlobalPresence() {
  const stats = [
    {
      label: "覆盖国家",
      value: 50,
      suffix: "+",
      emphasize: false,
    },
    {
      label: "支持语言",
      value: 15,
      suffix: "+",
      emphasize: false,
    },
    {
      label: "广告启动时间",
      value: 3,
      prefix: "<",
      suffix: "min",
      emphasize: true,
    },
    {
      label: "系统运行",
      value: "24/7",
      suffix: "",
      emphasize: false,
    },
  ];

  return (
    <section className="py-24 relative bg-[#f8fafc] overflow-hidden border-b border-gray-100 min-h-[700px] flex items-center">
      
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-40 pointer-events-none">
        <ComposableMap 
          projection="geoMercator" 
          projectionConfig={{ scale: 130, center: [0, 30] }}
          className="w-full max-w-[1200px] h-auto object-cover"
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#cbd5e1"
                  stroke="#f8fafc"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>
        </ComposableMap>
      </div>

      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#f8fafc_80%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            3 分钟，你的广告就在全球跑起来
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto"
          >
            Levins 正在帮助不同行业的企业，在全球范围内持续优化广告投放效果。
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 items-end">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 + 0.2, duration: 0.6, type: "spring", stiffness: 100 }}
              className={`flex flex-col items-center justify-center text-center group ${
                stat.emphasize ? "md:scale-105" : ""
              }`}
            >
              <div className="relative z-10 flex items-baseline justify-center mb-2 w-full text-center group-hover:-translate-y-2 transition-transform duration-300 ease-out">
                <Counter
                  to={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  duration={2.5}
                  className={
                    stat.emphasize
                      ? "text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tight whitespace-nowrap drop-shadow-sm"
                      : "text-2xl md:text-4xl font-extrabold text-slate-500 tracking-tight whitespace-nowrap"
                  }
                />
              </div>

              <p
                className={`relative z-10 font-bold tracking-widest mt-2 ${
                  stat.emphasize
                    ? "text-sm md:text-base text-gray-700"
                    : "text-xs md:text-sm text-slate-500"
                }`}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MarketingFaq() {
  const faqs = [
    {
      q: "发布广告需要我自己有 Meta 账号吗？",
      a: "免费版和 Starter 版无需自己的账号——Levins 提供共享的专业 Meta 广告账号，开通即用，无需任何前期配置。Pro 版及以上支持绑定你自己的 Meta 账号。",
    },
    {
      q: "积分是什么，怎么计算？",
      a: "积分（Credits）是 Levins 的使用单位。生成广告方案、预览和修改全程免费，只有点击「发布上线」时才会消耗积分。使用标准图像模型每次投放消耗 2 积分，使用顶级 Nanobanana 2 模型消耗 8 积分。\n每月积分随订阅自动续期。",
    },
    {
      q: "$19 / $59 的费用包含广告预算吗？",
      a: "不包含。订阅费是 Levins 平台的使用费。你的广告预算由你自己设定，100% 直接进入 Meta 投放，Levins 不收取任何广告手续费。",
    },
    {
      q: "完全没有投广告经验，能用吗？",
      a: "完全可以。Levins 的设计目标就是让零经验的业主 3 分钟内上线第一条广告。输入你的网址，AI 自动分析业务、生成素材、配置受众——你只需要确认和发布。",
    },
    {
      q: "效果不好怎么办？",
      a: "Levins 的 AI 每天自动分析投放数据并给出优化建议。通常 48 小时后系统会推送第一份诊断报告。Pro 版用户还可以通过 CAPI 归因功能精确定位转化断点。如需人工介入，可随时联系客服团队。",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#FAFAFC] relative font-sans border-b border-gray-100/80">
      <div className="mx-auto max-w-[720px] px-6">
        <div className="mb-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl"
          >
            常见问题
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-gray-200/90 bg-white/90 px-1 shadow-sm backdrop-blur-sm sm:px-2"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`faq-${i}`}
                className="border-b border-gray-100 px-3 last:border-b-0 sm:px-4"
              >
                <AccordionTrigger className="group w-full items-start gap-3 py-5 text-left text-[15px] font-semibold text-gray-900 hover:no-underline data-[state=open]:text-indigo-700 md:text-base [&>svg]:hidden">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-base font-light leading-none text-gray-500">
                    <span className="group-data-[state=open]:hidden">+</span>
                    <span className="hidden group-data-[state=open]:inline">−</span>
                  </span>
                  <span className="min-w-0 flex-1 pr-2">{item.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-[13px] leading-relaxed text-gray-600 md:text-sm">
                  <p className="whitespace-pre-line pb-5 pl-9 pr-2">{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

const CREDITS_TOOLTIP_LINES = [
  "生成预览免费，发布上线才消耗积分。",
  "使用 Nanobanana 2 每次投放消耗 8 积分，标准模型消耗 2 积分。",
] as const;

const CREDIT_TOPUP_ROWS = [
  { name: "小试包", credits: "50 Credits", price: "$4", recommended: false },
  { name: "标准包", credits: "200 Credits", price: "$12", recommended: true },
  { name: "大包", credits: "600 Credits", price: "$29", recommended: false },
] as const;

export function CreditTopupSection() {
  return (
    <section id="credit-topup" className="border-b border-gray-100 bg-white py-16 font-sans">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-xl font-bold tracking-tight text-gray-900 md:text-2xl"
        >
          积分用完了？随时加购
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="overflow-hidden rounded-2xl border border-gray-200/90 bg-[#FAFAFC] shadow-sm"
        >
          {CREDIT_TOPUP_ROWS.map((row, idx) => (
            <div
              key={row.name}
              className={`flex flex-col gap-3 border-gray-200/80 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 ${
                idx > 0 ? "border-t" : ""
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="text-sm font-bold text-gray-900">{row.name}</span>
                {row.recommended && (
                  <span className="rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    推荐
                  </span>
                )}
              </div>
              <div className="text-sm font-semibold tabular-nums text-gray-600 sm:w-36 sm:text-center">{row.credits}</div>
              <div className="flex items-center justify-between gap-4 sm:w-44 sm:shrink-0 sm:justify-end">
                <span className="text-base font-extrabold text-gray-900">{row.price}</span>
                <button
                  type="button"
                  className="rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:brightness-105"
                >
                  购买
                </button>
              </div>
            </div>
          ))}
        </motion.div>
        <p className="mt-4 text-center text-xs text-gray-400">补充包当月有效，不滚入下月 · 订阅用户享 9 折</p>
      </div>
    </section>
  );
}

type BillingCycle = "monthly" | "quarterly" | "yearly";

type PlanFeature = { text: string; included: boolean; badge?: string };

type PlanDef = {
  id: string;
  name: string;
  subtitle: string;
  tier: "free" | "starter" | "pro" | "enterprise";
  priceByBilling: Record<BillingCycle, number | null>;
  cta: string;
  ctaStyle: "secondary" | "primary" | "primaryStrong" | "outline";
  features: PlanFeature[];
};

const PRICING_PLANS: PlanDef[] = [
  {
    id: "free",
    name: "Free",
    subtitle: "跑出你的第一条广告",
    tier: "free",
    priceByBilling: { monthly: 0, quarterly: 0, yearly: 0 },
    cta: "免费开始 →",
    ctaStyle: "secondary",
    features: [
      { text: "20 Credits / 月", included: true },
      { text: "1 个广告项目", included: true },
      { text: "Levins 共享 Meta 账号（即开即用）", included: true },
      { text: "无限生成预览（发布才扣积分）", included: true },
      { text: "基础数据看板", included: true },
      { text: "AI 优化建议", included: false },
      { text: "归因数据回传", included: false },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    subtitle: "持续投放，控制成本",
    tier: "starter",
    priceByBilling: { monthly: 19, quarterly: 16, yearly: 13 },
    cta: "立即开始 →",
    ctaStyle: "primary",
    features: [
      { text: "100 Credits / 月", included: true },
      { text: "5 个广告项目", included: true },
      { text: "绑定 1 个自有 Meta 账号", included: true },
      { text: "无限生成预览（发布才扣积分）", included: true },
      { text: "完整数据看板（含频次 / 预算节奏）", included: true },
      { text: "AI 优化建议（每周 1 次）", included: true },
      { text: "邮件客服支持", included: true },
      { text: "归因数据回传", included: false },
    ],
  },
  {
    id: "pro",
    name: "Pro",
    subtitle: "知道为什么有效，越投越准",
    tier: "pro",
    priceByBilling: { monthly: 59, quarterly: 49, yearly: 39 },
    cta: "立即开始 →",
    ctaStyle: "primaryStrong",
    features: [
      { text: "500 Credits / 月", included: true },
      { text: "无限广告项目", included: true },
      { text: "绑定 3 个 Meta 账号", included: true },
      { text: "无限生成预览（发布才扣积分）", included: true },
      { text: "完整数据看板 + CAPI 数据回传", included: true, badge: "Pro 专属" },
      { text: "归因漏斗分析", included: true },
      { text: "AI 优化建议（每日实时）", included: true },
      { text: "A/B 测试（多版本对比）", included: true },
      { text: "优先客服（24h 响应）", included: true },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "规模化投放 / 团队协作",
    tier: "enterprise",
    priceByBilling: { monthly: null, quarterly: null, yearly: null },
    cta: "联系我们 →",
    ctaStyle: "outline",
    features: [
      { text: "无限 Credits", included: true },
      { text: "无限广告项目 / Meta 账号", included: true },
      { text: "专属模型训练（品牌风格定制）", included: true },
      { text: "CRM / 电商系统集成", included: true },
      { text: "实时数据分析 + 自定义归因", included: true },
      { text: "专属客户成功经理（1v1）", included: true },
      { text: "SLA 服务保障", included: true },
    ],
  },
];

export function Pricing() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");

  const billingLabel: Record<BillingCycle, string> = {
    monthly: "月付",
    quarterly: "季付",
    yearly: "年付",
  };

  const periodLabel: Record<BillingCycle, string> = {
    monthly: "月",
    quarterly: "月",
    yearly: "月",
  };

  const cycleHint: Record<BillingCycle, string> = {
    monthly: "按月结算",
    quarterly: "按季折算月价",
    yearly: "按年折算月价",
  };

  return (
    <section id="pricing" className="py-24 bg-[#FAFAFC] relative font-sans overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[10%] w-[30%] h-[50%] bg-[#8B5CF6]/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[30%] h-[50%] bg-[#A855F7]/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-semibold text-gray-900 mb-6 tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            简单透明，按效果付费
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-500 tracking-wide leading-relaxed"
          >
            生成广告永远免费，发布上线才消耗积分。
            <br />
            广告预算 100% 用于 Meta 投放，Levins 不收任何手续费。
          </motion.p>
        </div>

        <div className="mb-14 flex flex-col items-center gap-3">
          <div
            className="inline-flex rounded-full bg-gray-200/60 p-1.5 gap-1 shadow-inner"
            role="tablist"
            aria-label="付费周期"
          >
            {(["monthly", "quarterly", "yearly"] as const).map((key) => {
              const active = billing === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBilling(key)}
                  className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "bg-white text-gray-900 shadow-md ring-1 ring-gray-200/80"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {billingLabel[key]}
                    {key === "quarterly" && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        省 16%
                      </span>
                    )}
                    {key === "yearly" && (
                      <span className="flex items-center gap-1">
                        <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                          省 1/3
                        </span>
                        <span className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          最受欢迎
                        </span>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-gray-400">{cycleHint[billing]}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:items-stretch lg:gap-5">
          {PRICING_PLANS.map((plan, idx) => {
            const raw = plan.priceByBilling[billing];
            const isEnterprise = plan.tier === "enterprise";
            const isPro = plan.tier === "pro";

            const orderClass =
              plan.tier === "free"
                ? "order-2 lg:order-1"
                : plan.tier === "starter"
                  ? "order-3 lg:order-2"
                  : plan.tier === "pro"
                    ? "order-1 lg:order-3"
                    : "order-4 lg:order-4";

            const ctaClass =
              plan.ctaStyle === "secondary"
                ? "bg-gray-100 text-gray-800 ring-1 ring-gray-200/80 hover:bg-gray-200/80"
                : plan.ctaStyle === "primary"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35"
                  : plan.ctaStyle === "primaryStrong"
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/30 ring-2 ring-indigo-400/40 hover:brightness-105"
                    : "bg-transparent text-indigo-700 ring-2 ring-indigo-200 hover:bg-indigo-50";

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.45 }}
                className={`relative flex h-full flex-col rounded-[28px] border bg-[#F8F9FA] p-7 transition-all duration-300 lg:p-8 ${orderClass} ${
                  isPro
                    ? "z-[1] border-indigo-400/70 bg-white shadow-[0_20px_50px_-12px_rgba(99,102,241,0.35)] lg:-translate-y-1"
                    : "border-gray-200/70 hover:border-gray-300 hover:bg-white hover:shadow-lg"
                }`}
              >
                {isPro && (
                  <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-white shadow-md">
                    最受欢迎
                  </div>
                )}

                <div className="mb-6 pt-1">
                  <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                  <p className="mt-1 min-h-[2.5rem] text-[13px] leading-snug text-gray-500">{plan.subtitle}</p>

                  <div className="mt-5 flex flex-wrap items-baseline gap-1.5">
                    {isEnterprise ? (
                      <span className="text-[2.25rem] font-extrabold leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 md:text-[2.5rem]">
                        定制报价
                      </span>
                    ) : plan.tier === "free" ? (
                      <>
                        <motion.span
                          key={`free-${billing}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28 }}
                          className="text-[2.5rem] font-extrabold leading-none tracking-tight text-gray-900 md:text-[2.75rem]"
                        >
                          $0
                        </motion.span>
                        <span className="text-sm font-medium text-gray-400">永久免费</span>
                      </>
                    ) : (
                      <>
                        <motion.span
                          key={`${plan.id}-${billing}`}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28 }}
                          className="text-[2.5rem] font-extrabold leading-none tracking-tight text-gray-900 md:text-[2.75rem]"
                        >
                          ${raw}
                        </motion.span>
                        <span className="text-sm font-medium text-gray-400">/{periodLabel[billing]}</span>
                      </>
                    )}
                  </div>
                </div>

                <ul className="mb-8 flex flex-1 flex-col gap-3.5">
                  {plan.features.map((f, i) => {
                    const showCreditsHint = /credit/i.test(f.text);
                    return (
                      <li
                        key={i}
                        className={`flex gap-2.5 text-left text-[13px] leading-snug md:text-[14px] ${
                          f.included ? "text-gray-700" : "text-gray-400 opacity-70"
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {f.included ? (
                            <Check className="h-[17px] w-[17px] text-indigo-500" strokeWidth={2.5} />
                          ) : (
                            <X className="h-[17px] w-[17px] text-gray-300" strokeWidth={2.2} />
                          )}
                        </span>
                        <span className={`min-w-0 flex-1 font-medium ${!f.included ? "line-through decoration-gray-300" : ""}`}>
                          {f.text}
                        </span>
                        {showCreditsHint && (
                          <Tooltip delayDuration={200}>
                            <TooltipTrigger asChild>
                              <button
                                type="button"
                                className="mt-0.5 shrink-0 rounded-full p-0.5 text-gray-400 transition hover:bg-gray-100 hover:text-indigo-600"
                                aria-label="积分说明"
                              >
                                <HelpCircle className="h-4 w-4" strokeWidth={2} />
                              </button>
                            </TooltipTrigger>
                            <TooltipContent
                              side="top"
                              sideOffset={6}
                              className="max-w-[280px] border-0 bg-gray-900 px-3 py-2.5 text-left text-[11px] leading-relaxed text-white shadow-lg"
                            >
                              {CREDITS_TOOLTIP_LINES.map((line) => (
                                <p key={line} className="mb-1.5 last:mb-0">
                                  {line}
                                </p>
                              ))}
                            </TooltipContent>
                          </Tooltip>
                        )}
                        {f.badge && (
                          <span className="shrink-0 self-start rounded-md bg-indigo-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-indigo-700">
                            {f.badge}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto w-full">
                  <button
                    type="button"
                    className={`w-full rounded-xl py-3.5 text-sm font-bold transition-all duration-300 ${ctaClass}`}
                  >
                    {plan.cta}
                  </button>
                  {plan.tier !== "enterprise" && (
                    <a
                      href="#credit-topup"
                      className="mt-3 block text-center text-[11px] text-gray-400 underline-offset-2 transition hover:text-indigo-600 hover:underline"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("credit-topup")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      积分不够？查看补充包 →
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
const LogoColorClass = "text-[#c3c8fa] fill-[#c3c8fa] border-[#c3c8fa]";

const paymentMethodsRow1 = [
  { name: 'stripe', logo: <span className={`font-bold text-3xl tracking-tighter ${LogoColorClass}`}>stripe</span> },
  { name: 'Apple Pay', logo: <span className={`font-bold text-xl flex items-center gap-2 ${LogoColorClass}`}><svg className="w-6 h-6 mb-1" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg> Pay</span> },
  { name: 'PayPal', logo: <span className={`font-extrabold italic text-2xl tracking-tight flex items-center gap-1 ${LogoColorClass}`}><span className="text-3xl">P</span> PayPal</span> },
  { name: 'AMEX', logo: <span className={`bg-[#c3c8fa] text-white px-3 py-1.5 rounded text-xl font-bold`}>AMEX</span> },
  { name: 'UnionPay', logo: <div className={`flex flex-col items-center leading-none ${LogoColorClass}`}><span className="text-[11px] font-bold tracking-wider mb-0.5">UnionPay</span><span className="font-bold text-[17px]">银联</span></div> },
  { name: 'G Pay', logo: <span className={`font-bold text-xl flex items-center gap-1.5 ${LogoColorClass}`}><span className="text-2xl font-black">G</span> Pay</span> },
];

const paymentMethodsRow2 = [
  { name: 'Sofort', logo: <span className={`font-bold text-2xl ${LogoColorClass}`}>Sofort</span> },
  { name: 'KakaoPay', logo: <span className={`bg-[#c3c8fa] text-white px-4 py-1.5 rounded-md font-bold text-lg tracking-wide`}>KakaoPay</span> },
  { name: 'Skrill', logo: <span className={`font-bold text-2xl ${LogoColorClass}`}>Skrill</span> },
  { name: 'SEPA', logo: <span className={`border-[2px] px-3 py-1 rounded-md font-bold tracking-widest ${LogoColorClass}`}>SEPA</span> },
  { name: 'Klarna.', logo: <span className={`font-bold text-2xl tracking-tighter ${LogoColorClass}`}>Klarna.</span> },
  { name: 'DISCOVER', logo: <span className={`font-bold text-xl tracking-wider ${LogoColorClass}`}>DISCOVER</span> },
];

const row1 = [...paymentMethodsRow1, ...paymentMethodsRow1, ...paymentMethodsRow1, ...paymentMethodsRow1];
const row2 = [...paymentMethodsRow2, ...paymentMethodsRow2, ...paymentMethodsRow2, ...paymentMethodsRow2];

export function PaymentsSection() {
  return (
    <>
      <section className="relative py-24 overflow-hidden bg-[#f8fafe] border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              支持全球 50+ 种本地支付方式
            </h2>
          </motion.div>
        </div>

        <div className="relative z-10 flex flex-col gap-6 max-w-[100vw] overflow-hidden py-4 -mx-4 md:mx-0">
          
          <div className="absolute top-0 bottom-0 left-0 w-24 md:w-48 z-20 bg-gradient-to-r from-[#f8fafe] to-transparent pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 md:w-48 z-20 bg-gradient-to-l from-[#f8fafe] to-transparent pointer-events-none" />

          <div className="flex w-max animate-[marquee-left_40s_linear_infinite]">
            {row1.map((method, idx) => (
              <div 
                key={idx} 
                className="flex-shrink-0 mx-3 flex items-center justify-center w-[180px] h-[72px] bg-white rounded-2xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] transition-transform hover:-translate-y-1"
              >
                {method.logo}
              </div>
            ))}
          </div>

          <div className="flex w-max animate-[marquee-right_40s_linear_infinite] ml-[-180px]">
            {row2.map((method, idx) => (
              <div 
                key={idx} 
                className="flex-shrink-0 mx-3 flex items-center justify-center w-[180px] h-[72px] bg-white rounded-2xl shadow-[0_2px_12px_-4px_rgba(0,0,0,0.03)] transition-transform hover:-translate-y-1"
              >
                {method.logo}
              </div>
            ))}
          </div>
          
        </div>
      </section>

      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); } 
        }
        @keyframes marquee-right {
          0% { transform: translateX(-25%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="bg-white py-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 drop-shadow-sm" viewBox="0 0 24 24" fill="url(#footer-logo-gradient)" stroke="url(#footer-logo-gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id="footer-logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#7e22ce" />
                </linearGradient>
              </defs>
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <span className="font-bold text-gray-900 tracking-tight">Levins</span>
          </div>
          <p className="text-sm text-gray-500 font-medium">
            Copyright © 2026 Levins. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <VideoSection />
      <CoreValues />
      <Execution />
      <CaseStudies />
      <GlobalPresence />
      <Pricing />
      <CreditTopupSection />
      <PaymentsSection />
      <MarketingFaq />
      <SiteFooter />
    </div>
  );
}