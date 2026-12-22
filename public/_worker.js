const backend =
  "https://dxcibpvchcywuelviqgc.supabase.co/functions/v1/stories/";
export default {
  async fetch(req, env) {
    const { origin, pathname } = new URL(req.url);
    if (!pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    const action = pathname.slice(5);
    if (
      req.method !== "POST" ||
      req.headers.get("origin") !== origin ||
      ![
        "login",
        "register",
        "logout",
        "name",
        "stories",
        "submit",
        "session",
      ].includes(action)
    )
      return new Response(null, { status: 403 });
    const session =
      req.headers
        .get("cookie")
        ?.match(/(?:^|; )__Host-kissa=([0-9a-f-]{72})/)?.[1] || "";
    // Only report cookie presence. Upstream still validates the session.
    if (action === "session")
      return Response.json(
        { hasSession: Boolean(session) },
        { headers: { "cache-control": "no-store" } },
      );
    if (Number(req.headers.get("content-length")) > 4250000)
      return new Response(null, { status: 413 });
    try {
      const upstream = await fetch(backend + action, {
        method: "POST",
        headers: {
          "content-type": req.headers.get("content-type") || "",
          "x-kissa-session": session,
        },
        body: await req.arrayBuffer(),
        redirect: "manual",
      });
      const headers = new Headers({
        "content-type": "application/json",
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
      });
      const token = upstream.headers.get("x-kissa-session");
      if (token || action === "logout")
        headers.set(
          "set-cookie",
          "__Host-kissa=" +
            (token || "") +
            "; HttpOnly; Path=/; Secure; SameSite=Lax; Max-Age=" +
            (token ? 1209600 : 0),
        );
      return new Response(upstream.body, { status: upstream.status, headers });
    } catch {
      return Response.json(
        { error: "We could not reach Kissa. Please try again." },
        { status: 502 },
      );
    }
  },
};
