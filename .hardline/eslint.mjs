// Written by hardline (personal-mods/hardline). Rules made from prose; each one was proven
// against bad and good examples before it was added. Edit through hardline, or by hand.
const RULES = /* hardline:rules */ [
  {
    "id": "no-frontend-sleep",
    "selector": "CallExpression[callee.name=/^(sleep|delay)$/], CallExpression[callee.property.name=/^(sleep|delay)$/], NewExpression[callee.name='Promise'] CallExpression:matches([callee.name='setTimeout'], [callee.property.name='setTimeout'])",
    "message": "[hardline:no-frontend-sleep] Timed waits make code and tests flaky and slow; wait for the real event instead of sleeping. Await transitionend/animationend, a promise the component resolves, a DOM event, a MutationObserver, or a condition-based test wait.",
    "globs": [
      "src/**/*.{ts,tsx,js,jsx}"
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
