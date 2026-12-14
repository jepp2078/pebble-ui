# pebble-ui

A tiny UI kit: toasts and modals in plain TypeScript. All timing lives in CSS.

```ts
import { Toast, Modal } from 'pebble-ui';

new Toast({ message: 'Saved' }).show();
new Modal({ title: 'Delete file?', content: 'This cannot be undone.' }).open();
```

Include `src/styles.css` for the animations.

## Develop

```bash
npm ci
npm run lint
npm run typecheck
npm test
```
