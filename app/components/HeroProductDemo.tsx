import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

const FULL_URL = "https://yourstore.com";
const PREFIX = "https://";
const CHAR_MS = 55;
const AFTER_TYPE_MS = 400;
const ANALYZE_MS = 2000;
const AFTER_ANALYZE_MS = 200;
const PLAN_STAGGER_MS = 300;
const AFTER_PLANS_MS = 700;
const PUBLISH_DELAY_MS = 400;
const AFTER_PUBLISH_MS = 1800;
const DASH_STAGGER_MS = 200;
const DASH_ENTER_MS = 380;
const AFTER_DASH_MS = 600;
const ADVICE_LINE_MS = 220;
const LOOP_HOLD_MS = 5000;

type Phase = 1 | 2 | 3 | 4 | 5 | 6;

const plans = [
  {
    title: "方案一 · 痛点钩子型",
    badge: "AI 推荐",
    badgeClass: "bg-violet-600 text-white",
    body: "还在为投广告发愁？让 AI 帮你搞定，5 分钟上线。",
    stat: "预估 CTR 2.8% · 触达 900-1,200/天",
  },
  {
    title: "方案二 · 社会证明型",
    badge: "转化最高",
    badgeClass: "bg-emerald-600 text-white",
    body: "10,000+ 小业主用 Levins 投出第一条广告，48h 见到客户。",
    stat: "预估 CTR 3.2% · 触达 900-1,200/天",
  },
  {
    title: "方案三 · 好奇心型",
    badge: "AI 生成",
    badgeClass: "bg-violet-600 text-white",
    body: "如果你的广告能自己优化自己，你会用吗？",
    stat: "预估 CTR 2.4% · 触达 900-1,200/天",
  },
] as const;

const adviceLines = [
  "素材 CTR 表现良好，问题在落地页承接——检查 CTA 是否清晰",
  "82 人进入落地页，0 人转化，建议优先修复落地页再加预算",
  "受众定向准确，可在 48 小时后扩大预算至 $25/天",
] as const;

function scheduleTimers(run: (push: (fn: () => void, ms: number) => void) => void) {
  const ids: ReturnType<typeof setTimeout>[] = [];
  const push = (fn: () => void, ms: number) => {
    ids.push(setTimeout(fn, ms));
  };
  run(push);
  return () => ids.forEach(clearTimeout);
}

export function HeroProductDemo() {
  const [cycleKey, setCycleKey] = useState(0);
  const [phase, setPhase] = useState<Phase>(1);
  const [urlText, setUrlText] = useState(PREFIX);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [planVisible, setPlanVisible] = useState(0);
  const [selectMode, setSelectMode] = useState(false);
  const [showPublish, setShowPublish] = useState(false);
  const [dashboardMode, setDashboardMode] = useState(false);
  const [dashVisible, setDashVisible] = useState([false, false, false, false]);
  const [advicePhase, setAdvicePhase] = useState(false);
  const [adviceLinesVisible, setAdviceLinesVisible] = useState(0);
  const [progressTransition, setProgressTransition] = useState(true);

  useEffect(() => {
    const rest = FULL_URL.slice(PREFIX.length).length;
    const typingEnd = rest * CHAR_MS;

    return scheduleTimers((push) => {
      setPhase(1);
      setUrlText(PREFIX);
      setAnalysisProgress(0);
      setPlanVisible(0);
      setSelectMode(false);
      setShowPublish(false);
      setDashboardMode(false);
      setDashVisible([false, false, false, false]);
      setAdvicePhase(false);
      setAdviceLinesVisible(0);
      setProgressTransition(false);

      push(() => setProgressTransition(true), 40);

      for (let i = 1; i <= rest; i++) {
        push(() => {
          setUrlText(FULL_URL.slice(0, PREFIX.length + i));
        }, i * CHAR_MS);
      }

      const s2 = typingEnd + AFTER_TYPE_MS;
      push(() => {
        setPhase(2);
        setAnalysisProgress(0);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setAnalysisProgress(100));
        });
      }, s2);

      const s3 = s2 + ANALYZE_MS + AFTER_ANALYZE_MS;
      push(() => {
        setPhase(3);
        setAnalysisProgress(0);
      }, s3);

      push(() => setPlanVisible(1), s3);
      push(() => setPlanVisible(2), s3 + PLAN_STAGGER_MS);
      push(() => setPlanVisible(3), s3 + PLAN_STAGGER_MS * 2);

      const s4 = s3 + PLAN_STAGGER_MS * 2 + AFTER_PLANS_MS;
      push(() => {
        setPhase(4);
        setSelectMode(true);
      }, s4);

      push(() => setShowPublish(true), s4 + PUBLISH_DELAY_MS);

      const s5 = s4 + PUBLISH_DELAY_MS + AFTER_PUBLISH_MS;
      push(() => {
        setPhase(5);
        setDashboardMode(true);
        setPlanVisible(0);
        setSelectMode(false);
        setShowPublish(false);
      }, s5);

      const dashBase = s5 + 40;
      for (let k = 0; k < 4; k++) {
        push(() => {
          setDashVisible((prev) => {
            const next = [...prev] as boolean[];
            next[k] = true;
            return next;
          });
        }, dashBase + k * DASH_STAGGER_MS);
      }

      const s6 =
        dashBase +
        DASH_STAGGER_MS * 3 +
        DASH_ENTER_MS +
        AFTER_DASH_MS;
      push(() => {
        setPhase(6);
        setAdvicePhase(true);
      }, s6);

      for (let line = 1; line <= 3; line++) {
        push(() => setAdviceLinesVisible(line), s6 + line * ADVICE_LINE_MS);
      }

      const loopAt = s6 + 3 * ADVICE_LINE_MS + LOOP_HOLD_MS;
      push(() => setCycleKey((k) => k + 1), loopAt);
    });
  }, [cycleKey]);

  const phasePill = (() => {
    switch (phase) {
      case 1:
        return { text: "输入网址", cls: "bg-sky-100 text-sky-800" };
      case 2:
        return { text: "AI 分析中", cls: "bg-amber-100 text-amber-900" };
      case 3:
        return { text: "生成方案", cls: "bg-violet-100 text-violet-900" };
      case 4:
        return { text: "选择方案", cls: "bg-emerald-100 text-emerald-900" };
      case 5:
        return { text: "广告看板", cls: "bg-emerald-900/15 text-emerald-950" };
      case 6:
        return { text: "AI 建议", cls: "bg-orange-100 text-orange-900" };
      default:
        return { text: "", cls: "" };
    }
  })();

  const stepCopy = (() => {
    switch (phase) {
      case 1:
        return "粘贴你的网站地址";
      case 2:
        return "正在读取你的业务信息...";
      case 3:
        return "AI 生成了 3 套广告方案";
      case 4:
        return "选中方案二，点击发布";
      case 5:
        return "广告已上线，实时数据追踪中";
      case 6:
        return "系统发现优化机会";
      default:
        return "";
    }
  })();

  return (
    <div className="relative mt-16 flex h-[min(560px,72vh)] w-full items-center justify-center lg:mt-0 lg:h-[min(720px,78vh)] pointer-events-none px-1 sm:px-0">
      <motion.div
        className="relative w-full max-w-[560px] origin-top scale-[0.88] text-[13px] leading-snug sm:scale-95 sm:text-[14px] lg:max-w-[620px] lg:scale-100 lg:text-[15px]"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
        style={{
          boxShadow:
            "0 20px 50px rgba(107,33,168,0.12), 0 4px 16px rgba(0,0,0,0.07)",
        }}
      >
        <div className="flex max-h-[min(520px,68vh)] flex-col overflow-hidden rounded-[14px] bg-white lg:max-h-[min(680px,74vh)]">
          {/* 浏览器栏 */}
          <div
            className="flex shrink-0 items-center gap-2 border-b border-[#ede8fa] px-3 py-2.5 sm:gap-3 sm:px-4"
            style={{ background: "#f8f7fc" }}
          >
            <div className="flex shrink-0 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57] sm:h-[9px] sm:w-[9px]" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e] sm:h-[9px] sm:w-[9px]" />
              <span className="h-2 w-2 rounded-full bg-[#28c840] sm:h-[9px] sm:w-[9px]" />
            </div>
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 sm:gap-2">
              <div className="min-w-0 flex-1 truncate rounded-lg bg-white px-2 py-1.5 font-mono text-[11px] text-violet-700 shadow-sm sm:text-[12px] lg:text-[13px]">
                {urlText}
              </div>
              {phase >= 5 ? (
                <span className="shrink-0 rounded-md bg-violet-50 px-2 py-0.5 text-[10px] font-semibold text-violet-800 sm:text-[11px]">
                  数据看板
                </span>
              ) : null}
            </div>
            <div className="max-w-[5.5rem] shrink-0 truncate text-right text-[10px] font-medium text-gray-500 sm:max-w-[9rem] sm:text-[11px]">
              {phasePill.text}
            </div>
          </div>

          {/* 内容区 */}
          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${phasePill.cls}`}
              >
                {phasePill.text}
              </span>
              <span className="text-[12px] text-gray-600 sm:text-[13px]">{stepCopy}</span>
            </div>

            <div className="mb-4 h-[3px] overflow-hidden rounded-full bg-violet-100">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 ${
                  progressTransition ? "transition-[width] duration-[2000ms] ease-in-out" : ""
                }`}
                style={{
                  width: phase === 2 ? `${analysisProgress}%` : "0%",
                }}
              />
            </div>

            {!dashboardMode ? (
              <>
                {phase >= 3 && phase <= 4 ? (
                  <div className="flex flex-col gap-2.5">
                    {plans.map((p, i) => {
                      const show = i < planVisible;
                      const isSel = selectMode && i === 1;
                      return (
                        <div
                          key={p.title}
                          className={`rounded-xl border p-3 transition-[opacity,transform] duration-300 ease-out sm:p-3.5 ${
                            show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[6px] opacity-0"
                          } ${isSel ? "border-[#6B21A8] bg-[#faf8ff]" : "border-gray-100 bg-white"}`}
                        >
                          <div className="mb-1.5 flex items-start justify-between gap-2">
                            <h4 className="text-[13px] font-bold text-gray-900 sm:text-sm">{p.title}</h4>
                            <span
                              className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold sm:text-[11px] ${
                                isSel
                                  ? "bg-violet-700 text-white"
                                  : p.badgeClass
                              }`}
                            >
                              {isSel ? "已选中" : p.badge}
                            </span>
                          </div>
                          <p className="mb-2 text-[12px] leading-relaxed text-gray-600 sm:text-[13px]">{p.body}</p>
                          <p className="text-[11px] font-medium text-gray-400 sm:text-xs">{p.stat}</p>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {showPublish ? (
                  <button
                    type="button"
                    className="mt-3 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2.5 text-[13px] font-semibold text-white shadow-md sm:py-3 sm:text-sm"
                    tabIndex={-1}
                  >
                    🚀 发布选中的广告
                  </button>
                ) : null}
              </>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                  <div
                    className={`rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm transition-[opacity,transform] duration-300 ease-out sm:p-3 ${
                      dashVisible[0]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-[6px] opacity-0"
                    }`}
                  >
                    <p className="mb-2 text-[11px] font-bold text-gray-500 sm:text-xs">广告健康度</p>
                    <div className="flex items-center gap-2">
                      <div className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                        <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                          <circle
                            cx="18"
                            cy="18"
                            r="15.5"
                            fill="none"
                            stroke="#ede9fe"
                            strokeWidth="4"
                          />
                          <circle
                            cx="18"
                            cy="18"
                            r="15.5"
                            fill="none"
                            stroke="#7c3aed"
                            strokeWidth="4"
                            strokeDasharray="75.97 97.39"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-base font-black text-gray-900 sm:text-lg">
                          78
                        </span>
                      </div>
                      <p className="text-[10px] leading-snug text-gray-500 sm:text-[11px]">
                        素材有效 / ⚠ 落地页待优化
                      </p>
                    </div>
                  </div>

                  <div
                    className={`rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm transition-[opacity,transform] duration-300 ease-out sm:p-3 ${
                      dashVisible[1]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-[6px] opacity-0"
                    }`}
                  >
                    <p className="mb-1 text-[11px] font-bold text-gray-500 sm:text-xs">总花费</p>
                    <p className="font-mono text-xl font-black text-gray-900 sm:text-2xl">$7.20</p>
                    <p className="text-[10px] text-gray-500 sm:text-[11px]">预算 $15/天</p>
                  </div>

                  <div
                    className={`rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm transition-[opacity,transform] duration-300 ease-out sm:p-3 ${
                      dashVisible[2]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-[6px] opacity-0"
                    }`}
                  >
                    <p className="mb-1 text-[11px] font-bold text-gray-500 sm:text-xs">点击率 CTR</p>
                    <p className="text-xl font-black text-emerald-600 sm:text-2xl">2.52%</p>
                    <p className="text-[10px] text-emerald-700 sm:text-[11px]">↑ 高于均值</p>
                  </div>

                  <div
                    className={`rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm transition-[opacity,transform] duration-300 ease-out sm:p-3 ${
                      dashVisible[3]
                        ? "translate-y-0 opacity-100"
                        : "translate-y-[6px] opacity-0"
                    }`}
                  >
                    <p className="mb-1 text-[11px] font-bold text-gray-500 sm:text-xs">每次点击费用</p>
                    <p className="font-mono text-xl font-black text-emerald-600 sm:text-2xl">$0.077</p>
                    <p className="text-[10px] text-emerald-700 sm:text-[11px]">↓ 非常便宜</p>
                  </div>
                </div>

                {advicePhase ? (
                  <div
                    className="mt-1 rounded-xl border border-[#e0d9f7] p-3 sm:p-3.5"
                    style={{ background: "#faf8ff" }}
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="h-4 w-4 shrink-0 rounded bg-violet-600" aria-hidden />
                      <span className="text-[13px] font-bold text-gray-900 sm:text-sm">AI 优化建议</span>
                      <span className="rounded-md bg-violet-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-violet-800">
                        HIGH CONFIDENCE
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {adviceLines.map((line, idx) => (
                        <li
                          key={idx}
                          className={`flex gap-2 text-[12px] leading-relaxed text-gray-700 transition-opacity duration-300 sm:text-[13px] ${
                            idx < adviceLinesVisible ? "opacity-100" : "opacity-0"
                          }`}
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
