---
title: Authentifizierung
description: Anmelden mit einer Sitzung im Cookie, was die SPA davon wissen muss, was der Server prüfen muss und wann sich ein Identitätsanbieter lohnt.
sidebar:
  order: 4
---

Authentifizierung beantwortet die Frage, wer eine Anfrage an den Server schickt. Die Kurs-API aus Teil 7 simuliert eine Anmeldung mit der Mitgliedernummer, ohne Passwort. Sie zeigt trotzdem den Ablauf, den auch eine echte Anmeldung hat. Der Server prüft die Angaben, startet eine Sitzung und gibt dem Browser ein Cookie mit. Bei jeder weiteren Anfrage schickt der Browser das Cookie mit, und der Server weiss, wer sie stellt.

## In deinem Projekt

Im [Projektauftrag](../../project/assignment/) hebt eine Anmeldung dein Projekt bei den externen Schnittstellen und bei Navigation und Abläufen. Sie lohnt sich, sobald bestimmte Daten nur angemeldeten Personen gehören, etwa eigene Einträge oder ein Bereich für ein Team. Die Anmeldung gehört ins Backend. Eine SPA allein kann niemanden sicher anmelden, denn alles, was im Browser läuft, kann die Person dort lesen und ändern. Passwörter speicherst du nie im Klartext, sondern nur als Hash mit einem Verfahren wie Argon2id, wie es OWASP [empfiehlt](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). Für ein Projekt ist ein Identitätsanbieter oft der sicherere Weg. Das ist ein Dienst, der Konten und Anmeldung für andere Apps übernimmt, sodass deine App keine Passwörter speichert.

## Ein kleines Beispiel

Die Kurs-API startet die Sitzung mit `POST /session` und setzt ein Cookie. `HttpOnly` hält das Cookie von JavaScript fern, also auch von Code, den jemand über eine Lücke in die Seite schmuggelt. `SameSite=Strict` verhindert, dass der Browser das Cookie bei Anfragen von anderen Websites mitschickt.

::code{file="api/src/app.js" lines="12-14"}

::code{file="api/src/app.js" lines="102-125"}

Die SPA kennt die Sitzung nicht, sie hält nur fest, wer angemeldet ist. Nach dem Neuladen fragt der Store der Fallbeispiel-App die API einmal mit `GET /session`, wer zum Cookie gehört.

::code{file="case/08-architecture/{lang}/src/features/auth/authStore.js" lines="6-37"}

Der Guard des Routers schickt Personen ohne Team-Konto zur Anmeldung und danach zurück. Er sorgt nur dafür, dass die Oberfläche passt.

::code{file="case/08-architecture/{lang}/src/router/index.js" lines="38-46"}

Schützen muss die Daten der Server. Das Authorization Cheat Sheet von OWASP verlangt, jede Anfrage auf dem Server zu prüfen und sich nie auf Prüfungen im Browser zu verlassen. Die Kurs-API sucht deshalb bei jeder Anfrage die Sitzung zum Cookie. Ohne Sitzung antwortet sie mit 401, und eine Rückgabe darf nur das Team erfassen, sonst kommt 403.

::code{file="api/src/app.js" lines="76-80"}

::code{file="api/src/app.js" lines="91-100"}

Echte Anmeldungen laufen oft über einen Identitätsanbieter mit OAuth 2.0 und OpenID Connect. Nach der Anmeldung stellt der Anbieter Tokens aus. Ein Token ist eine Zeichenfolge, mit der die App im Namen der Person eine API aufruft, und wer es besitzt, kann es benutzen wie einen Schlüssel. OpenID Connect ist eine Schicht über OAuth und hält in einem eigenen Token fest, wer sich angemeldet hat.

Für SPAs beschreibt RFC 10017 vom August 2026 drei Muster, geordnet nach ihrer Sicherheit. Am sichersten ist ein Backend for Frontend. Das ist ein eigener Server der App, der die Tokens hält, der SPA nur eine Sitzung im Cookie gibt und ihre Aufrufe an die API weiterreicht, so bekommt die SPA nie ein Token zu sehen. Holt die SPA die Tokens selbst, muss sie PKCE nach [RFC 7636](https://www.rfc-editor.org/rfc/rfc7636) verwenden, kurz für Proof Key for Code Exchange. Dabei erzeugt sie vor der Anmeldung einen geheimen Zufallswert und schickt dem Anbieter nur dessen Hash. Den Wert selbst legt sie erst vor, wenn sie den Code der Anmeldung gegen die Tokens tauscht, und wer den Code unterwegs abfängt, kann ihn ohne den Wert nicht einlösen.

Eine Session-ID oder ein Token gehört [nie in den Speicher des Browsers](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html#local-storage) wie `localStorage` oder `sessionStorage`, denn dort kann jedes Skript der Seite sie lesen.

Eine Site ist grösser als eine Origin. Zu ihr gehören alle Adressen mit demselben Schema und derselben [registrierbaren Domain](https://developer.mozilla.org/en-US/docs/Glossary/Site), etwa `https://app.example.com` und `https://api.example.com`, gleich welcher Port. Bei `github.io` ist jede Unterdomain wie `name.github.io` eine eigene Site, weil `github.io` auf der Public Suffix List steht, der Liste der Domains, unter denen verschiedene Besitzer eigene Adressen bekommen. Liegen SPA und API auf verschiedenen Sites, etwa die SPA auf `name.github.io` und die API bei einem anderen Anbieter, schickt der Browser ein Cookie mit `SameSite=Strict` oder `Lax` nicht mit. Das Cookie braucht dann `SameSite=None` und `Secure`, und die API einen Schutz gegen [Cross-Site Request Forgery](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), also gegen Anfragen, die eine fremde Seite im Namen der angemeldeten Person auslöst.

Safari sperrt solche Cookies aber [standardmässig](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/). Betreib SPA und API darum unter derselben Site oder leite die Anfragen an die API über einen eigenen Server.

## Offizielle Links

- [OWASP, Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP, Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [RFC 10017, OAuth 2.0 for Browser-Based Applications](https://datatracker.ietf.org/doc/rfc10017/)
- [OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)
- [MDN, Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
