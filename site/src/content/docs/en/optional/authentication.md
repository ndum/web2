---
title: Authentication
description: Signing in with a session in a cookie, what the SPA needs to know about it, what the server has to check, and when an identity provider pays off.
sidebar:
  order: 4
---

Authentication answers the question of who is sending a request to the server. The course API from part 7 fakes a sign-in with just the member number and no password. Even so, it follows the same flow as a real sign-in. The server checks the details, starts a session and gives the browser a cookie. The browser sends that cookie along with every later request, so the server knows who is asking.

## In your project

A sign-in moves your project up under external interfaces and under navigation and workflows in the [project assignment](../../project/assignment/). It pays off as soon as some data belongs only to signed-in people, such as their own entries or an area for a team. The sign-in itself belongs in the backend. An SPA alone can't sign anyone in securely, because people can read and change everything that runs in their own browser. Never store passwords in plain text, only as a hash made with a method such as Argon2id, as OWASP [recommends](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). For a project, an identity provider is often the safer route. An identity provider is a service that runs accounts and sign-in for other apps, so your app never has to store passwords.

## A small example

The course API starts a session with `POST /session` and sets a cookie. `HttpOnly` keeps JavaScript away from the cookie, including code that someone smuggles into the page through a vulnerability. `SameSite=Strict` stops the browser from sending the cookie along with requests that other websites start.

::code{file="api/src/app.js" lines="12-14"}

::code{file="api/src/app.js" lines="102-125"}

The SPA never sees the session itself. It only keeps track of who is signed in. After a reload, the auth store of the running case app asks the API once with `GET /session` whom the cookie belongs to.

::code{file="case/08-architecture/{lang}/src/features/auth/authStore.js" lines="6-37"}

The router guard sends people without a team account to the sign-in page and brings them back afterwards. All it does is keep the interface consistent.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="38-46"}

Protecting the data is the server's job. OWASP's Authorization Cheat Sheet calls for checking every request on the server and never relying on checks in the browser. The course API therefore looks up the session behind the cookie on every request. Without a session it answers with 401, and when anyone outside the team tries to record a return, the answer is 403.

::code{file="api/src/app.js" lines="76-80"}

::code{file="api/src/app.js" lines="91-100"}

Real sign-ins often run through an identity provider with OAuth 2.0 and OpenID Connect. After the sign-in, the provider issues tokens. A token is a string that the app uses to call an API on the person's behalf, and anyone who holds it can use it like a key. OpenID Connect is a layer on top of OAuth that adds a token of its own recording who signed in.

For SPAs, RFC 10017 from August 2026 describes three patterns, ranked by how secure they are. The most secure is a backend for frontend, a server that belongs to the app, holds the tokens, gives the SPA only a session in a cookie and forwards the SPA's calls to the API. The SPA never gets to see a token. An SPA that fetches the tokens itself must use PKCE as defined in [RFC 7636](https://www.rfc-editor.org/rfc/rfc7636), short for Proof Key for Code Exchange. Before the sign-in, the SPA creates a secret random value and sends the provider only its hash. It reveals the value itself only when it trades the sign-in code for the tokens, so anyone who intercepts the code along the way can't redeem it.

A session ID or a token [never belongs in browser storage](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html#local-storage) such as `localStorage` or `sessionStorage`, because any script on the page can read it there.

A site is broader than an origin. It takes in every address with the same scheme and the same [registrable domain](https://developer.mozilla.org/en-US/docs/Glossary/Site), such as `https://app.example.com` and `https://api.example.com`, whatever the port. On `github.io`, each subdomain like `name.github.io` counts as a site of its own, because `github.io` is on the Public Suffix List, the list of domains under which different owners get addresses of their own. If the SPA and the API live on different sites, say the SPA on `name.github.io` and the API with another provider, the browser won't send a cookie marked `SameSite=Strict` or `Lax`. The cookie then needs `SameSite=None` and `Secure`, and the API needs protection against [cross-site request forgery](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), that is, against requests that another site fires off in the name of the signed-in person.

Safari, however, blocks such cookies [by default](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/). Run the SPA and the API under the same site, or route the requests to the API through a server of your own.

## Official links

- [OWASP, Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP, Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [RFC 10017, OAuth 2.0 for Browser-Based Applications](https://datatracker.ietf.org/doc/rfc10017/)
- [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
- [MDN, Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
