import { describe, expect, it } from "vitest";
import { providerPresets } from "@/config/claudeProviderPresets";
import { claudeDesktopProviderPresets } from "@/config/claudeDesktopProviderPresets";
import { codexProviderPresets } from "@/config/codexProviderPresets";
import { geminiProviderPresets } from "@/config/geminiProviderPresets";
import { hermesProviderPresets } from "@/config/hermesProviderPresets";
import { openclawProviderPresets } from "@/config/openclawProviderPresets";
import { opencodeProviderPresets } from "@/config/opencodeProviderPresets";
import { piProviderPresets } from "@/config/piProviderPresets";
import { grokBuildProviderPresets } from "@/config/grokBuildProviderPresets";
import { ompProviderPresets } from "@/config/ompProviderPresets";
import { kimiProviderPresets } from "@/config/kimiProviderPresets";
import { copilotProviderPresets } from "@/config/copilotProviderPresets";
import { qoderProviderPresets } from "@/config/qoderProviderPresets";
import { stepcodeProviderPresets } from "@/config/stepcodeProviderPresets";
import { mcodeProviderPresets } from "@/config/mcodeProviderPresets";
import { dshProviderPresets } from "@/config/dshProviderPresets";
import { workbuddyProviderPresets } from "@/config/workbuddyProviderPresets";
import { codebuddyProviderPresets } from "@/config/codebuddyProviderPresets";
import { zcodeProviderPresets } from "@/config/zcodeProviderPresets";

const cases = [
  ["Claude", providerPresets],
  ["Claude Desktop", claudeDesktopProviderPresets],
  ["Codex", codexProviderPresets],
  ["Gemini / Antigravity", geminiProviderPresets],
  ["Hermes", hermesProviderPresets],
  ["OpenClaw", openclawProviderPresets],
  ["OpenCode", opencodeProviderPresets],
  ["Pi", piProviderPresets],
  ["Grok Build", grokBuildProviderPresets],
  ["Oh My Pi", ompProviderPresets],
  ["Kimi Code", kimiProviderPresets],
  ["GitHub Copilot CLI", copilotProviderPresets],
  ["Qoder", qoderProviderPresets],
  ["Step Code", stepcodeProviderPresets],
  ["MiniMax Code", mcodeProviderPresets],
  ["DeepSeek Harness", dshProviderPresets],
  ["WorkBuddy", workbuddyProviderPresets],
  ["CodeBuddy", codebuddyProviderPresets],
  ["ZCode", zcodeProviderPresets],
] as const;

describe("MomoAI provider preset", () => {
  it.each(cases)("is available for %s", (_app, presets) => {
    const matches = presets.filter((preset) => preset.name === "MomoAI");
    expect(matches).toHaveLength(1);
    const momo = matches[0];
    expect(momo.websiteUrl).toBe("https://momoai.asia/");
    expect(momo.isPartner).toBeFalsy();
    expect(momo.partnerPromotionKey).toBeFalsy();
  });

  it("points Claude at the MomoAI Anthropic-compatible base URL", () => {
    const momo = providerPresets.find((preset) => preset.name === "MomoAI");
    const env = (momo?.settingsConfig as { env?: Record<string, string> })?.env;
    expect(env?.ANTHROPIC_BASE_URL).toBe("https://momoai.asia/v1");
  });

  it("uses the MomoAI OpenAI-compatible base URL for Pi-family presets", () => {
    const momo = piProviderPresets.find((preset) => preset.name === "MomoAI");
    expect(momo?.settingsConfig.baseUrl).toBe("https://momoai.asia/v1");
    expect(momo?.settingsConfig.api).toBe("openai-completions");
  });
});
