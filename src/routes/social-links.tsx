import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Instagram,
  Linkedin,
  Music2,
  RotateCcw,
  Share2,
  Twitter,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/ai-result";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  buildSocialProfileUrl,
  SOCIAL_PLATFORMS,
  type SocialPlatformId,
} from "@/lib/social-links";

export const Route = createFileRoute("/social-links")({
  head: () => ({
    meta: [
      { title: "Social Links Hub — Workplace AI" },
      {
        name: "description",
        content:
          "Create, preview, and copy your Instagram, LinkedIn, Facebook, X, TikTok, and YouTube profile links.",
      },
      { property: "og:title", content: "Social Links Hub" },
      {
        property: "og:description",
        content: "Create and share a tidy set of your social profile links.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Social Links Hub — Workplace AI" },
      {
        name: "twitter:description",
        content: "Create and share a tidy set of your social profile links.",
      },
    ],
  }),
  component: SocialLinksPage,
});

const platformIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  x: Twitter,
  tiktok: Music2,
  youtube: Youtube,
} satisfies Record<SocialPlatformId, typeof Instagram>;

const emptyValues: Record<SocialPlatformId, string> = {
  instagram: "",
  linkedin: "",
  facebook: "",
  x: "",
  tiktok: "",
  youtube: "",
};

function SocialLinksPage() {
  const [values, setValues] = useState(emptyValues);
  const [copiedPlatform, setCopiedPlatform] = useState<SocialPlatformId | null>(
    null,
  );
  const links = SOCIAL_PLATFORMS.flatMap((platform) => {
    const url = buildSocialProfileUrl(platform.id, values[platform.id]);
    return url ? [{ ...platform, url }] : [];
  });
  const hasInput = SOCIAL_PLATFORMS.some(
    (platform) => values[platform.id].trim().length > 0,
  );

  const copyText = async (text: string, platformId?: SocialPlatformId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPlatform(platformId ?? null);
      toast.success(platformId ? "Link copied" : "All links copied");
    } catch {
      toast.error("Clipboard access is unavailable in this browser.");
    }
  };

  const copyAllLinks = () => {
    const text = links
      .map((link) => `${link.label}: ${link.url}`)
      .join("\n");
    if (text) void copyText(text);
  };

  const clearAll = () => {
    setValues({ ...emptyValues });
    setCopiedPlatform(null);
  };

  return (
    <div>
      <PageHeader
        icon={Share2}
        title="Social Links Hub"
        description="Bring your social profiles together. Enter a username or paste a profile URL to create links you can copy and share."
      />

      <div className="mb-5 flex items-start gap-3 rounded-lg border border-border/80 bg-muted/50 p-4 text-sm text-muted-foreground">
        <Share2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>
          No account connection needed. Add the profiles you want to share; your
          entries stay on this page and are not saved for later.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <section className="rounded-lg border border-border/80 bg-card p-5 sm:p-7">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Your profiles
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a username or paste a profile link.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearAll}
              disabled={!hasInput}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Clear
            </Button>
          </div>

          <div className="grid gap-4">
            {SOCIAL_PLATFORMS.map((platform) => {
              const Icon = platformIcons[platform.id];
              const inputId = `social-${platform.id}`;
              const hasInvalidInput =
                values[platform.id].trim().length > 0 &&
                !buildSocialProfileUrl(platform.id, values[platform.id]);

              return (
                <div key={platform.id} className="grid gap-2">
                  <Label
                    htmlFor={inputId}
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-secondary text-secondary-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    {platform.label}
                  </Label>
                  <Input
                    id={inputId}
                    value={values[platform.id]}
                    onChange={(event) =>
                      setValues((current) => ({
                        ...current,
                        [platform.id]: event.target.value,
                      }))
                    }
                    placeholder={platform.placeholder}
                    aria-invalid={hasInvalidInput}
                    aria-describedby={
                      hasInvalidInput ? `${inputId}-error` : undefined
                    }
                  />
                  {hasInvalidInput && (
                    <p
                      id={`${inputId}-error`}
                      className="text-xs text-destructive"
                    >
                      Enter a username or a link from {platform.label}.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section
          aria-live="polite"
          className="rounded-lg border border-border/80 bg-card p-5 sm:p-7"
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <p className="mb-1 text-[0.68rem] font-semibold uppercase text-primary">
                Link preview
              </p>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Ready to share
              </h2>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={copyAllLinks}
              disabled={links.length === 0}
            >
              <Copy className="mr-2 h-4 w-4" />
              Copy all links
            </Button>
          </div>

          {links.length > 0 ? (
            <div className="grid gap-3">
              {links.map((link) => {
                const Icon = platformIcons[link.id];
                return (
                  <div
                    key={link.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border border-border/80 bg-background p-3"
                  >
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="grid min-w-0 gap-1">
                        <span className="text-sm font-semibold text-foreground">
                          {link.label}
                        </span>
                        <span className="break-all text-xs text-muted-foreground">
                          {link.url}
                        </span>
                      </span>
                      <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
                    </a>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Copy ${link.label} link`}
                      onClick={() => void copyText(link.url, link.id)}
                    >
                      {copiedPlatform === link.id ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid min-h-56 place-items-center rounded-md border border-dashed border-border/80 bg-muted/30 p-6 text-center">
              <div className="max-w-xs">
                <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                  <Share2 className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-foreground">
                  Your links will show up here
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add a username or profile link to preview it.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}