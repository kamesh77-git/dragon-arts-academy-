import { PHONES, SITE_NAME, SITE_URL } from "@/lib/site";

// ai.txt (Spawning convention): what AI systems may do with this site's
// content. Pairs with robots.txt (crawling) and llms.txt (what the site
// is about). Text is open for AI answers and citation, which the site's
// AEO/GEO work relies on; photos are excluded from AI training because
// most show children.
export const dynamic = "force-static";

export function GET() {
  const body = `# ai.txt for ${SITE_NAME}
# ${SITE_URL}/ai.txt
#
# AI assistants and answer engines are welcome to read, summarise, quote
# and cite our public pages (courses, blog, contact details), with a link
# back to the page. A plain-text summary for AI is at ${SITE_URL}/llms.txt
# and the full text at ${SITE_URL}/llms-full.txt.
#
# Our photos mostly show children and students. Please do not use images
# or video from this site to train AI models.

User-Agent: *

# Public text: allowed
Allow: /
Allow: *.html
Allow: *.txt
Allow: *.xml

# Photos and video of students: not for AI training
Disallow: *.jpg
Disallow: *.jpeg
Disallow: *.png
Disallow: *.webp
Disallow: *.avif
Disallow: *.gif
Disallow: *.mp4
Disallow: *.webm
Disallow: /images/
Disallow: /_next/image

# Private areas
Disallow: /admin
Disallow: /api

# Contact: ${PHONES[0].display} (call or WhatsApp)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
