export const product = {
  composition: "100% Natural Sodium Bentonite",
  absorptionPercent: 350,
  dustPercentLimit: 1,
  fragrance: "Unscented and Fragrance-Free",
  packagingIsMockup: true,
} as const;

export const features = [
  { name: "Strong Clumping", text: "Forms firm clumps for easier daily cleaning.", icon: "clump" },
  { name: "High Absorption", text: "Designed to absorb moisture efficiently.", icon: "drop" },
  { name: "Odour Control", text: "Helps maintain a fresher litter environment.", icon: "air" },
  { name: "Low Dust", text: "Less dust for a cleaner litter area.", icon: "sparkles" },
  { name: "Natural Composition", text: "Made with natural sodium bentonite.", icon: "leaf" },
  { name: "Fragrance-Free", text: "An unscented experience for everyday use.", icon: "flower" },
] as const;
