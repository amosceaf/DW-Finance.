export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  if (!incoming.pathname.startsWith("/api/")) {
    return Response.json({ error: "Route introuvable." }, { status: 404 });
  }
  if (!["GET", "HEAD", "POST", "OPTIONS"].includes(request.method)) {
    return Response.json({ error: "Méthode non autorisée." }, { status: 405, headers: { Allow: "GET, HEAD, POST, OPTIONS" } });
  }

  const upstream = new URL("https://dw-finance-api.amosceaf.workers.dev");
  upstream.pathname = incoming.pathname;
  upstream.search = incoming.search;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("origin");
  headers.delete("content-length");
  headers.delete("cf-connecting-ip");

  const init = { method: request.method, headers, redirect: "manual" };
  if (request.method !== "GET" && request.method !== "HEAD" && request.method !== "OPTIONS") {
    const body = await request.arrayBuffer();
    if (body.byteLength > 65536) {
      return Response.json({ error: "La requête est trop volumineuse." }, { status: 413 });
    }
    init.body = body;
  }

  try {
    const response = await fetch(new Request(upstream, init));
    const responseHeaders = new Headers(response.headers);
    for (const name of [
      "access-control-allow-origin",
      "access-control-allow-credentials",
      "access-control-allow-headers",
      "access-control-allow-methods",
      "access-control-expose-headers"
    ]) responseHeaders.delete(name);
    responseHeaders.set("Cache-Control", "no-store");
    responseHeaders.set("X-Content-Type-Options", "nosniff");
    responseHeaders.set("X-Frame-Options", "DENY");
    responseHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
    responseHeaders.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders
    });
  } catch (error) {
    console.error("DW Finance API proxy failure", error);
    return Response.json(
      { error: "Le service DW Finance est temporairement inaccessible. Réessayez dans quelques instants." },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }
}
