import wasmMod from "../build/{{pkg_name}}.wasm";
import { instantiateSync, cf_fetch } from "../build/{{pkg_name}}.mjs";

instantiateSync(wasmMod);

export default {
  async fetch(request, _env, _ctx) {
    const url = new URL(request.url);
    const headersObj = Object.fromEntries(request.headers.entries());
    const body =
      request.method === "GET" || request.method === "HEAD"
        ? ""
        : await request.text();
    const wire = cf_fetch(
      request.method,
      url.pathname,
      url.search,
      JSON.stringify(headersObj),
      body
    );
    const res = JSON.parse(wire);
    return new Response(res.body ?? "", {
      status: res.status ?? 200,
      headers: res.headers ?? {},
    });
  },
};
