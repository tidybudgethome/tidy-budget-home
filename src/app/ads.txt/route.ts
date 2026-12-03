import { site } from "@/lib/site";

export const dynamic = "force-static";

// Google checks https://yourdomain.com/ads.txt. It is filled in automatically
// from NEXT_PUBLIC_ADSENSE_CLIENT (ca-pub-XXXXXXXXXXXXXXXX).
export function GET() {
  const pub = site.adsenseClient.replace(/^ca-/, "");
  const body = pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : "# Set NEXT_PUBLIC_ADSENSE_CLIENT to publish the AdSense line here.\n";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
