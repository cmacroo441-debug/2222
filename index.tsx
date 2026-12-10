import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { KelpBed, OceanScene } from "@/components/ocean/OceanScene";
import { WhaleQuiz } from "@/components/ocean/WhaleQuiz";
import { lifeStages, whaleFacts } from "@/lib/whale-content";
import { cn } from "@/lib/utils";

const title = "أعماق المحيط — حياة الحوت";
const description =
  "رحلة تفاعلية في أعماق المحيط: حقائق عن الحيتان، مراحل حياتها، واختبار قصير، مع حوت يغوص معك كلما نزلت.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-shown={shown} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

function FactCard({ title, text, more }: { title: string; text: string; more: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((v) => !v)}
      className="group flex h-full flex-col rounded-md border border-border bg-card p-5 text-start backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="text-base font-bold text-foreground">{title}</span>
        <Bookmark
          className={cn(
            "size-4 shrink-0 text-foreground transition-colors",
            open && "fill-primary text-primary",
          )}
        />
      </span>
      <span className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</span>
      <span
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-500",
          open ? "mt-3 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <span className="overflow-hidden text-sm leading-relaxed text-primary">{more}</span>
      </span>
      <span className="mt-auto pt-4 text-xs text-muted-foreground group-hover:text-foreground">
        {open ? "إخفاء" : "اضغط لمعلومة إضافية"}
      </span>
    </button>
  );
}

function Index() {
  const [stage, setStage] = useState(0);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <OceanScene />

      <div className="relative z-10">
        <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
          <a href="#top" className="text-sm font-bold tracking-wide text-foreground">
            أعماق المحيط
          </a>
          <nav className="flex items-center gap-5 text-sm text-muted-foreground sm:gap-8">
            <a href="#facts" className="transition-colors hover:text-foreground">
              حقائق
            </a>
            <a href="#journey" className="transition-colors hover:text-foreground">
              رحلة الحياة
            </a>
            <a href="#quiz" className="transition-colors hover:text-foreground">
              اختبار
            </a>
          </nav>
        </header>

        <main id="top">
          {/* Hero */}
          <section className="mx-auto flex min-h-[88vh] max-w-6xl flex-col px-6 pt-10 pb-16 sm:pt-20">
            <div className="max-w-xl">
              <h1 className="text-4xl leading-tight font-bold text-foreground sm:text-5xl md:text-6xl">
                مرحباً بك في أعماق المحيط،
                <span className="mt-2 block text-2xl font-normal sm:text-3xl md:text-4xl">
                  اكتشف حياة الحوت
                </span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-loose text-muted-foreground">
                انزل معنا من سطح البحر المضيء إلى قاعه المظلم، وتعرّف على أضخم الكائنات التي
                عاشت على الأرض: كيف تولد، وماذا تأكل، وإلى أين تسافر.
              </p>
              <a
                href="#facts"
                className="mt-8 inline-flex items-center gap-2 text-sm text-foreground underline-offset-8 transition-colors hover:text-primary hover:underline"
              >
                ابدأ الغوص
                <ArrowLeft className="size-4" />
              </a>
            </div>

            <div className="mt-auto grid gap-6 pt-16 text-sm leading-relaxed text-muted-foreground sm:me-auto sm:max-w-md">
              <p>
                يعيش في محيطات العالم نحو 90 نوعاً من الحيتان والدلافين وخنازير البحر، من القطب
                إلى خط الاستواء.
              </p>
              <p>كلما نزلت في الصفحة غاص الحوت معك. اضغط على الماء لتطلق الفقاعات.</p>
            </div>
          </section>

          {/* Facts */}
          <section id="facts" className="mx-auto max-w-6xl scroll-mt-10 px-6 py-20">
            <Reveal>
              <h2 className="text-3xl font-bold text-foreground">لماذا الحيتان مذهلة؟</h2>
              <p className="mt-2 text-sm text-muted-foreground">رفيقك في بحر من العجائب</p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whaleFacts.map((f, i) => (
                <Reveal key={f.title} className={cn(i % 3 === 1 && "delay-100", i % 3 === 2 && "delay-200")}>
                  <FactCard {...f} />
                </Reveal>
              ))}
            </div>
          </section>

          {/* Journey */}
          <section id="journey" className="mx-auto max-w-6xl scroll-mt-10 px-6 py-20">
            <Reveal className="text-center">
              <h2 className="text-3xl font-bold text-foreground">رحلة حياة الحوت</h2>
              <p className="mt-2 text-sm text-muted-foreground">من أول نفس إلى أعماق المحيط</p>
            </Reveal>
            <div className="mt-12 space-y-3">
              {lifeStages.map((s, i) => {
                const open = stage === i;
                return (
                  <Reveal key={s.title}>
                    <div
                      className={cn(
                        "rounded-md border border-border bg-card backdrop-blur-md transition-colors",
                        open && "border-primary/60",
                      )}
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setStage(open ? -1 : i)}
                        className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-5 py-5 text-start"
                      >
                        <span className="text-sm text-muted-foreground tabular-nums">0{i + 1}</span>
                        <span className="text-lg font-bold text-foreground">{s.title}</span>
                        <ChevronDown
                          className={cn(
                            "size-4 shrink-0 text-muted-foreground transition-transform duration-300",
                            open && "rotate-180 text-primary",
                          )}
                        />
                      </button>
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows] duration-500",
                          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                      >
                        <p className="overflow-hidden px-5 text-sm leading-loose text-muted-foreground md:max-w-2xl md:ps-14">
                          <span className="block pb-5">{s.text}</span>
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>

          {/* Quiz */}
          <section id="quiz" className="mx-auto max-w-6xl scroll-mt-10 px-6 py-20">
            <div className="grid gap-10 md:grid-cols-2">
              <Reveal>
                <h2 className="text-3xl font-bold text-foreground">اختبر معلوماتك</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  ثلاثة أسئلة سريعة عمّا قرأته في طريقك إلى القاع
                </p>
              </Reveal>
              <Reveal>
                <WhaleQuiz />
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="pt-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6 sm:ps-32">
            <p className="text-xl font-bold tracking-wide text-foreground">أعماق المحيط</p>
            <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
              موقع تعريفي عن حياة الحيتان. لقد وصلت إلى قاع المحيط.
            </p>
          </div>
          <KelpBed />
        </footer>
      </div>
    </div>
  );
}
