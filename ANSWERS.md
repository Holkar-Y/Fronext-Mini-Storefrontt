# Assessment Answers – Fronext Mini Storefront

## Part C – React Concepts

### 1. What is the issue with using array indexes as keys in React lists?

Using array indexes as keys can cause rendering issues when items are added, removed, or reordered. React may associate the wrong component state with an item because the index changes.

It is better to use a unique and stable identifier, such as a product ID.

### 2. What is the difference between controlled and uncontrolled components?

A controlled component is managed by React state. Its value is controlled using state and updated through event handlers.

An uncontrolled component manages its own value through the DOM, usually accessed using a ref.

### 3. Why is the cleanup function used in useEffect?

The cleanup function is used to clean up side effects when a component unmounts or before an effect runs again.

For example, it can clear timers, remove event listeners, or abort an ongoing API request. This helps prevent memory leaks and unwanted updates.

### 4. What is the difference between props and state?

Props are data passed from a parent component to a child component. They are read-only inside the receiving component.

State is data managed within a component. When state changes, React re-renders the component.

### 5. Why should we avoid directly mutating state?

React relies on state updates to detect changes and trigger re-renders. Directly mutating state may not trigger the expected re-render and can cause unpredictable behavior.

We should create a new array or object using methods such as map, filter, or spread syntax.

### 6. Why should we handle loading and error states in API calls?

Loading states provide feedback while data is being fetched. Error states inform users when something goes wrong.

Handling these states improves the user experience and prevents the application from displaying confusing or incomplete content.

---

## Part D – Debugging Questions

### 1. Why can using array indexes as keys cause bugs?

When a list changes, indexes may shift. React can then reuse an existing component for a different item, potentially causing incorrect UI or state behavior.

Using stable unique IDs ensures React can correctly identify each item.

### 2. What happens if a variable used inside useEffect is missing from its dependency array?

The effect may use an outdated value because it does not run again when that variable changes.

For example, if a product slug is used inside an effect but is missing from the dependency array, the component may continue displaying data for the previous slug.

Including all relevant dependencies ensures the effect runs when required.

