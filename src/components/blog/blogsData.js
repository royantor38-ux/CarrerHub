export const blogs = [
  {
    id: 1,
    title: "What is React Router?",
    image: "/image/React Router.png",
    description: `React Router is a library that provides routing capabilities for React applications.
Routing means handling navigation between different views.
React Router is the standard routing library for React applications. It enables you to:

- Create multiple pages in your single-page application
- Handle URL parameters and query strings
- Manage browser history and navigation
- Create nested routes and layouts
- Implement protected routes for authentication
- Without a router, your React application would be limited to a single page with no way to navigate between different views.`
  },
  {
    id: 2,
    title: "Difference Between useState and useEffect:",
    image: "/image/usestate vs useeffect.png",
    description: `useState:Track and update data local to the component. An array: [currentState, updateFunction]. Synchronously during the component render phase. Yes, calling the updater function forces a re-render. Form inputs, theme toggles, open/closed modal states. 
    
    useEffect: Handle side effects outside React's render loop. Nothing, or an optional cleanup function. Asynchronously after the browser paints the UI. No, unless you manually call a state updater inside it. API data fetching, timers, manual DOM updates, event listeners.`
  },
  {
    id: 3,
    title: "What is Custom Hook in React?",
    image: "/image/Hooks.png",
    description: "Custom hooks in React are reusable JavaScript functions that encapsulate stateful logic so you can share it across multiple components."
  },
  {
    id: 4,
    title: "What is useLoaderData?",
    image: "/image/userLoaderData.png",
    description: "The useLoaderData hook returns the loader data from the closest RouteMatch in the component tree."
  }
];