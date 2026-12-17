// Cookieless visit statistics (kinlace/parent-recap-site#55): PostHog on EU servers,
// kept in memory only (no cookies, no local storage), no session recording,
// and clicks on links and buttons only, never what is typed into a field.
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset get_distinct_id".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
// Not counted: the deploy's headless render and local previews.
if (!navigator.webdriver && location.hostname.endsWith("parentrecap.com")) posthog.init("phc_pJrtLnKFj7rJJqrW4eeapaaNbMuWhjoZskwiHS5fJwDp", {
  api_host: "https://eu.i.posthog.com",
  persistence: "memory",
  person_profiles: "never",
  capture_pageview: true,
  capture_pageleave: false,
  autocapture: { dom_event_allowlist: ["click"], element_allowlist: ["a", "button"] },
  disable_session_recording: true,
  disable_surveys: true,
  advanced_disable_feature_flags: true,
});
