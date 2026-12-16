---
title: Forms
description: Binding every kind of field with v-model, using modifiers, sending forms with submit.prevent and checking input with clear messages.
sidebar:
  order: 5
---

:::assignment
The reservation is what the board has been waiting for most.

> As a member, I want to reserve a thing for a period of time, so that it is ready when I pick it up.

The acceptance criteria are:

1. The form asks for the member number, the first day and the last day.
2. Things can only be picked up and brought back on a Wednesday or a Saturday, and a loan lasts at most seven days.
3. An error appears next to its field as soon as someone leaves the field or sends the form, and a screen reader reads it out once the focus is in the field.
4. After sending, the app sums up the request.
:::

:::goals
After this chapter you can

- bind every kind of field to the state with `v-model`,
- use the modifiers `.trim`, `.number` and `.lazy`,
- send a form with `@submit.prevent`,
- check input with a computed object of errors,
- show error messages so that everyone notices them.
:::

## v-model

In the [last chapter](../reactive-state/), `v-model` connected the search field to a ref. On a text field it is shorthand for two bindings you already know, so these two lines do the same thing.

```vue
<input :value="query" @input="query = $event.target.value">
<input v-model="query">
```

`:value` writes the value of the ref into the field, and `@input` writes the field's value into the ref on every input. Depending on the kind of field, Vue picks the right property and event. For checkboxes and radio buttons it binds `checked` and listens to `change`, and for a select it binds `value` and listens to `change`.

The ref decides the initial value, and `v-model` ignores a `value`, `checked` or `selected` attribute in the HTML.

## Every kind of field

The example shows all the usual fields and, below them, the values that arrive in the refs. First work out the type of each value, then change the fields in the playground.

::playground{dir="examples/03-vue/form-fields"}

| Field | Value in the ref | Example |
|---|---|---|
| text field, text area | the text | `'Battery missing'` |
| number field with `type="number"` | a number, or an empty string for an empty field | `3` |
| date field | a string with year, month and day, or an empty string | `'2026-11-18'` |
| select | the value of the selected option, or its text if it has no `value` attribute | `'Garden'` |
| single checkbox | `true` or `false` | `true` |
| several checkboxes bound to the same array | the values of the checked boxes, in the order they were clicked | `['Drill bit set', 'Battery']` |
| radio buttons bound to the same ref | the value of the selected button | `'Saturday'` |

A number field delivers a number because Vue applies the modifier `.number` from the next section to it automatically. A date field, by contrast, always delivers a string, even though the string describes a date.

Every field needs a label. `<label for="days">` belongs to the field with the id `days`, a click on it moves the focus into the field, and a screen reader reads the label out. Radio buttons and checkboxes that belong together are grouped by a `<fieldset>` with a `<legend>`.

## Modifiers

Three modifiers change what `v-model` writes into the ref. `.trim` removes spaces at the start and end. `.number` converts the input into a number [with `parseFloat`](https://vuejs.org/guide/essentials/forms.html#number) and keeps the text if it doesn't start with a number. `.lazy` writes only on the `change` event, which a text field fires when someone leaves it, and not on every character.

::playground{dir="examples/03-vue/modifiers"}

## Sending a form

Fields belong in a `<form>` element with a `<button type="submit">`. Then the Enter key in a field sends the form too, as people expect. Left to itself, the browser sends the form to the server and reloads the page, and the whole state of the app is gone. `@submit.prevent="submit"` stops that and calls the function `submit` instead.

## Checking input

The check belongs in a computed value. It returns an object with a message for every field where something is wrong, and an empty object means the form is valid. Because `computed` recalculates by itself, the messages always match the current input.

::playground{dir="examples/03-vue/suggestion-form"}

Someone filling in a field for the first time shouldn't see an error after the first letter. The example therefore separates two questions. `errors` says what is wrong with the input, and from the moment the form opens it holds a message for every empty field. `shownErrors` says which of these messages may already appear, and the template shows only those.

Two refs keep track of what has happened so far. `touched` is an object with an entry for every field someone has left, because the `blur` event of a field sets its entry to `true`. `submitted` turns `true` on the first attempt to send. The computed value `shownErrors` goes through the messages in `errors` and keeps a message only if its field was left or the form was sent. After a valid suggestion, `submit` resets both, so the empty form shows no messages. After each step in the example, the two refs hold these values.

| Moment | `touched` | `submitted` | Messages in `shownErrors` |
|---|---|---|---|
| form opened | `{}` | `false` | none |
| name left empty | `{ name: true }` | `false` | name |
| form sent | `{ name: true }` | `true` | name, category, deposit |
| sent with valid input | `{}` | `false` | none, the form is empty again |

So that everyone notices the messages, they appear as text next to the field and not only as a red color. `aria-describedby` connects the field with the element of its message, and a screen reader then reads the message together with the label. `aria-invalid="true"` says that the input isn't valid. The confirmation sits in an element with `role="status"`, and a screen reader reads out new text there by itself, provided the element was already on the page.

The attribute `novalidate` on the form turns off the browser's own messages. They look different in every browser and appear in the browser's language rather than the app's. Attributes such as `min` and `max` are still worth adding. The arrows of a number field stay within the allowed range, and the calendar of a date field doesn't offer days outside it. People can still type any value, though, and with `novalidate` the browser won't stop the form, so the check in `errors` remains necessary.

Comparing two dates takes no arithmetic. Strings such as `2026-11-18` can be compared directly, because the order of their characters matches the order of the days. `new Date('2026-11-18').getUTCDay()` returns the weekday, 0 for Sunday up to 6 for Saturday. JavaScript reads a date without a time as midnight in UTC, as you know from the [JS workshop](../../js/formatting/), so you need `getUTCDay` and not `getDay`.

## In code

With the example on the suggestion you predict when a message appears and what the browser does on its own without `.prevent` and without `novalidate`. The last question belongs to the example with the modifiers.

1. What appears if you click "Suggest" right away? And what if you enter a name and leave the field with the Tab key?
2. Enter 85 as the deposit and leave the field. Which message appears, and which attributes does the field have afterwards? Check with the browser's developer tools.
3. Remove `.prevent` and send the form with valid values. What happens to the preview, and why?
4. Remove `novalidate` and add the attribute `required` to the name. What does the browser show when you send the form with an empty name?
5. In the example with the modifiers, type "Battery" into the field "Note with .lazy". What does the line below show before and after you leave the field? And what arrives if you type "3 days" into the field with `.number`?

:::solution[Answers]
1. Without any input, all three messages appear, because `submit` sets `submitted` to `true`. If you enter a name and leave the field, no message appears. `touched.name` is now `true`, but the name is valid, and nobody has left the other fields yet.
2. "The deposit is between 10 and 80 francs." The field gets `aria-invalid="true"` and `aria-describedby="deposit-error"`, the id of the message.
3. The browser sends the form itself and loads a new page in the preview. The state of the app is gone, the thank-you included, because without `.prevent` nothing calls `preventDefault()`.
4. The browser shows its own message at the name, in its own language, and doesn't send the form. The `submit` event never fires, so `submit` doesn't run and the app's messages don't appear.
5. While you type, the line keeps showing `""`, and only after you leave the field does it say `"Battery"`, because `.lazy` writes on the `change` event. With "3 days" the number 3 arrives, because `.number` reads the number at the start of the text. The text stays a string only if it doesn't start with a number at all, as in "three".
:::

## Exercises

In the exercises you build the reservation request on the page of the drill, in the project `exercises/03-vue/forms/en` of the course repo. Copy the folder, install the packages and run the tests.

```bash
npm install
npm test
```

The tests run as if today were Monday, November 2, 2026. The file `src/dates.js` provides three helpers, `today()` for today's date, `daysBetween(from, to)` for the number of days between two dates and `formatDate(date)` for display.

::::exercise[Getting started]
Bind the three fields with `v-model` to the refs `member`, `from` and `to`, the member number with `.trim`. Sending the form doesn't reload the page. Instead, an element `<p class="summary" role="status">` shows the summary, for example "Reservation request from M-117 for Drill from 11/18/2026 to 11/21/2026 recorded.".

:::solution[Solution]
The fields get `v-model.trim="member"`, `v-model="from"` and `v-model="to"`, and the form calls `submit` when it is sent.

```vue
<form class="fields" @submit.prevent="submit">
```

```js
const summary = ref('')

function submit() {
  summary.value = `Reservation request from ${member.value} for ${item.name} from ${formatDate(from.value)} to ${formatDate(to.value)} recorded.`
}
```

`summary` is a ref that starts as an empty string, so the status element is on the page from the start, and a screen reader reads out the new text. The checkbox is needed only in the next exercise.
:::
::::

::::exercise[Going further]
Check the input by these rules and show each message in an element with the id `member-error`, `from-error`, `to-error` or `rules-error` and the class `error`. The field then gets `aria-invalid="true"` and `aria-describedby` with the id of its message. For the last rule, bind the checkbox to a ref `rulesRead` with `v-model`. The messages appear as soon as someone sends the form, and only a valid form produces a summary.

| Field | Rule | Message |
|---|---|---|
| Member number | "M-" and three digits | The member number looks like M-117. |
| First day | not empty | Choose the first day. |
| First day | not before today | The first day is in the past. |
| Last day | not empty | Choose the last day. |
| Last day | not before the first day | The last day is before the first. |
| Last day | at most seven days after the first | A loan lasts at most seven days. |
| Loan rules | checked | Confirm that you have read the loan rules. |

:::solution[Solution]
The check lives in a computed value, and `submit` stops as long as it holds a message.

```js
const rulesRead = ref(false)
const submitted = ref(false)

// One message per field with a problem, an empty object means the request is valid
const errors = computed(() => {
  const result = {}
  if (!/^M-\d{3}$/.test(member.value)) {
    result.member = 'The member number looks like M-117.'
  }
  if (from.value === '') {
    result.from = 'Choose the first day.'
  } else if (from.value < today()) {
    result.from = 'The first day is in the past.'
  }
  if (to.value === '') {
    result.to = 'Choose the last day.'
  } else if (from.value !== '' && to.value < from.value) {
    result.to = 'The last day is before the first.'
  } else if (from.value !== '' && daysBetween(from.value, to.value) > 7) {
    result.to = 'A loan lasts at most seven days.'
  }
  if (!rulesRead.value) {
    result.rules = 'Confirm that you have read the loan rules.'
  }
  return result
})

function submit() {
  submitted.value = true
  if (Object.keys(errors.value).length > 0) return
  summary.value = `Reservation request from ${member.value} for ${item.name} from ${formatDate(from.value)} to ${formatDate(to.value)} recorded.`
}
```

A field and its message are connected through the id, and the date fields get the same attributes with `from` and `to`.

```vue
<input
  id="member"
  v-model.trim="member"
  :aria-invalid="submitted && !!errors.member"
  :aria-describedby="submitted && errors.member ? 'member-error' : undefined"
>
<p v-if="submitted && errors.member" id="member-error" class="error">{{ errors.member }}</p>

<label>
  <input
    id="rules"
    v-model="rulesRead"
    type="checkbox"
    :aria-invalid="submitted && !!errors.rules"
    :aria-describedby="submitted && errors.rules ? 'rules-error' : undefined"
  >
  I have read the loan rules.
</label>
<p v-if="submitted && errors.rules" id="rules-error" class="error">{{ errors.rules }}</p>
```

`/^M-\d{3}$/` requires exactly "M-" followed by three digits, with `^` and `$` marking the start and the end of the text. `v-model` binds the checkbox to `true` or `false`, so the rule only needs to check `!rulesRead.value`. `novalidate` on the form turns off the browser's messages, so that only the app's messages appear.
:::
::::

::::exercise[Challenge]
Things can only be picked up and brought back on opening days. Add the message "You can pick things up on Wednesday or Saturday." for the first day and "You can bring things back on Wednesday or Saturday." for the last day. On top of that, the message for a field should appear as soon as someone leaves the field. `new Date(date).getUTCDay()` returns 3 for Wednesday and 6 for Saturday.

:::solution[Solution]
::code{file="exercises/03-vue/forms/solution/{lang}/src/App.vue"}

`isOpeningDay` checks the weekday, and that check comes last each time, so the more important message appears first. `@blur` records the field that was left in `touched`, the checkbox included, and the fields now show `shownErrors` instead of `submitted && errors`. Saturday to Saturday is seven days, the longest loan the rules allow.
:::
::::

## Common mistakes

| Mistake | What helps |
|---|---|
| Sending reloads the page, and all input is gone. | Put `@submit.prevent` on the form. |
| `value="3"` in the HTML doesn't appear in the field. | `v-model` ignores the attribute. Set the initial value in the ref, `ref(3)`. |
| A text field for numbers delivers `'3'` instead of `3`, and `days + 1` gives `'31'`. | Use `v-model.number` or `type="number"`, and Vue converts the value. |
| `<textarea>{{ note }}</textarea>` doesn't keep field and ref in step. | Bind text areas with `v-model` too, because interpolation doesn't work inside them. |
| The weekday is wrong in some time zones. | For dates without a time, use `getUTCDay` instead of `getDay`. |
| Errors show only as a red border or sit in the placeholder. | Show the message as text next to the field and connect it with `aria-describedby`. |
| An AI assistant suggests a validation library for a small form. | For a few fields, a computed object of errors is enough. Libraries pay off for many forms and nested ones. |

## Self-check

::::selfcheck
1. What is `v-model` shorthand for on a text field?
2. What do `.trim`, `.number` and `.lazy` do?
3. Why does the form need `@submit.prevent`?
4. How do you connect an error message to its field so that a screen reader reads it out?

:::solution[Answers]
1. For `:value="query"` together with `@input="query = $event.target.value"`.
2. `.trim` removes spaces at the edges, `.number` converts the input into a number, and `.lazy` writes only when someone leaves the field.
3. Without `.prevent` the browser sends the form and reloads the page, and the state of the app is lost.
4. The message gets an id, and the field refers to it with `aria-describedby`. `aria-invalid="true"` adds that the input isn't valid.
:::
::::

:::assignment
Looking through the code, the volunteer notices that catalog, search and form all sit in `App.vue`. So in part 4 the app gets split up, and before that you use the [competence grid](../competences/) to check whether you're ready for it.
:::
