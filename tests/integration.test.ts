import { describe, it, expect } from "vitest";
import { scraper } from "../src/index";

// Known working URL
const IV_PRO_URL =
  "https://www.google.com/maps/place/The+IV+Pro/@26.458387199999997,-80.0681716,14z/data=!4m8!1m2!2m1!1sThe+IV+Pro!3m4!1s0x8d07770a88a23795:0xf45376332ff2469f!8m2!3d26.458387199999997!4d-80.0681716";

describe("Scraper Integration", () => {
  // Use a longer timeout for network requests
  it("should find reviews with a search query that requires encoding", async () => {
    const sq = "Nad+";

    const reviews = await scraper(IV_PRO_URL, { search_query: sq });

    expect(Array.isArray(reviews)).toBe(true);
    if (Array.isArray(reviews)) {
      expect(reviews.length).toBeGreaterThan(0);
      // Optional: check content of review
      // expect(reviews[0].review.text).toContain("Nad");
    }
  }, 20000); // 20s timeout

  it("should find reviews with a standard search query", async () => {
    const sq = "Great";
    const reviews = await scraper(IV_PRO_URL, { search_query: sq });

    expect(Array.isArray(reviews)).toBe(true);
    if (Array.isArray(reviews)) {
      expect(reviews.length).toBeGreaterThan(0);
    }
  }, 20000);
});
