// Scalable Analytics: cookieless daily totals. Generated from scalabledk/scalable.
(() => {
  const origins = new Set(["https://kayas.dk"]);
  if (
    !origins.has(location.origin) ||
    navigator.doNotTrack === "1" ||
    navigator.globalPrivacyControl ||
    navigator.webdriver
  ) {
    return;
  }

  function send(event, label) {
    const query = new URLSearchParams({ event, label });
    if (event === "view") {
      const pages = ["/"];
      query.set("page", pages.includes(location.pathname) ? location.pathname : "Other");
    }
    fetch("https://collect.analytics.tools.scalable.dk/event?" + query, {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }

  // Only the category leaves the browser, never the referring address.
  function source() {
    if (!document.referrer) {
      return "Direct";
    }
    const host = new URL(document.referrer).hostname;
    if (origins.has("https://" + host)) {
      return "Internal";
    }
    if (/(^|\.)google\.[a-z.]+$/.test(host)) {
      return "Google";
    }
    for (const name of ["Bing", "DuckDuckGo", "GitHub", "LinkedIn"]) {
      const domain = name.toLowerCase() + ".com";
      if (host === domain || host.endsWith("." + domain)) {
        return name;
      }
    }
    return "Other";
  }

  function view() {
    if (document.visibilityState !== "visible") {
      return;
    }
    document.removeEventListener("visibilitychange", view);
    send("view", source());
  }
  document.addEventListener("visibilitychange", view);
  view();
})();
