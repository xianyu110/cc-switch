import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ApiKeySection } from "@/components/providers/forms/shared/ApiKeySection";

/**
 * Partner promotion copy was removed from this distribution.
 * Keep a smoke test that ApiKeySection still renders the get-key link.
 */
describe("TokenPlusDescription (promotion removed)", () => {
  it("still shows the API key link without promotion copy", () => {
    render(
      <ApiKeySection
        value=""
        onChange={() => {}}
        category="third_party"
        shouldShowLink
        websiteUrl="https://www.tokenplus.cn/workspace"
        partnerPromotionKey="tokenplus"
      />,
    );
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "https://www.tokenplus.cn/workspace",
    );
    expect(screen.queryByText(/TokenPlus，让/)).not.toBeInTheDocument();
  });
});
