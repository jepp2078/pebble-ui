// Written by hardline (personal-mods/hardline). Rules made from prose; each one was proven
// against bad and good examples before it was added. Edit through hardline, or by hand.
const RULES = /* hardline:rules */ [
  {
    "id": "no-timed-waits-in-frontend",
    "selector": "CallExpression[callee.name=/^(sleep|delay)$/], NewExpression[callee.name='Promise']:has(CallExpression:matches([callee.name='setTimeout'], [callee.property.name='setTimeout']))",
    "message": "[hardline:no-timed-waits-in-frontend] Timed waits (sleep/delay/setTimeout promises) are flaky and hide the real completion signal. Await the actual event instead: transitionend, animationend, a custom event, or a promise the component resolves.",
    "globs": [
      "src/**/*.{ts,tsx}"
    ],
    "severity": "error",
    "from": "from memory \"no-sleeps-in-frontend\""
  }
] /* /hardline:rules */
const make = (selector, message) => ({
  meta: { type: 'problem', schema: [] },
  create: ctx => ({ [selector]: node => ctx.report({ node, message }) }),
})
const plugin = { meta: { name: 'hardline' }, rules: Object.fromEntries(RULES.map(r => [r.id, make(r.selector, r.message)])) }
const groups = new Map()
for (const r of RULES) {
  const k = JSON.stringify(r.globs)
  if (!groups.has(k)) groups.set(k, { files: r.globs, plugins: { hardline: plugin }, rules: {} })
  groups.get(k).rules['hardline/' + r.id] = r.severity
}
export default [...groups.values()]
