import { describe, expect, it } from "vitest";
import { claudeDesktopProviderPresets } from "@/config/claudeDesktopProviderPresets";

describe("Claude Desktop Kimi 预设的 1M 窗口声明", () => {
  for (const name of ["Kimi", "Kimi Global"]) {
    it(`${name} 的路由都声明 supports1m`, () => {
      const preset = claudeDesktopProviderPresets.find(
        (item) => item.name === name,
      );
      expect(preset).toBeDefined();
      // brandedRoutes 会把指向同一上游模型的三档去重成一条路由
      const routes = preset?.modelRoutes ?? [];
      expect(routes.length).toBeGreaterThan(0);
      expect(routes.every((route) => route.supports1m)).toBe(true);
    });
  }
});

describe("Claude Desktop Kimi For Coding 预设", () => {
  // 套餐不认 claude-* ID（2026-12-31 起不再兜底），不能直通
  for (const name of ["Kimi For Coding", "Kimi For Coding Global"]) {
    it(`${name} 映射到 k3.2-flash 并声明 1M`, () => {
      const preset = claudeDesktopProviderPresets.find(
        (item) => item.name === name,
      );
      const routes = preset?.modelRoutes ?? [];
      expect(routes.map((route) => route.upstreamModel)).toEqual([
        "k3.2-flash",
      ]);
      expect(routes.every((route) => route.supports1m)).toBe(true);
    });
  }
});

describe("Claude Desktop 1M 模型预设的窗口声明", () => {
  for (const name of [
    "Volcengine Doubao",
    "Gemini Native",
    "StepFun",
    "StepFun en",
  ]) {
    it(`${name} 的路由都声明 supports1m`, () => {
      const preset = claudeDesktopProviderPresets.find(
        (item) => item.name === name,
      );
      const routes = preset?.modelRoutes ?? [];
      expect(routes.length).toBeGreaterThan(0);
      expect(routes.every((route) => route.supports1m)).toBe(true);
    });
  }
});

describe("Claude Desktop Zhipu GLM 预设的档位分工", () => {
  for (const name of ["Zhipu GLM", "Zhipu GLM en"]) {
    it(`${name} 主档用 5.4、Haiku 档用 5.3-Flash 且都声明 1M`, () => {
      const preset = claudeDesktopProviderPresets.find(
        (item) => item.name === name,
      );
      const routes = preset?.modelRoutes ?? [];
      expect(routes.map((route) => route.upstreamModel).sort()).toEqual([
        "glm-5.3-flash",
        "glm-5.4",
      ]);
      expect(routes.every((route) => route.supports1m)).toBe(true);
    });
  }
});
