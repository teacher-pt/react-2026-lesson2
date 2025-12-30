# Lesson 2 — State (React)

This repository is a small Vite + React project used for the Lesson 2 demonstration of component state.

## Overview

-   **Goal:** Explain how state works in React components and show small examples from this repo.
-   **Files to inspect:** [src/App.jsx](src/App.jsx), [src/Zoo.jsx](src/Zoo.jsx), [src/Message.jsx](src/Message.jsx), [src/var-demo.js](src/var-demo.js)

## What is State?

State represents data that changes over time within a component. In React function components, state is most commonly managed with the `useState` hook. State changes cause React to re-render the component so the UI stays in sync with the data.

## Common Patterns

-   use `useState` to store local component data.
-   lift state up to a common parent to share data between siblings.
-   keep state minimal — derive values where possible instead of storing duplicates.

## Example: Basic `useState`

In a functional component:

```jsx
import { useState } from 'react';

function Counter() {
	return (
		<div>
			<p>Count: {count}</p>
			<button onClick={() => setCount(c => c + 1)}>Increment</button>
		</div>
	);
}
```

See similar examples in [src/App.jsx](src/App.jsx) and [src/Zoo.jsx](src/Zoo.jsx).

## Lifting State Up

When two or more components need to share state, move the state to their nearest common ancestor and pass it down via props. This keeps the single source of truth in one place.

## This Repo: How the Lessons Map to Code

-   `src/var-demo.js`: shows JavaScript variable behavior (imperative vs reactive).
-   `src/Message.jsx`: small presentational component used by `App.jsx`.
-   `src/Zoo.jsx`: demonstrates passing props and managing local state.
-   `src/App.jsx`: entry playground tying components together and showing state updates.

## Run locally

Install dependencies and start the dev server (Vite):

```bash
npm install
npm run dev
```

Open the dev server URL shown in the terminal (usually `http://localhost:5173`).

## Resources

-   **React Docs — State and Lifecycle:** https://react.dev/learn/state
-   **React Docs — Hooks: `useState`**: https://react.dev/reference/react/useState
-   **Lifting State Up (React tutorial):** https://reactjs.org/docs/lifting-state-up.html


## License & Contact

This lesson content is for classroom/demo purposes. If you want changes or extra examples, open an issue or ask your instructor.