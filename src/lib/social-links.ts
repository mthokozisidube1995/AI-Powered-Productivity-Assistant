export const SOCIAL_PLATFORMS = [
  {
    id: "instagram",
    label: "Instagram",
    canonicalHost: "www.instagram.com",
    domains: ["instagram.com"],
    usernameBase: "https://www.instagram.com/",
    placeholder: "@yourname",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    canonicalHost: "www.linkedin.com",
    domains: ["linkedin.com"],
    usernameBase: "https://www.linkedin.com/in/",
    placeholder: "your-name",
  },
  {
    id: "facebook",
    label: "Facebook",
    canonicalHost: "www.facebook.com",
    domains: ["facebook.com"],
    usernameBase: "https://www.facebook.com/",
    placeholder: "yourname",
  },
  {
    id: "x",
    label: "X (Twitter)",
    canonicalHost: "x.com",
    domains: ["x.com", "twitter.com"],
    usernameBase: "https://x.com/",
    placeholder: "@yourname",
  },
  {
    id: "tiktok",
    label: "TikTok",
    canonicalHost: "www.tiktok.com",
    domains: ["tiktok.com"],
    usernameBase: "https://www.tiktok.com/@",
    placeholder: "@yourname",
  },
  {
    id: "youtube",
    label: "YouTube",
    canonicalHost: "www.youtube.com",
    domains: ["youtube.com", "m.youtube.com"],
    usernameBase: "https://www.youtube.com/@",
    placeholder: "@yourchannel",
  },
] as const;

export type SocialPlatformId = (typeof SOCIAL_PLATFORMS)[number]["id"];

export function buildSocialProfileUrl(
  platformId: SocialPlatformId,
  value: string,
): string | null {
  const platform = SOCIAL_PLATFORMS.find(({ id }) => id === platformId);
  const input = value.trim();
  if (!platform || !input) return null;

  const lowercaseInput = input.toLowerCase();
  const domainInput = platform.domains.some((domain) => {
    const rootDomain = domain.replace(/^www\./, "");
    return (
      lowercaseInput === rootDomain ||
      lowercaseInput === `www.${rootDomain}` ||
      lowercaseInput.startsWith(`${rootDomain}/`) ||
      lowercaseInput.startsWith(`www.${rootDomain}/`)
    );
  });
  const looksLikeUrl =
    /^https?:\/\//i.test(input) || input.startsWith("//") || domainInput;

  if (looksLikeUrl) {
    const candidate = /^https?:\/\//i.test(input)
      ? input
      : input.startsWith("//")
        ? `https:${input}`
        : `https://${input}`;

    try {
      const parsed = new URL(candidate);
      const hostname = parsed.hostname.toLowerCase();
      const isPlatformDomain = platform.domains.some((domain) => {
        const rootDomain = domain.replace(/^www\./, "");
        return hostname === rootDomain || hostname.endsWith(`.${rootDomain}`);
      });
      const path = parsed.pathname.replace(/\/+$/, "");

      if (!isPlatformDomain || !path) return null;
      return `https://${platform.canonicalHost}${path}`;
    } catch {
      return null;
    }
  }

  const handle = input.replace(/^@/, "");
  if (!/^[a-zA-Z0-9._-]+$/.test(handle)) return null;
  return `${platform.usernameBase}${encodeURIComponent(handle)}`;
}