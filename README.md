# Vue Shop Composable Catalog (Demo)

This project is a Vue 3 + Vite demo focused on **Composition API architecture** at enterprise scale.
It uses a **composable-driven store** (module-scoped reactive state + explicit actions) and feature-specific
composables (filters, pagination, compare, view mode, recently viewed) to demonstrate how to build
large, complex frontends without a monolithic global store.

## Project overview (why this exists)

This codebase demonstrates how the Composition API can be used as a **modular state system**:
- **Shared state** lives in a single module (`useProductStore.ts`) with a readonly view and explicit actions.
- **Feature composables** layer on top of that shared state to model domain-specific behavior.
- **Components** remain presentational and consume composables instead of owning complex state.

This structure scales well for enterprise teams because responsibilities are **separated by feature**, not file type.
It keeps logic close to where it is used, avoids prop-drilling, and stays testable without over-centralizing state.

## Composition API structure

Key files:

- `src/composables/useProductStore.ts`
  - Single source of truth: product data + UI state.
  - Exposes **readonly state** + **explicit actions** only (clear boundary).
- `src/composables/useProductFilters.ts`
  - Derived selectors (categories, badges, price bounds, filtered/sorted results).
  - Mutations use store actions (no direct state mutation outside the store).
- `src/composables/useProductPagination.ts`
  - Page calculations, page size, ellipsis logic, and paginated list.
- `src/composables/useProductViewMode.ts`
  - Grid/list view state and toggling.
- `src/composables/useProductCompare.ts`
  - Compare list with a cap, used by cards + compare bar.
- `src/composables/useProductRecentlyViewed.ts`
  - Tracks recently viewed items across pages.
- `src/composables/useDebouncedRef.ts`
  - Debounce utility for search input without vendor dependencies.

These composables are intentionally small and focused so teams can extend them safely.

## Why this pattern works at scale

1) **Single source of truth**
   - Core state lives in one place and is mutated only through explicit actions.
   - Helps avoid accidental cross-feature mutations or race conditions.

2) **Feature boundaries**
   - Filters, pagination, compare, and view mode are separate modules.
   - Each feature is easier to reason about, review, and test.

3) **Composable reusability**
   - The same composables work in multiple routes (home, category, product).
   - Feature logic stays consistent across siblings and pages.

4) **Type-safe contracts**
   - State shapes and actions are typed; refactors are safer and faster.

5) **Testability**
   - You can unit-test a composable without rendering a UI.
   - Pages can be integration-tested because the state system is predictable.

## Extending the system (recommended patterns)

Add a new feature without touching existing components:
1) Add the state + actions in `useProductStore.ts`.
2) Create a feature composable that exposes derived data.
3) Consume the composable in a component or view.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
yarn
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

### Run Headed Component Tests with [Cypress Component Testing](https://on.cypress.io/component)

```sh
yarn test:unit:dev # or `yarn test:unit` for headless testing
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
yarn test:e2e:dev
```

This runs the end-to-end tests against the Vite development server.
It is much faster than the production build.

But it's still recommended to test the production build with `test:e2e` before deploying (e.g. in CI environments):

```sh
yarn build
yarn test:e2e
```

### Lint with [ESLint](https://eslint.org/)

```sh
yarn lint
```
