JavaScript

export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const lat = Number(incoming.searchParams.get("lat"));
  const lon = Number(incoming.searchParams.get("lon"));
  const dist = Number(incoming.searchParams.get("dist") || 120);

  if (!Number.isFinite(lat) || lat < -90 || lat > 90 ||
      !Number.isFinite(lon) || lon < -180 || lon > 180 ||
      !Number.isFinite(dist) || dist < 1 || dist > 250) {
    return Response.json({ error: "Invalid location or range." }, { status: 400 });
  }

  try {
    const url = `https://api.adsb.lol/v2/point/${lat}/${lon}/${dist}`;
    const response = await fetch(url);
    const body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=20"
      }
    });
  } catch {
    return Response.json(
      { error: "Aircraft feed unavailable." },
      { status: 502 }
    );
 
  }
}
