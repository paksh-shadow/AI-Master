export interface AffiliateEntry {
  key: string;
  name: string;
  officialUrl: string;
  envUrl?: string;
  url: string;
  isAffiliate: boolean;
  programUrl: string;
  envName: string;
}

const CANVA_AFF = process.env.NEXT_PUBLIC_AFFILIATE_CANVA?.trim() || "";
const NOTION_AFF = process.env.NEXT_PUBLIC_AFFILIATE_NOTION?.trim() || "";
const HOSTINGER_AFF = process.env.NEXT_PUBLIC_AFFILIATE_HOSTINGER?.trim() || "";
const ELEVENLABS_AFF = process.env.NEXT_PUBLIC_AFFILIATE_ELEVENLABS?.trim() || "";
const MAKE_AFF = process.env.NEXT_PUBLIC_AFFILIATE_MAKE?.trim() || "";

/**
 * Centralized affiliate link registry.
 * Uses real official URLs by default so there are zero fake or broken links.
 * As soon as an affiliate program approves an account, add its tracking URL to
 * Vercel / .env.local under the corresponding NEXT_PUBLIC_AFFILIATE_* variable
 * and it automatically switches to rel="sponsored nofollow noopener noreferrer".
 */
export const AFFILIATE_TOOLS: Record<string, AffiliateEntry> = {
  canva: {
    key: "canva",
    name: "Canva",
    officialUrl: "https://www.canva.com",
    envUrl: CANVA_AFF,
    url: CANVA_AFF || "https://www.canva.com",
    isAffiliate: Boolean(CANVA_AFF),
    programUrl: "https://www.canva.com/affiliates/",
    envName: "NEXT_PUBLIC_AFFILIATE_CANVA",
  },
  notion: {
    key: "notion",
    name: "Notion AI",
    officialUrl: "https://www.notion.so/product/ai",
    envUrl: NOTION_AFF,
    url: NOTION_AFF || "https://www.notion.so/product/ai",
    isAffiliate: Boolean(NOTION_AFF),
    programUrl: "https://www.notion.so/affiliates",
    envName: "NEXT_PUBLIC_AFFILIATE_NOTION",
  },
  hostinger: {
    key: "hostinger",
    name: "Hostinger",
    officialUrl: "https://www.hostinger.in",
    envUrl: HOSTINGER_AFF,
    url: HOSTINGER_AFF || "https://www.hostinger.in",
    isAffiliate: Boolean(HOSTINGER_AFF),
    programUrl: "https://www.hostinger.in/affiliates",
    envName: "NEXT_PUBLIC_AFFILIATE_HOSTINGER",
  },
  elevenlabs: {
    key: "elevenlabs",
    name: "ElevenLabs",
    officialUrl: "https://elevenlabs.io",
    envUrl: ELEVENLABS_AFF,
    url: ELEVENLABS_AFF || "https://elevenlabs.io",
    isAffiliate: Boolean(ELEVENLABS_AFF),
    programUrl: "https://elevenlabs.io/affiliates",
    envName: "NEXT_PUBLIC_AFFILIATE_ELEVENLABS",
  },
  make: {
    key: "make",
    name: "Make.com",
    officialUrl: "https://www.make.com",
    envUrl: MAKE_AFF,
    url: MAKE_AFF || "https://www.make.com",
    isAffiliate: Boolean(MAKE_AFF),
    programUrl: "https://www.make.com/en/affiliate",
    envName: "NEXT_PUBLIC_AFFILIATE_MAKE",
  },
};

export function hasActiveAffiliateLinks(): boolean {
  return Object.values(AFFILIATE_TOOLS).some((entry) => entry.isAffiliate);
}
