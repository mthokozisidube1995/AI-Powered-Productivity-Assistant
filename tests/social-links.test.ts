import { describe, expect, it } from "bun:test";

import {
  buildSocialProfileUrl,
  type SocialPlatformId,
} from "../src/lib/social-links";

describe("buildSocialProfileUrl", () => {
  const profileExamples: Array<[SocialPlatformId, string, string]> = [
    ["instagram", "@maker.daily", "https://www.instagram.com/maker.daily"],
    ["linkedin", "mthokozisi-dube", "https://www.linkedin.com/in/mthokozisi-dube"],
    ["facebook", "team.page", "https://www.facebook.com/team.page"],
    ["x", "@work_notes", "https://x.com/work_notes"],
    ["tiktok", "@daily.creator", "https://www.tiktok.com/@daily.creator"],
    ["youtube", "@creator.channel", "https://www.youtube.com/@creator.channel"],
  ];

  for (const [platform, handle, expectedUrl] of profileExamples) {
    it(`creates a ${platform} profile link from a username`, () => {
      expect(buildSocialProfileUrl(platform, handle)).toBe(expectedUrl);
    });
  }

  it("keeps profile paths, switches to HTTPS, and removes tracking details", () => {
    expect(
      buildSocialProfileUrl(
        "x",
        "http://twitter.com/creator?utm_source=profile#top",
      ),
    ).toBe("https://x.com/creator");
  });

  it("normalizes YouTube channel URLs and removes tracking details", () => {
    expect(
      buildSocialProfileUrl(
        "youtube",
        "http://m.youtube.com/channel/UCcreator?feature=shared#videos",
      ),
    ).toBe("https://www.youtube.com/channel/UCcreator");
  });

  it("rejects links from another platform and unsafe or incomplete inputs", () => {
    expect(buildSocialProfileUrl("instagram", "https://example.com/name")).toBe(
      null,
    );
    expect(buildSocialProfileUrl("facebook", "javascript:alert(1)")).toBe(null);
    expect(buildSocialProfileUrl("tiktok", "https://tiktok.com")).toBe(null);
    expect(buildSocialProfileUrl("youtube", "https://youtube.com")).toBe(null);
    expect(buildSocialProfileUrl("linkedin", "   ")).toBe(null);
  });
});