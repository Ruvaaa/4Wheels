import { describe, expect, it } from "vitest";
import { createSignature, createSubjectSignature, generateSelection, isCompatible } from "./missionGenerator";

describe("mission combination engine", () => {
  it("rejects incompatible hardware combinations", () => {
    expect(isCompatible({
      technical: "Prompt Engineering",
      application: "Developer Tools",
      activity: "Build a Circuit",
      duration: "1 hour",
    })).toBe(false);
  });

  it("creates exact and subject signatures", () => {
    const selection = {
      technical: "CNNs",
      application: "Agriculture",
      activity: "Build a Prototype",
      duration: "1 hour",
    };
    expect(createSignature(selection)).not.toBe(createSubjectSignature(selection));
  });

  it("does not repeat exact combinations", () => {
    const history = new Set<string>();
    const subjects = new Set<string>();
    let previous = "";
    for (let index = 0; index < 20; index += 1) {
      const selection = generateSelection(history, subjects, false);
      const signature = createSignature(selection);
      expect(history.has(signature)).toBe(false);
      history.add(signature);
      subjects.add(createSubjectSignature(selection));
      previous = signature;
    }
    expect(history.size).toBeGreaterThan(1);
    expect(previous).not.toBe("");
  });
});
