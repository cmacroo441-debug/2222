import { describe, expect, it } from "vitest";

import { quizQuestions, quizScore } from "@/lib/whale-content";

describe("quizScore", () => {
  it("counts only correct picks", () => {
    expect(quizScore(quizQuestions, [1, 2, 0])).toBe(3);
    expect(quizScore(quizQuestions, [1, 0, 0])).toBe(2);
    expect(quizScore(quizQuestions, [0, undefined, 1])).toBe(0);
  });
});
