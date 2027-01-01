// Homepage only. Old spam links (/?l=...) return 410 Gone so Google drops them.
// The parameter name must be exactly "l"; ?url=, ?email=, ?utm_source= etc. are unaffected.
const GONE_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page removed | Storemate</title>
<style>
body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; box-sizing: border-box; text-align: center; font-family: Inter, system-ui, sans-serif; color: #14213d; background: #f7f8fa; }
a { display: inline-block; margin-top: 12px; padding: 12px 24px; border-radius: 8px; color: #fff; background: #2153c0; font-weight: 600; text-decoration: none; }
</style>
</head>
<body>
<main>
<h1>This page has been removed</h1>
<p>The link you followed is no longer available.</p>
<a href="/">Go to homepage</a>
</main>
</body>
</html>
`;

export function onRequest({ request, next }) {
  if (new URL(request.url).searchParams.has("l")) {
    return new Response(request.method === "HEAD" ? null : GONE_PAGE, {
      status: 410,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
  return next();
}
