import { render, screen } from "@testing-library/react";
import { LocalizedText } from "@/components/localized-text";
import { LanguageProvider } from "@/providers/language-provider";
import { describe, it, expect } from "vitest";

const wrapper = (ui: React.ReactNode) => render(<LanguageProvider>{ui}</LanguageProvider>);

describe("LocalizedText", () => {
  it("renders Thai primary copy by default", () => {
    wrapper(<LocalizedText text={{ th: "สวัสดี", en: "Hello" }} />);
    expect(screen.getByText("สวัสดี")).toBeVisible();
    expect(screen.getByText("Hello")).toBeVisible();
  });
});
