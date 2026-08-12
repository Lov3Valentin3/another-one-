export const dynamic = "force-static";

export function GET() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#f0f9ff" />
    <text x="60" y="180" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="700" fill="#064e3b">North Pole Pen Pals</text>
    <text x="60" y="260" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#7f1d1d">Magical letters and surprises for kids</text>
  </svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
