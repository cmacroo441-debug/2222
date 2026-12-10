import { useState } from "react";

import { quizQuestions, quizScore } from "@/lib/whale-content";
import { cn } from "@/lib/utils";

export function WhaleQuiz() {
  const [picks, setPicks] = useState<(number | undefined)[]>([]);
  const done = quizQuestions.every((_, i) => picks[i] !== undefined);
  const score = quizScore(quizQuestions, picks);

  return (
    <div className="space-y-8">
      {quizQuestions.map((q, qi) => {
        const picked = picks[qi];
        return (
          <fieldset key={q.question} className="border-b border-border pb-6">
            <legend className="mb-3 text-base font-medium text-foreground">{q.question}</legend>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt, oi) => {
                const isPicked = picked === oi;
                const reveal = picked !== undefined;
                const correct = oi === q.answer;
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={reveal}
                    aria-pressed={isPicked}
                    onClick={() =>
                      setPicks((prev) => {
                        const next = [...prev];
                        next[qi] = oi;
                        return next;
                      })
                    }
                    className={cn(
                      "rounded-md border border-border bg-card px-4 py-2 text-sm text-foreground backdrop-blur-md transition-colors",
                      !reveal && "hover:border-primary hover:text-primary",
                      reveal && correct && "border-success text-success",
                      reveal && isPicked && !correct && "border-destructive text-destructive",
                      reveal && !isPicked && !correct && "opacity-50",
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-4" aria-live="polite">
        <p className="text-sm text-muted-foreground">
          {done
            ? `نتيجتك: ${score} من ${quizQuestions.length}`
            : "اختر إجابة لكل سؤال لتعرف نتيجتك."}
        </p>
        {picks.some((p) => p !== undefined) && (
          <button
            type="button"
            onClick={() => setPicks([])}
            className="text-sm text-primary underline-offset-4 hover:underline"
          >
            أعد المحاولة
          </button>
        )}
      </div>
    </div>
  );
}
