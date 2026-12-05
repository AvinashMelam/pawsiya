import { describe, expect, it } from "vitest";
import { product } from "@/lib/product";

describe("Supplied PAWSIYA product facts", () => {
  it("uses the supplied 350% maximum absorption", () => {
    expect(product.absorptionPercent).toBe(350);
  });
  it("uses the supplied less-than-1% dust limit", () => {
    expect(product.dustPercentLimit).toBe(1);
  });
  it("keeps packaging illustrative rather than official", () => {
    expect(product.packagingIsMockup).toBe(true);
  });
  it("uses only natural sodium bentonite as the composition", () => {
    expect(product.composition).toBe("100% Natural Sodium Bentonite");
  });
  it("keeps the product unscented and fragrance-free", () => {
    expect(product.fragrance).toBe("Unscented and Fragrance-Free");
  });
});
