import { createApp } from 'vue'

// Runs a composable inside a small app, because inject and the hooks of the lifecycle only work
// while Vue sets up a component. The provides reach the app before it mounts, so inject finds them,
// and app.unmount() runs the cleanup of the composable.
export function withSetup(composable, provides = {}) {
  let result
  const app = createApp({
    setup() {
      result = composable()
      // A render function that draws nothing, so Vue does not miss a template
      return () => {}
    },
  })
  for (const key of Reflect.ownKeys(provides)) app.provide(key, provides[key])
  app.mount(document.createElement('div'))
  return [result, app]
}
