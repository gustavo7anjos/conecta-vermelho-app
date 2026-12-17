import { describe, expect, it } from "vitest";
import { sanitizePreferences } from "@/components/conecta/preferences";
import { refusesServiceWorker } from "@/lib/offline";
import { infections } from "@/data/content";

describe("Preferências locais", () => {
  it("aceita armazenamento ausente", () => {
    expect(sanitizePreferences(null).favorites).toEqual([]);
  });

  it("descarta identificadores inválidos", () => {
    expect(sanitizePreferences({ favorites: ["hiv", 42, "x".repeat(129)] }).favorites).toEqual([
      "hiv",
    ]);
  });

  it("limita listas a 200 registros", () => {
    expect(sanitizePreferences({ recent: Array(250).fill("hiv") }).recent).toHaveLength(200);
  });

  it("limita pontuação superior", () => {
    expect(sanitizePreferences({ quizBest: 150 }).quizBest).toBe(100);
  });

  it("limita pontuação inferior", () => {
    expect(sanitizePreferences({ quizBest: -5 }).quizBest).toBe(0);
  });

  it("rejeita números não finitos", () => {
    expect(sanitizePreferences({ quizBest: NaN, fontScale: Infinity })).toMatchObject({
      quizBest: 0,
      fontScale: 1,
    });
  });

  it("limita a escala de fonte", () => {
    expect(sanitizePreferences({ fontScale: 3 }).fontScale).toBe(1.4);
    expect(sanitizePreferences({ fontScale: 0 }).fontScale).toBe(0.9);
  });

  it("aceita apenas booleanos verdadeiros", () => {
    expect(sanitizePreferences({ dark: "true", contrast: true })).toMatchObject({
      dark: false,
      contrast: true,
    });
  });
});

describe("Registro do service worker", () => {
  it("permite domínio próprio em produção", () => {
    expect(refusesServiceWorker("example.org", true, false, false)).toBe(false);
  });

  it("bloqueia ambiente de desenvolvimento", () => {
    expect(refusesServiceWorker("localhost", false, false, false)).toBe(true);
  });

  it("bloqueia execução em iframe", () => {
    expect(refusesServiceWorker("example.org", true, true, false)).toBe(true);
  });

  it("respeita a desativação explícita", () => {
    expect(refusesServiceWorker("example.org", true, false, true)).toBe(true);
  });

  it("documenta a restrição atual aos domínios Lovable", () => {
    expect(refusesServiceWorker("projeto.lovable.app", true, false, false)).toBe(true);
  });
});

describe("Integridade da central educativa", () => {
  it("mantém os 13 temas com identificadores únicos", () => {
    expect(infections).toHaveLength(13);
    expect(new Set(infections.map((item) => item.slug)).size).toBe(13);
  });

  it("distingue HIV e AIDS na classificação", () => {
    expect(infections.find((item) => item.slug === "hiv")?.type).toBe("Vírus");
    expect(infections.find((item) => item.slug === "aids")).toMatchObject({
      name: "AIDS",
      type: "Síndrome",
    });
  });

  it("mantém campos educativos preenchidos", () => {
    for (const item of infections) {
      expect(item.definition.trim()).not.toBe("");
      expect(item.transmission.trim()).not.toBe("");
      expect(item.source).toMatch(/^https:\/\//);
    }
  });
});
