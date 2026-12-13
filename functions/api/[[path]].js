export async function onRequest({ request }) {
  const incoming = new URL(request.url);
  const upstream = new URL("https://dw-finance-api.amosceaf.workers.dev");
  upstream.pathname = incoming.pathname;
  upstream.search = incoming.search;

  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("origin");
  headers.delete("content-length");

  const init = {
    method: request.method,
    headers,
    redirect: "manual"
  };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body;
  }

  try {
    const response = await fetch(new Request(upstream, init));
    const responseHeaders = new Headers(response.headers);
    responseHeaders.delete("access-control-allow-origin");
    responseHeaders.delete("access-control-allow-credentials");
    responseHeaders.delete("access-control-allow-headers");
    responseHeaders.delete("access-control-allow-methods");
    responseHeaders.delete("access-control-expose-headers");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders
    });
  } catch (error) {
    return Response.json(
      { error: "Le service DW Finance est temporairement inaccessible. Réessayez dans quelques instants." },
      { status: 502 }
    );
  }
}
