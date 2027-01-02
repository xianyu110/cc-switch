import { describe, expect, it } from "vitest";
import { opencodeProviderPresets } from "@/config/opencodeProviderPresets";
import { renderHook } from "@testing-library/react";
import { useApiKeyLink } from "@/components/providers/forms/hooks/useApiKeyLink";

describe("TokenPlus", () => {
  it("recognizes an existing TokenPlus configuration without preset metadata", () => {
    const { result } = renderHook(() =>
      useApiKeyLink({
        appId: "opencode",
        category: "aggregator",
        selectedPresetId: null,
        presetEntries: opencodeProviderPresets.map((preset, index) => ({
          id: `opencode-${index}`,
          preset,
        })),
        formWebsiteUrl: "https://www.tokenplus.cn",
        formBaseUrl: "https://api.tokenplus.cn/v1/",
      }),
    );
    expect(result.current.partnerPromotionKey).toBeUndefined();
  });
});
