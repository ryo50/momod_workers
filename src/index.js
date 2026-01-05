export default {
    async fetch(request) {
      const url = new URL(request.url);
      const target = url.searchParams.get("url");
  
      if (!target) {
        return new Response("parameter required", { status: 400 });
      }
  
      const res = await fetch(target, {
        headers: {
          "User-Agent": "Mozilla/5.0"
        }
      });
  
      return new Response(res.body, {
        status: res.status,
        headers: {
          "Content-Type": res.headers.get("Content-Type") || "text/html",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }
  };
  