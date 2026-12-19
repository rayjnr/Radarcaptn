// Cloudflare Pages Function: same-origin proxy to the free ADSB.lol API.
// Personal-use keyless allowance: 500 upstream requests per day per source IP.
// Client refresh is deliberately set to 180 seconds in index.html.
export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const lat = Number(incoming.searchParams.get("lat"));
  const lon = Number(incoming.searchParams.get("lon"));
  const dist = Number(incoming.searchParams.get("dist") || 120);

  if (!Number.isFinite(lat) || lat < -90 || lat > 90 ||
      !Number.isFinite(lon) || lon < -180 || lon > 180 ||
      !Number.isFinite(dist) || dist < 1 || dist > 250) {
    return Response.json({ error: "Invalid latitude, longitude or range." }, { status: 400 });
  }

  const upstream = `https://api.adsb.lol/v2/point/${lat}/${lon}/${dist}`;
  try {
    const response = await fetch(upstream, {
      headers: { "Accept": "application/json", "User-Agent": "Personal-Open-Radar/1.0" },
      cf: { cacheTtl: 20, cacheEverything: true }
    });
    const body = await response.text();
    return new Response(body, {
      status: response.status,
      headers: {
        "Content-Type": response.headers.get("Content-Type") || "application/json",
        "Cache-Control": "public, max-age=20",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    return Response.json({ error: "Could not reach the free aircraft data service." }, { status: 502 });
  }
}
