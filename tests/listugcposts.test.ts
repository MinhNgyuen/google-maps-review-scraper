import { describe, it, expect } from "vitest";
import listugcposts from "../src/listugcposts";

describe("listugcposts URL generation", () => {
  const placeId = "ChIJNTeiiAo3h4ARn0byM3ZWU_Q";
  const sessionToken = "token";

  it("should generate a URL with an encoded search query", () => {
    const sq = "Cafe & Bar";
    const url = listugcposts(placeId, 1, "", sq, sessionToken);

    // Expect the search query to be encoded (!3sCafe%20%26%20Bar)
    expect(url).toContain("!3sCafe%20%26%20Bar");
    expect(url).not.toContain("!3sCafe & Bar");
  });

  it("should handle empty search query", () => {
    const url = listugcposts(placeId, 1, "", "", sessionToken);

    // Expect no search query parameter
    expect(url).not.toContain("!3s");
    expect(url).toContain("!1m6"); // type when sq is empty
  });

  it("should handle special characters in search query", () => {
    const sq = "N+a+d";
    const url = listugcposts(placeId, 1, "", sq, sessionToken);

    // N+a+d -> N%2Ba%2Bd
    expect(url).toContain("!3sN%2Ba%2Bd");
  });
});
