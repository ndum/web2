---
title: Several languages
description: Translating texts and formats with vue-i18n, switching languages while the app runs and telling the browser which language a page is in.
sidebar:
  order: 6
---

The course and the running case app come in German and English, and each language is a separate build. Many apps switch languages while they run instead, without reloading the page. They keep all their texts in an object sorted by language, and a function inserts each text by its key. For Vue, the library vue-i18n does this and also formats numbers and dates according to the rules of each language.

## In your project

The [project assignment](../../project/assignment/) mentions several languages as one example of an extended requirement. They're worth it when people who speak different languages use the app. Plan for them early, because every text in templates and messages has to go through a key from then on. The attribute `lang` on `<html>` has to match the language that's selected. Screen readers choose their pronunciation based on it, and WCAG requires it in success criterion 3.1.1.

## A small example

The example under `optional/i18n/en` shows four things from the catalog in German or English. `createI18n` receives the texts and formats for each language. `legacy: false` turns on the interface for the Composition API, since version 11 still defaults to the old one. A text with plural forms separates them with `|`, from none through one to many, and vue-i18n fills in `{count}` on its own.

::code{file="optional/i18n/{lang}/src/i18n.js"}

Inside the component, `useI18n` returns the functions `t` for texts, `n` for numbers and `d` for dates. `locale` is a ref that the select changes through `v-model`, and a `watchEffect` updates `lang` on `<html>` to match. The language names in the select are written in their own language, so each one carries its own `lang`, as success criterion 3.1.2 requires.

::code{file="optional/i18n/{lang}/src/App.vue"}

The names of the things come from the data and don't change when the language switches. An API delivers them per language, the way the course API does under `/api/de/items` and `/api/en/items` for the running case app. In tests, never compare formatted numbers with fixed strings. `Intl` puts a no-break space between the currency and the amount, and the thousands separator for `de-CH` looks different depending on how current the browser's locale data is.

## Official links

- [vue-i18n, Composition API](https://vue-i18n.intlify.dev/guide/advanced/composition.html)
- [vue-i18n, pluralization](https://vue-i18n.intlify.dev/guide/essentials/pluralization.html)
- [MDN, the attribute lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/lang)
- [WCAG 2.2, Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
