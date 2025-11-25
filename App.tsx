import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, Layout, ScanFace, Gauge, Layers, 
  Server, Lock, Code, Check, ShoppingBag, Signal, 
  Wifi, Battery, X, AlertCircle, ShoppingCart, ArrowRight,
  Twitter, Github, Linkedin, Terminal, Activity, ArrowLeft,
  Database, Zap, BrainCircuit, Play, Pause, Send, MessageSquare
} from 'lucide-react';

// --- 1. Content Definition (Bilingual) ---

type Language = 'en' | 'cn';

const content = {
  en: {
    hero: {
      brand: "FinClip Chatkit SDK",
      headline: "ENGINEERING\nINTELLIGENCE",
      subhead: "Stop building chatbots. Start streaming context-aware, native application experiences.",
      ctaPrimary: "Get the SDK",
      ctaSecondary: "Documentation",
      badge: "v1.0 Public Beta",
    },
    nav: {
      brand: "FinClip Chatkit SDK",
      docs: "Documentation",
      getSdk: "Get SDK"
    },
    scream: {
      title: "BEYOND TEXT GENERATION.",
      cards: [
        { 
          title: "Native Streaming", 
          desc: "LLMs usually output text. We hijack the stream to render native React Native components, live charts, and payment buttons in real-time.", 
          icon: Layers 
        },
        { 
          title: "Contextual Resonance", 
          desc: "The AI lives inside the runtime. It perceives exactly what the user sees—screen state, user profile, active cart—enabling interactions that feel deeply integrated, not bolted on.", 
          icon: BrainCircuit 
        },
        { 
          title: "Data Aggregation", 
          desc: "Shatter the silos. We aggregate fragmented backend data into cohesive, interactive interfaces generated on the fly, saving users from hunting through deep menus.", 
          icon: Database 
        }
      ]
    },
    scenarios: {
      title: "UNLOCKING INTELLIGENCE",
      subtitle: "See how Chatkit transforms the user journey from static lists to intelligent, context-aware actions.",
      phases: {
        legacy: "V1 Legacy App",
        genai: "V2 Standard AI",
        chatkit: "V3 Chatkit Native"
      },
      finance: {
        title: "Finance",
        desc: "Transform static data grids into intelligent, actionable advisory conversations.",
        phone: {
          legacy_header: "My Portfolio",
          user_q: "Rebalance my tech stocks.",
          ai_text_resp: "I see you have Apple and Microsoft. Generally, rebalancing involves selling high and buying low.",
          ai_native_header: "Rebalance Executed",
          ai_native_sub1: "Sold AAPL",
          ai_native_sub2: "Bought MSFT"
        },
        phaseDetails: [
          {
            phase: "V1 Legacy",
            critique: "SYSTEM ANALYSIS: HIGH FRICTION",
            desc: "Buried in 4 levels of menus. Manual math required. High user drop-off.",
            bullets: ["Passive Data Grid", "Deep Menu Diving", "Manual Execution"]
          },
          {
            phase: "V2 Standard AI",
            critique: "SYSTEM ANALYSIS: DISCONNECTED",
            desc: "Intent recognized, but execution blocked. Chatbot is just a text overlay.",
            bullets: ["Text-only Summary", "Context Switching", "No Action Capability"]
          },
          {
            phase: "V3 Chatkit Native",
            critique: "SYSTEM ANALYSIS: OPTIMIZED",
            desc: "Direct execution. Latency < 200ms. Native UI rendered in-stream.",
            bullets: ["Context Aware", "Native Component UI", "Instant Execution"]
          }
        ]
      },
      health: {
        title: "Health",
        desc: "Move from passive data dashboards to proactive, life-saving health guardrails.",
        phone: {
          legacy_header: "Health Dashboard",
          user_q: "I feel tired today.",
          ai_text_resp: "Fatigue can be caused by lack of sleep. Try to get 8 hours of sleep and drink more water.",
          ai_native_header: "Recovery Mode",
          ai_native_desc: "HRV is critically low. Schedule cleared for 2 hours.",
          ai_native_btn: "Start Guided Breathing"
        },
        phaseDetails: [
          {
            phase: "V1 Legacy",
            critique: "SYSTEM ANALYSIS: PASSIVE",
            desc: "Raw data without correlation. User must self-diagnose insights.",
            bullets: ["Raw Data Overload", "No Insights", "Reactive Interaction"]
          },
          {
            phase: "V2 Standard AI",
            critique: "SYSTEM ANALYSIS: GENERIC",
            desc: "No sensor access. Returns generic encyclopedia advice.",
            bullets: ["Generic Knowledge", "No Real-time Data", "Text Suggestions"]
          },
          {
            phase: "V3 Chatkit Native",
            critique: "SYSTEM ANALYSIS: PROACTIVE",
            desc: "Real-time sensor fusion. Anomalies trigger instant state protection.",
            bullets: ["Live Sensor Access", "Proactive State Change", "Native Health Tools"]
          }
        ]
      },
      commerce: {
        title: "Commerce",
        desc: "Evolve from endless browsing to instant, one-tap native purchasing within the chat.",
        phone: {
          user_q: "Send me the Pegasus 40. Size 10.",
          ai_text_resp_list: ["Nike Pegasus 40", "Adidas Ultraboost", "Hoka Clifton 9"],
          ai_text_resp_end: "Please visit the product page to purchase.",
          ai_native_name: "Nike Pegasus 40",
          ai_native_price: "$130",
          ai_native_meta: "Size 10 • Black/White • In Stock",
          ai_native_btn: "Apple Pay"
        },
        phaseDetails: [
          {
            phase: "V1 Legacy",
            critique: "SYSTEM ANALYSIS: INEFFICIENT",
            desc: "Manual filtering loop. User must verify inventory page by page.",
            bullets: ["Manual Filtering", "Page Jumping", "High Drop-off Rate"]
          },
          {
            phase: "V2 Standard AI",
            critique: "SYSTEM ANALYSIS: INFO ONLY",
            desc: "Product identified, but purchase path broken. Static links only.",
            bullets: ["List Generation", "No Inventory Check", "Dead-end Links"]
          },
          {
            phase: "V3 Chatkit Native",
            critique: "SYSTEM ANALYSIS: CONVERTED",
            desc: "Inventory locked. Payment ready. Single tap conversion.",
            bullets: ["Inventory Aware", "Personalized Pricing", "Embedded Checkout"]
          }
        ]
      }
    },
    philosophy: {
      headline: "THE NERVOUS SYSTEM OF YOUR APP.",
      subhead: "Connection is difficult. We handle the complex synchronization of state, UI, and Intelligence, so you can focus on building the mind and soul of your product.",
      cards: [
        { title: "Model Agnostic", desc: "Connect OpenAI, Anthropic, or local LLMs without locking in.", icon: Server },
        { title: "UI Agnostic", desc: "Render your own React Native or Web components inside the stream.", icon: Layout },
        { title: "Secure Protocol", desc: "Enterprise-grade encryption for state injection and tool execution.", icon: Lock }
      ]
    },
    dev: {
      title: "Code to Reality.",
      subhead: "No complex configuration. Just pure, idiomatic code.",
      steps: [
        { title: "Initialize Engine", desc: "Establish the secure websocket connection." },
        { title: "Inject State", desc: "Bind your app's live data context." },
        { title: "Register UI", desc: "Map components to AI intents." },
        { title: "Define Tools", desc: "Enable typed function execution." }
      ]
    },
    waitlist: {
      title: "Ready to Break the Mold?",
      subhead: "Join the select group of developers defining the future of AI-Native Apps.",
      labels: {
        name: "Full Name",
        email: "Work Email",
        role: "Role",
        scenario: "Primary Use Case",
        submit: "Claim Your Access Token",
        processing: "Generating Token...",
        success: "Token Reserved."
      },
      roles: ["Frontend Engineer", "Backend Engineer", "Product Manager", "CTO/Founder"],
      scenarios: ["E-Commerce Support", "Fintech Advisor", "Health/Medical", "Enterprise Search", "SaaS Copilot"]
    },
    footer: {
      product: "Product",
      company: "Company",
      legal: "Legal",
      links: {
        features: "Features",
        pricing: "Pricing",
        docs: "Documentation",
        changelog: "Changelog",
        about: "About",
        careers: "Careers",
        privacy: "Privacy",
        terms: "Terms"
      }
    }
  },
  cn: {
    hero: {
      brand: "FinClip Chatkit SDK",
      headline: "重塑原生交互的\n智能基座",
      subhead: "不仅仅是聊天机器人。开始构建具备深度上下文感知、流式生成原生 UI 的下一代应用体验。",
      ctaPrimary: "获取 SDK",
      ctaSecondary: "开发文档",
      badge: "v1.0 公测版",
    },
    nav: {
      brand: "FinClip Chatkit SDK",
      docs: "开发文档",
      getSdk: "获取 SDK"
    },
    scream: {
      title: "超越文本生成",
      cards: [
        { 
          title: "原生流式渲染", 
          desc: "LLM 通常输出文本。我们接管数据流，实时渲染原生的 React Native 组件、交互式图表和支付按钮。", 
          icon: Layers 
        },
        { 
          title: "深度上下文共鸣", 
          desc: "AI 栖息在运行时内部。它能“看见”用户所见——屏幕状态、个人档案、购物车——从而提供深度融合的交互，而非割裂的对话。", 
          icon: BrainCircuit 
        },
        { 
          title: "动态数据聚合", 
          desc: "打破信息孤岛。我们将分散的后端数据实时聚合成内聚的、可交互的界面卡片，让用户告别深层菜单挖掘。", 
          icon: Database 
        }
      ]
    },
    scenarios: {
      title: "解锁智能进化",
      subtitle: "见证 Chatkit 如何将用户旅程从静态列表转变为智能的、上下文感知的原生行动。",
      phases: {
        legacy: "V1 传统应用",
        genai: "V2 标准 AI",
        chatkit: "V3 Chatkit 原生"
      },
      finance: {
        title: "金融科技",
        desc: "从静态表格进化为智能执行。",
        phone: {
          legacy_header: "我的持仓",
          user_q: "调整我的科技股仓位。",
          ai_text_resp: "我看到您持有 Apple 和 Microsoft。通常来说，调仓意味着低买高卖。",
          ai_native_header: "调仓已执行",
          ai_native_sub1: "卖出 AAPL",
          ai_native_sub2: "买入 MSFT"
        },
        phaseDetails: [
          {
            phase: "V1 传统模式",
            critique: "系统分析: 高阻力",
            desc: "深层菜单嵌套。依赖人工计算。体验割裂。",
            bullets: ["被动展示", "深层菜单", "人工执行"]
          },
          {
            phase: "V2 标准 AI",
            critique: "系统分析: 弱连接",
            desc: "理解意图。受限于文本框。无法执行。",
            bullets: ["仅文本摘要", "无操作权限", "上下文缺失"]
          },
          {
            phase: "V3 Chatkit 原生",
            critique: "系统分析: 智能闭环",
            desc: "感知上下文。生成原生UI。即时执行。",
            bullets: ["上下文感知", "原生组件渲染", "即时操作"]
          }
        ]
      },
      health: {
        title: "医疗健康",
        desc: "从被动看板进化为主动守护。",
        phone: {
          legacy_header: "健康数据",
          user_q: "我今天感觉很累。",
          ai_text_resp: "疲劳可能是睡眠不足导致的。建议您保证8小时睡眠并多喝水。",
          ai_native_header: "恢复模式",
          ai_native_desc: "HRV 指数极低。已为您清空未来2小时的日程。",
          ai_native_btn: "开始引导式呼吸"
        },
        phaseDetails: [
          {
            phase: "V1 传统模式",
            critique: "系统分析: 数据孤岛",
            desc: "数据堆叠。无智能洞察。用户被动接收。",
            bullets: ["原始数据", "无关联分析", "被动查询"]
          },
          {
            phase: "V2 标准 AI",
            critique: "系统分析: 纸上谈兵",
            desc: "无传感器权限。仅提供通用百科建议。",
            bullets: ["通用知识", "无实时状态", "仅文本建议"]
          },
          {
            phase: "V3 Chatkit 原生",
            critique: "系统分析: 主动干预",
            desc: "实时体征监控。异常即时响应。主动调整状态。",
            bullets: ["实时传感器", "主动状态变更", "原生工具"]
          }
        ]
      },
      commerce: {
        title: "智慧电商",
        desc: "从浏览列表进化为一键原生支付。",
        phone: {
          user_q: "帮我买双 Pegasus 40。10码。",
          ai_text_resp_list: ["Nike Pegasus 40", "Adidas Ultraboost", "Hoka Clifton 9"],
          ai_text_resp_end: "请前往商品详情页购买。",
          ai_native_name: "Nike Pegasus 40",
          ai_native_price: "¥899",
          ai_native_meta: "10码 • 黑/白 • 现货",
          ai_native_btn: "微信支付"
        },
        phaseDetails: [
          {
            phase: "V1 传统模式",
            critique: "系统分析: 效率低下",
            desc: "手动筛选。页面反复跳转。高流失率。",
            bullets: ["手动过滤", "多级跳转", "繁琐流程"]
          },
          {
            phase: "V2 标准 AI",
            critique: "系统分析: 信息断层",
            desc: "推荐商品。无法核实库存。链接死胡同。",
            bullets: ["生成列表", "无库存感知", "死链风险"]
          },
          {
            phase: "V3 Chatkit 原生",
            critique: "系统分析: 极致转化",
            desc: "精准定位。锁定库存。即时渲染支付组件。",
            bullets: ["实时库存", "个性化定价", "嵌入式结账"]
          }
        ]
      },
    },
    philosophy: {
      headline: "连接是创造力的神经网络。",
      subhead: "连接本身充满挑战。我们处理最复杂的上下文同步、状态注入与原生渲染协议，让您专注于构建产品的灵魂与大脑。",
      cards: [
        { title: "模型中立", desc: "自由接入 OpenAI, DeepSeek 或本地模型，拒绝厂商锁定。", icon: Server },
        { title: "UI 中立", desc: "在对话流中直接渲染你自己的 React/Native 组件。", icon: Layout },
        { title: "安全协议", desc: "企业级加密的状态注入与工具调用协议。", icon: Lock }
      ]
    },
    dev: {
      title: "代码即现实",
      subhead: "极简集成。没有黑盒配置，只有符合直觉的工程化代码。",
      steps: [
        { title: "初始化引擎", desc: "建立安全的 WebSocket 连接通道。" },
        { title: "注入上下文", desc: "将应用实时状态绑定至 LLM。" },
        { title: "注册 UI 组件", desc: "将 React 组件映射为 AI 意图。" },
        { title: "定义工具", desc: "类型安全的函数调用，赋予 AI 执行力。" }
      ]
    },
    waitlist: {
      title: "准备好打破常规了吗？",
      subhead: "加入先行者行列，定义 AI 原生应用的未来。",
      labels: {
        name: "全名",
        email: "工作邮箱",
        role: "角色",
        scenario: "主要应用场景",
        submit: "申请 Access Token",
        processing: "生成 Token 中...",
        success: "Token 已预留"
      },
      roles: ["前端工程师", "后端工程师", "产品经理", "CTO/创始人"],
      scenarios: ["电商客服", "金融科技顾问", "医疗健康", "企业搜索", "SaaS 副驾驶"]
    },
    footer: {
      product: "产品",
      company: "公司",
      legal: "法律",
      links: {
        features: "功能特性",
        pricing: "定价方案",
        docs: "文档",
        changelog: "更新日志",
        about: "关于我们",
        careers: "招聘",
        privacy: "隐私政策",
        terms: "服务条款"
      }
    }
  }
};

// --- 2. Shared UI Components ---

const ButtonPrimary = ({ children, icon: Icon, onClick, className = "" }: { children?: React.ReactNode, icon?: React.ElementType, onClick?: () => void, className?: string }) => (
  <button
    onClick={onClick}
    className={`group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-sky-600 to-blue-700 text-white font-semibold rounded-lg overflow-hidden shadow-[0_0_20px_rgba(14,165,233,0.3)] transition-all hover:scale-[1.02] border border-white/10 ${className}`}
  >
    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none"></div>
    <span className="relative z-10">{children}</span>
    {Icon && <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />}
  </button>
);

const ButtonSecondary = ({ children }: { children?: React.ReactNode }) => (
  <button
    className="px-8 py-4 bg-slate-900/50 text-slate-300 font-medium rounded-lg border border-white/10 hover:border-white/20 hover:text-white transition-all hover:bg-slate-800 backdrop-blur-md shadow-lg"
  >
    {children}
  </button>
);

interface MagneticBlockProps {
  children?: React.ReactNode;
  className?: string;
  delay?: number;
}

const MagneticBlock: React.FC<MagneticBlockProps> = ({ children, className = "", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay }}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/90 to-black backdrop-blur-xl shadow-2xl group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-sky-500/10 blur-[50px] group-hover:bg-sky-500/20 transition-all duration-500 pointer-events-none" />
      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
};

// --- 3. Phone Frame & Scenarios ---

const PhoneFrame = ({ children, phase, onNext, onPrev }: { children?: React.ReactNode, phase: 0 | 1 | 2, onNext: () => void, onPrev: () => void }) => {
  return (
    <div className="relative w-[280px] h-[520px] bg-black rounded-[2.5rem] border-[6px] border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 mx-auto transform transition-all duration-700">
      
      {/* Outer Glow */}
      <div className="absolute -inset-4 bg-sky-500/20 blur-[30px] rounded-[3rem] -z-10 opacity-50"></div>

      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-xl z-30 flex items-center justify-center gap-3">
        <div className="w-10 h-1 rounded-full bg-slate-800/50"></div>
      </div>
      
      {/* Status Bar */}
      <div className="absolute top-2.5 left-7 right-7 flex justify-between items-center z-20 text-[9px] text-white font-bold mix-blend-difference opacity-80">
        <span>9:41</span>
        <div className="flex gap-1 items-center">
          <Signal size={9} />
          <Wifi size={9} />
          <Battery size={9} />
        </div>
      </div>

      {/* Screen Content */}
      <div className="w-full h-full bg-slate-50 relative pt-8 font-sans overflow-hidden rounded-[2rem]">
        {children}
      </div>
      
      {/* Overlay Controls */}
      <div className="absolute top-1/2 -left-16 -translate-y-1/2 z-40 group">
        <button 
           onClick={onPrev}
           className="p-3 rounded-full bg-slate-900/50 backdrop-blur-md border border-white/10 text-white/50 hover:text-white hover:bg-slate-900 hover:scale-110 transition-all shadow-xl"
        >
          <ArrowLeft size={24} />
        </button>
      </div>
      <div className="absolute top-1/2 -right-16 -translate-y-1/2 z-40 group">
        <button 
           onClick={onNext}
           className="p-3 rounded-full bg-slate-900/50 backdrop-blur-md border border-white/10 text-white/50 hover:text-white hover:bg-slate-900 hover:scale-110 transition-all shadow-xl"
        >
           <ChevronRight size={24} />
        </button>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-black/20 rounded-full z-30"></div>
    </div>
  );
};

// Typing Indicator Component
const TypingIndicator = () => (
  <div className="flex space-x-1 p-2 bg-slate-100 rounded-2xl rounded-tl-sm w-12 items-center justify-center">
    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
  </div>
);

const ScenarioEvolution = ({ type, lang }: { type: 'finance' | 'health' | 'commerce', lang: Language }) => {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const t = content[lang].scenarios;
  const currentScenario = t[type];

  // Auto-cycle through phases
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const intervals = [5000, 5000, 7000];
    let timeout: ReturnType<typeof setTimeout>;

    const cycle = (currentPhase: number) => {
      timeout = setTimeout(() => {
        setPhase((prev) => (prev + 1) % 3 as 0 | 1 | 2);
      }, intervals[currentPhase]);
    };

    cycle(phase);
    return () => clearTimeout(timeout);
  }, [phase, isAutoPlaying]);

  const handleManualSwitch = (direction: 'next' | 'prev') => {
    setIsAutoPlaying(false);
    if (direction === 'next') {
      setPhase((prev) => (prev + 1) % 3 as 0 | 1 | 2);
    } else {
      setPhase((prev) => (prev - 1 + 3) % 3 as 0 | 1 | 2);
    }
  };

  const renderPhoneContent = () => {
    // --- FINANCE SCENARIO ---
    if (type === 'finance') {
      const txt = t.finance.phone;
      if (phase === 0) { // Legacy
        return (
          <div className="p-3 space-y-2 mt-2 h-full bg-white">
            <div className="text-lg font-bold text-slate-900 mb-2">{txt.legacy_header}</div>
            <div className="space-y-1.5">
               {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex justify-between items-center p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex gap-2 items-center">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold ${i % 2 === 0 ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {i % 2 === 0 ? 'AAPL' : 'NVDA'}
                  </div>
                  <div className="flex flex-col gap-1">
                     <div className="w-14 h-1.5 bg-slate-200 rounded"></div>
                     <div className="w-8 h-1 bg-slate-100 rounded"></div>
                  </div>
                </div>
                <div className="w-10 h-1.5 bg-slate-200 rounded"></div>
              </div>
            ))}
            </div>
          </div>
        );
      } else if (phase === 1) { // GenAI
        return (
          <div className="p-3 flex flex-col h-full bg-white">
            <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex justify-start">
                  <div className="bg-blue-600 text-white p-2.5 rounded-2xl rounded-tl-sm text-[10px] max-w-[90%] shadow-lg">
                    {txt.ai_text_resp}
                  </div>
               </motion.div>
            </div>
            <div className="absolute bottom-4 left-3 right-3 h-8 bg-slate-100 rounded-full border border-slate-200 flex items-center px-3">
              <span className="text-slate-400 text-[10px]">Type a message...</span>
            </div>
          </div>
        );
      } else { // Chatkit
        return (
          <div className="p-3 flex flex-col h-full bg-white">
             <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               
               {/* Thinking/Processing State Simulated */}
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: 0.2 }}>
                  <div className="flex justify-start w-full">
                     <div className="w-full">
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }} 
                          animate={{ height: 'auto', opacity: 1 }}
                          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.6 }}
                          className="bg-white border border-blue-200 rounded-2xl overflow-hidden shadow-xl"
                        >
                           <div className="bg-blue-50/50 p-2.5 border-b border-blue-100 flex justify-between items-center backdrop-blur-sm">
                             <div className="flex items-center gap-1.5">
                                <Check size={12} className="text-green-600" />
                                <span className="text-[10px] font-bold text-blue-900">{txt.ai_native_header}</span>
                             </div>
                           </div>
                           <div className="p-3 space-y-2">
                             <div className="flex justify-between items-center p-2 bg-red-50/50 rounded-lg border border-red-100">
                               <span className="text-[10px] font-medium text-slate-700">{txt.ai_native_sub1}</span>
                               <span className="text-[10px] font-mono font-bold text-red-600">-12%</span>
                             </div>
                             <div className="flex justify-between items-center p-2 bg-green-50/50 rounded-lg border border-green-100">
                               <span className="text-[10px] font-medium text-slate-700">{txt.ai_native_sub2}</span>
                               <span className="text-[10px] font-mono font-bold text-green-600">+15%</span>
                             </div>
                           </div>
                           <div className="bg-slate-50 p-1.5 text-[9px] text-center text-slate-400 border-t border-slate-100">
                              Confirmed via Secure Protocol
                           </div>
                         </motion.div>
                     </div>
                  </div>
               </motion.div>
             </div>
          </div>
        );
      }
    }

    // --- HEALTH SCENARIO ---
    if (type === 'health') {
      const txt = t.health.phone;
      if (phase === 0) {
        return (
          <div className="p-3 space-y-3 mt-4 bg-white h-full">
             <div className="flex justify-between items-end mb-1">
                 <div className="text-lg font-bold text-slate-900">{txt.legacy_header}</div>
                 <div className="text-[10px] text-slate-400">Today</div>
             </div>
             <div className="w-full h-32 bg-orange-50 rounded-2xl border border-orange-100 flex items-end justify-around p-3 pb-0 relative overflow-hidden">
                <div className="absolute top-2 left-3 text-[10px] font-bold text-orange-400">Heart Rate</div>
                {[40, 60, 30, 80, 50, 70, 45].map((h, i) => (
                  <div key={i} style={{height: `${h}%`}} className="w-3 bg-orange-400/80 rounded-t-sm"></div>
                ))}
             </div>
             <div className="grid grid-cols-2 gap-2">
                <div className="h-20 bg-blue-50 rounded-2xl border border-blue-100 p-2.5">
                   <div className="text-[10px] text-blue-400 mb-1">Steps</div>
                   <div className="text-xl font-bold text-blue-900">4,231</div>
                </div>
                <div className="h-20 bg-purple-50 rounded-2xl border border-purple-100 p-2.5">
                   <div className="text-[10px] text-purple-400 mb-1">Sleep</div>
                   <div className="text-xl font-bold text-purple-900">6h 12m</div>
                </div>
             </div>
          </div>
        )
      } else if (phase === 1) {
        return (
          <div className="p-3 flex flex-col h-full bg-white">
             <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex justify-start">
                  <div className="bg-blue-600 text-white p-2.5 rounded-2xl rounded-tl-sm text-[10px] max-w-[90%] shadow-lg">
                    {txt.ai_text_resp}
                  </div>
               </motion.div>
            </div>
             <div className="absolute bottom-4 left-3 right-3 h-8 bg-slate-100 rounded-full border border-slate-200 flex items-center px-3">
              <span className="text-slate-400 text-[10px]">Type a message...</span>
            </div>
          </div>
        )
      } else {
        return (
          <div className="p-3 flex flex-col h-full bg-white">
             <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }} 
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.4 }}
                 className="flex justify-start w-full"
               >
                  <div className="w-full">
                      <div className="bg-white border border-red-100 rounded-2xl shadow-xl p-0 relative overflow-hidden">
                         <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                         <div className="p-3 pl-5">
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <div className="p-1 bg-red-100 rounded-full">
                                <AlertCircle size={10} className="text-red-500" />
                              </div>
                              <span className="text-xs font-bold text-slate-900">{txt.ai_native_header}</span>
                            </div>
                            <div className="text-[10px] text-slate-500 mb-3 leading-relaxed">
                              {txt.ai_native_desc}
                            </div>
                            <button className="w-full py-2 bg-red-50 text-red-600 text-[10px] font-bold rounded-lg hover:bg-red-100 transition-colors border border-red-100">
                              {txt.ai_native_btn}
                            </button>
                         </div>
                      </div>
                  </div>
               </motion.div>
             </div>
          </div>
        )
      }
    }

    // --- COMMERCE SCENARIO ---
    if (type === 'commerce') {
      const txt = t.commerce.phone;
      if (phase === 0) {
        return (
           <div className="p-3 mt-6 grid grid-cols-2 gap-2 bg-white h-full">
              {[1,2,3,4].map(i => (
                <div key={i} className="aspect-[3/5] bg-white border border-slate-100 rounded-xl p-1.5 flex flex-col gap-1.5 shadow-sm">
                  <div className="w-full h-3/5 bg-slate-100 rounded-lg relative overflow-hidden">
                     <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                        <ShoppingBag size={16} />
                     </div>
                  </div>
                  <div className="w-3/4 h-1.5 bg-slate-200 rounded"></div>
                  <div className="w-1/2 h-1.5 bg-slate-200 rounded"></div>
                  <div className="mt-auto w-full h-5 bg-black rounded text-white flex items-center justify-center text-[8px] font-bold">Buy</div>
                </div>
              ))}
           </div>
        )
      } else if (phase === 1) {
        return (
          <div className="p-3 flex flex-col h-full bg-white">
            <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex justify-start">
                  <div className="bg-blue-600 text-white p-2.5 rounded-2xl rounded-tl-sm text-[10px] max-w-[90%] shadow-lg space-y-1.5">
                    <p>Here are some options:</p>
                    <ul className="list-disc pl-3 space-y-1 opacity-90">
                      {txt.ai_text_resp_list.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                    <div className="pt-2 border-t border-white/20 opacity-80 text-[8px]">
                      {txt.ai_text_resp_end}
                    </div>
                  </div>
               </motion.div>
            </div>
             <div className="absolute bottom-4 left-3 right-3 h-8 bg-slate-100 rounded-full border border-slate-200 flex items-center px-3">
              <span className="text-slate-400 text-[10px]">Type a message...</span>
            </div>
          </div>
        )
      } else {
        return (
          <div className="p-3 flex flex-col h-full bg-white">
            <div className="mt-auto space-y-3 pb-8">
               <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
                   <div className="bg-slate-100 p-2.5 rounded-2xl rounded-tr-sm text-[10px] text-slate-800 max-w-[85%]">
                    {txt.user_q}
                  </div>
               </motion.div>
               <motion.div 
                 initial={{ opacity: 0, y: 20 }} 
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ type: "spring", delay: 0.4 }}
                 className="flex justify-start w-full"
               >
                   <div className="w-full">
                      <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-[1.02]">
                        <div className="h-28 bg-gray-100 relative">
                           {/* Product Image Placeholder */}
                           <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                              <ShoppingBag size={32} />
                           </div>
                           <div className="absolute top-2 right-2 bg-black/80 text-white text-[8px] px-2 py-0.5 rounded-full font-bold backdrop-blur-sm">
                             In Stock
                           </div>
                        </div>
                        <div className="p-3">
                          <div className="flex justify-between items-start mb-1">
                             <span className="text-xs font-bold text-slate-900">{txt.ai_native_name}</span>
                             <span className="text-xs font-bold text-slate-900">{txt.ai_native_price}</span>
                          </div>
                          <div className="text-[9px] text-slate-500 mb-3 flex gap-1.5">
                             <span>{txt.ai_native_meta}</span>
                          </div>
                          <button className="w-full py-2 bg-black text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors">
                             <span className="w-2.5 h-2.5 rounded-full bg-white"></span> {txt.ai_native_btn}
                          </button>
                        </div>
                      </div>
                   </div>
               </motion.div>
            </div>
          </div>
        )
      }
    }
  };

  const phaseData = currentScenario.phaseDetails[phase];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
      {/* LEFT COLUMN: System Analysis Console */}
      <div className={`order-2 ${type === 'health' ? 'lg:order-2 lg:text-right' : 'lg:order-1'}`}>
         {/* Console Header */}
         <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-6 font-mono ${
             type === 'finance' ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400' :
             type === 'health' ? 'bg-orange-500/10 border border-orange-500/20 text-orange-400' :
             'bg-purple-500/10 border border-purple-500/20 text-purple-400'
         }`}>
            {type === 'finance' && <Terminal size={12} />}
            {type === 'health' && <Activity size={12} />}
            {type === 'commerce' && <ShoppingCart size={12} />}
            <span className="uppercase tracking-wider">SYSTEM_LOG: {currentScenario.title}</span>
         </div>
         
         <AnimatePresence mode="wait">
           <motion.div
             key={phase}
             initial={{ opacity: 0, x: type === 'health' ? 20 : -20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: type === 'health' ? 20 : -20 }}
             transition={{ duration: 0.3 }}
             className="relative"
           >
             {/* Decorative line */}
             <div className={`absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-slate-700 to-transparent ${type === 'health' ? '-right-6' : '-left-6'} hidden lg:block`}></div>

             <div className={`flex items-center gap-3 mb-2 flex-wrap justify-start lg:justify-inherit ${type === 'health' ? 'flex-row-reverse' : ''}`}>
                <span className={`text-sm font-mono uppercase tracking-widest font-bold ${
                  phase === 0 ? 'text-slate-500' : phase === 1 ? 'text-blue-400' : 'text-green-400'
                }`}>
                  {phaseData.phase}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  phase === 0 ? 'bg-red-500/20 text-red-400 border border-red-500/30' : phase === 1 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-green-500/20 text-green-400 border border-green-500/30'
                }`}>
                  {phaseData.critique}
                </span>
             </div>

             <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
               {phaseData.desc.split('.')[0]}.
             </h3>
             <div className={`p-4 rounded-lg bg-slate-900/50 border border-white/5 mb-8 ${type === 'health' ? 'ml-auto' : ''} max-w-xl`}>
                 <p className="text-sm font-mono text-slate-400 leading-relaxed">
                   {">"} {phaseData.desc}
                 </p>
             </div>

             <ul className={`space-y-3 ${type === 'health' ? 'flex flex-col items-end' : ''}`}>
                {phaseData.bullets.map((bullet, i) => (
                  <li key={i} className={`flex items-center gap-3 text-slate-300 ${type === 'health' ? 'flex-row-reverse text-right' : ''}`}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border ${
                      phase === 2 ? 'bg-green-500/10 border-green-500/50 text-green-400' : 'bg-slate-800 border-slate-700 text-slate-600'
                    }`}>
                      <Check size={10} />
                    </div>
                    <span>{bullet}</span>
                  </li>
                ))}
             </ul>
           </motion.div>
         </AnimatePresence>

         {/* Interactive Timeline Control */}
         <div className={`mt-10 flex gap-2 ${type === 'health' ? 'justify-end' : ''}`}>
            {[0, 1, 2].map((p) => (
              <div 
                key={p} 
                onClick={() => { setIsAutoPlaying(false); setPhase(p as 0|1|2); }}
                className={`h-2 rounded-sm transition-all duration-500 cursor-pointer border ${
                  phase === p 
                    ? (p === 2 ? 'w-16 bg-green-500 border-green-400 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'w-16 bg-blue-500 border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]') 
                    : 'w-8 bg-slate-800 border-slate-700 hover:bg-slate-700'
                }`}
              />
            ))}
         </div>
      </div>

      {/* RIGHT COLUMN: Phone Visualization */}
      <div className={`order-1 ${type === 'health' ? 'lg:order-1' : 'lg:order-2'}`}>
         <PhoneFrame 
            phase={phase} 
            onNext={() => handleManualSwitch('next')} 
            onPrev={() => handleManualSwitch('prev')}
          >
            <AnimatePresence mode='wait'>
              <motion.div 
                key={phase}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                {renderPhoneContent()}
              </motion.div>
            </AnimatePresence>
         </PhoneFrame>
      </div>
    </div>
  );
};

// --- 4. Developer Section with Auto-Cycle ---

const DeveloperFlow = ({ t }: { t: any }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const steps = t.dev.steps;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
      {/* Left: Interactive Steps */}
      <div className="flex flex-col justify-between h-full space-y-2">
        {steps.map((step: any, idx: number) => (
          <div 
            key={idx} 
            onClick={() => { setActiveStep(idx); setIsPaused(true); }}
            className={`cursor-pointer flex gap-6 p-6 rounded-2xl border transition-all duration-300 group h-full items-center relative overflow-hidden ${
              activeStep === idx 
                ? 'bg-slate-800/80 border-sky-500/50 shadow-lg shadow-sky-900/20' 
                : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/5 opacity-60 hover:opacity-100'
            }`}
          >
            {activeStep === idx && (
               <motion.div 
                 layoutId="activeGlow"
                 className="absolute left-0 top-0 bottom-0 w-1 bg-sky-500" 
               />
            )}
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold transition-colors shadow-lg ${
               activeStep === idx ? 'bg-sky-500 text-white border-sky-400' : 'bg-slate-900 text-slate-500 border-white/10'
            }`}>
              {idx + 1}
            </div>
            <div>
              <h3 className={`text-xl font-bold mb-1 transition-colors ${activeStep === idx ? 'text-white' : 'text-slate-300'}`}>
                {step.title}
              </h3>
              <p className={`text-base transition-colors ${activeStep === idx ? 'text-slate-300' : 'text-slate-600'}`}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Stable Code Block with Highlights */}
      <div className="relative h-full min-h-[320px]">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-500 rounded-2xl opacity-20 blur-lg animate-pulse-slow"></div>
        <div className="relative h-full rounded-2xl bg-[#090b11] border border-white/10 shadow-2xl overflow-hidden font-mono text-sm flex flex-col">
          {/* Mac-style Header */}
          <div className="flex items-center justify-between px-5 py-3 bg-white/5 border-b border-white/5 flex-shrink-0">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
            </div>
            <div className="text-xs text-slate-500 flex items-center gap-2">
               <Code size={12} /> implementation.tsx
            </div>
          </div>
          
          <div className="p-5 text-slate-300 overflow-x-auto flex-grow text-[13px] leading-relaxed relative">
             {/* Code Content */}
             <div className={`transition-opacity duration-500 ${activeStep !== 0 ? 'opacity-30 blur-[1px]' : 'opacity-100'}`}>
               <span className="text-purple-400">import</span> {"{ Chatkit }"} <span className="text-purple-400">from</span> <span className="text-green-400">'@finclip/sdk'</span>;
               <br/><br/>
               <span className="text-slate-500">// Initialize the SDK with security config</span><br/>
               <span className="text-purple-400">const</span> agent = <span className="text-purple-400">new</span> Chatkit({"{ apiKey: process.env.KEY }"});
             </div>

             <div className={`mt-2 transition-opacity duration-500 ${activeStep !== 1 ? 'opacity-30 blur-[1px]' : 'opacity-100'}`}>
                <span className="text-slate-500">// Bind real-time application context</span><br/>
                agent.useContext((state) ={">"} ({"{"}<br/>
                &nbsp;&nbsp;balance: state.user.balance,<br/>
                &nbsp;&nbsp;holdings: state.portfolio,<br/>
                {"}"}));
             </div>

             <div className={`mt-2 transition-opacity duration-500 ${activeStep !== 2 ? 'opacity-30 blur-[1px]' : 'opacity-100'}`}>
                <span className="text-slate-500">// Register native UI components for rendering</span><br/>
                agent.registerUI(<br/>
                &nbsp;&nbsp;<span className="text-green-400">'StockCard'</span>, <br/>
                &nbsp;&nbsp;(props) ={">"} <span className="text-blue-400">&lt;NativeStockCard {"{...props}"} /&gt;</span><br/>
                );
             </div>

             <div className={`mt-2 transition-opacity duration-500 ${activeStep !== 3 ? 'opacity-30 blur-[1px]' : 'opacity-100'}`}>
                <span className="text-slate-500">// Define executable tools/actions</span><br/>
                agent.registerTool(<br/>
                &nbsp;&nbsp;<span className="text-green-400">'buyStock'</span>,<br/>
                &nbsp;&nbsp;<span className="text-purple-400">async</span> (ticker, amount) ={">"} broker.execute(ticker, amount)<br/>
                );
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- 5. New Embedded Waitlist Section ---
const ContactSection = ({ t }: { t: any }) => {
  return (
    <section className="py-32 px-6 relative bg-gradient-to-b from-black to-slate-950 border-t border-white/10">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block p-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
          >
             <Zap className="w-6 h-6 text-sky-400" />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
             {t.waitlist.title}
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
             {t.waitlist.subhead}
          </p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-indigo-500 to-sky-500"></div>
           
           <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.waitlist.labels.name}</label>
                 <input className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.waitlist.labels.email}</label>
                 <input className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none" placeholder="jane@company.com" />
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.waitlist.labels.role}</label>
                 <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none appearance-none">
                    {t.waitlist.roles.map((r: string) => <option key={r}>{r}</option>)}
                 </select>
              </div>
              <div className="space-y-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{t.waitlist.labels.scenario}</label>
                 <select className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all outline-none appearance-none">
                    {t.waitlist.scenarios.map((s: string) => <option key={s}>{s}</option>)}
                 </select>
              </div>
              
              <div className="md:col-span-2 mt-4">
                 <button className="w-full group relative flex items-center justify-center gap-3 py-4 bg-white text-black font-bold text-lg rounded-lg hover:bg-slate-200 transition-all overflow-hidden">
                    <span className="relative z-10">{t.waitlist.labels.submit}</span>
                    <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                    <div className="absolute inset-0 bg-gradient-to-r from-sky-400/20 to-indigo-400/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                 </button>
                 <p className="text-center text-xs text-slate-600 mt-4 flex items-center justify-center gap-2">
                   <Lock size={12} /> Encrypted Submission
                 </p>
              </div>
           </form>
        </div>
      </div>
    </section>
  )
}

// --- 6. Main App Component ---

const App = () => {
  const [lang, setLang] = useState<Language>('en');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);
  
  const toggleLang = () => setLang(l => l === 'en' ? 'cn' : 'en');
  const t = content[lang];
  
  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth' });
    setIsModalOpen(false); // Close modal if open
  }

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      
      {/* Background Texture - Metallic Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#05070a]/50 to-[#05070a]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#05070a]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-sky-400 to-indigo-600 rounded-lg shadow-lg shadow-sky-500/20 ring-1 ring-white/20"></div>
            <span className="font-bold tracking-tight text-white">{t.nav.brand}</span>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={toggleLang} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {lang === 'en' ? 'CN' : 'EN'}
            </button>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors hidden sm:block">
              {t.nav.docs}
            </a>
            <button 
              onClick={scrollToContact}
              className="px-4 py-2 bg-white text-slate-950 text-sm font-bold rounded-md hover:bg-slate-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            >
              {t.nav.getSdk}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section (First Product - Full Screen) */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-sky-600/20 blur-[120px] rounded-full pointer-events-none opacity-40 mix-blend-screen" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-white/10 text-sky-400 text-xs font-medium mb-10 backdrop-blur-md shadow-lg"
          >
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse box-shadow-[0_0_10px_#38bdf8]"></span>
            {t.hero.badge}
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 mb-8 whitespace-pre-line leading-[1.05] drop-shadow-2xl">
            {t.hero.headline}
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
            {t.hero.subhead}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <ButtonPrimary icon={ChevronRight} onClick={scrollToContact}>
              {t.hero.ctaPrimary}
            </ButtonPrimary>
            <ButtonSecondary>
              {t.hero.ctaSecondary}
            </ButtonSecondary>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
           <ArrowRight className="transform rotate-90" />
        </div>
      </section>

      {/* VALUE PROPOSITION (Second Product) */}
      <section className="min-h-[80vh] flex items-center py-24 px-6 relative overflow-hidden bg-slate-950/50 backdrop-blur-sm border-t border-white/5">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="mb-20">
            <h2 className="text-5xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 tracking-tighter uppercase opacity-80">
              {t.scream.title}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.scream.cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <MagneticBlock key={idx} delay={idx * 0.1} className="h-full border border-white/5 bg-gradient-to-b from-slate-900 to-black hover:border-sky-500/40 transition-all duration-500">
                  <div className="p-10 h-full flex flex-col">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 border border-white/5 rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                      <Icon className="text-sky-400" size={32} />
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-6">{card.title}</h3>
                    <p className="text-lg text-slate-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </MagneticBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scenarios Section (Evolution Story - Third Product Tier) */}
      <section className="py-0 relative z-10">
        
        {/* Header */}
        <div className="py-24 px-6 max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t.scenarios.title}</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">{t.scenarios.subtitle}</p>
        </div>

        {/* 1. Finance */}
        <div className="py-24 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-blue-900/5">
           <div className="max-w-7xl mx-auto">
              <ScenarioEvolution type="finance" lang={lang} />
           </div>
        </div>

        {/* 2. Health */}
        <div className="py-24 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-orange-900/5">
           <div className="max-w-7xl mx-auto">
              <ScenarioEvolution type="health" lang={lang} />
           </div>
        </div>

        {/* 3. Commerce */}
        <div className="py-24 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-purple-900/5">
           <div className="max-w-7xl mx-auto">
              <ScenarioEvolution type="commerce" lang={lang} />
           </div>
        </div>

      </section>

      {/* Philosophy Section (Infrastructure) */}
      <section className="py-32 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950/80"></div>
        <div className="max-w-5xl mx-auto text-center mb-20 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">{t.philosophy.headline}</h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">{t.philosophy.subhead}</p>
        </div>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
           {t.philosophy.cards.map((card, idx) => {
             const Icon = card.icon;
             return (
               <div key={idx} className="p-8 rounded-3xl bg-slate-900/50 backdrop-blur-md border border-white/10 flex flex-col items-center text-center hover:bg-slate-800 transition-colors hover:border-white/20 hover:scale-[1.02] duration-300">
                  <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mb-8 shadow-2xl border border-white/5">
                    <Icon size={32} className="text-slate-300" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
                  <p className="text-slate-400 text-base leading-relaxed">{card.desc}</p>
               </div>
             )
           })}
        </div>
      </section>

      {/* Developer Experience Section */}
      <section className="py-32 px-6 bg-black relative border-t border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-950/80 to-black pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="mb-20 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-slate-300 text-xs font-medium mb-6">
              <Code size={12} />
              <span>Developer First</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">{t.dev.title}</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">{t.dev.subhead}</p>
          </div>

          <DeveloperFlow t={t} />

        </div>
      </section>

      {/* NEW: Embedded Contact/Waitlist Section */}
      <div ref={contactRef}>
        <ContactSection t={t} />
      </div>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-[#020305] text-sm relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
               <div className="w-5 h-5 bg-gradient-to-br from-sky-400 to-indigo-600 rounded"></div>
               <span className="font-bold text-white">Chatkit</span>
             </div>
             <p className="text-slate-500 mb-6">
               The infrastructure for the next generation of AI-native applications.
             </p>
             <div className="flex gap-4 text-slate-400">
               <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
               <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
               <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
             </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6">{t.footer.product}</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.features}</li>
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.pricing}</li>
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.docs}</li>
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.changelog}</li>
            </ul>
          </div>
          
           <div>
            <h4 className="font-bold text-white mb-6">{t.footer.company}</h4>
            <ul className="space-y-4 text-slate-500">
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.about}</li>
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.careers}</li>
              <li className="hover:text-sky-400 cursor-pointer">Blog</li>
              <li className="hover:text-sky-400 cursor-pointer">Contact</li>
            </ul>
          </div>
          
           <div>
            <h4 className="font-bold text-white mb-6">{t.footer.legal}</h4>
             <ul className="space-y-4 text-slate-500">
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.privacy}</li>
              <li className="hover:text-sky-400 cursor-pointer">{t.footer.links.terms}</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600">
          <p>© 2024 FinClip Inc. All rights reserved.</p>
          <p>Designed for the future.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;