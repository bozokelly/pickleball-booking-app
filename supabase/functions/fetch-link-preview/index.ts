// The dashboard was retired. Never dereference an arbitrary user URL.
Deno.serve(() => new Response("Preview unavailable", { status: 410 }));
