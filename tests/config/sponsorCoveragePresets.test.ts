import { describe, expect, it } from "vitest";
import { codebuddyProviderPresets } from "@/config/codebuddyProviderPresets";
import { workbuddyProviderPresets } from "@/config/workbuddyProviderPresets";
import { zcodeProviderPresets } from "@/config/zcodeProviderPresets";

/**
 * Partner/sponsor promotion flags were removed in this distribution.
 * Keep structural sanity checks that do not depend on isPartner.
 */
describe("derived app presets without sponsor flags", () => {
  it.each([
    ["ZCode", zcodeProviderPresets],
    ["CodeBuddy", codebuddyProviderPresets],
    ["WorkBuddy", workbuddyProviderPresets],
  ])("lists each %s preset once", (_app, presets) => {
    const names = presets.map((preset) => preset.name);
    expect(names.filter((name, i) => names.indexOf(name) !== i)).toEqual([]);
  });

  it("does not mark presets as partners", () => {
    for (const presets of [
      zcodeProviderPresets,
      codebuddyProviderPresets,
      workbuddyProviderPresets,
    ]) {
      expect(presets.filter((p) => p.isPartner).map((p) => p.name)).toEqual([]);
      expect(
        presets.filter((p) => p.partnerPromotionKey).map((p) => p.name),
      ).toEqual([]);
    }
  });

  it("keeps the ZCode custom template last", () => {
    expect(zcodeProviderPresets.at(-1)?.isCustomTemplate).toBe(true);
  });
});
