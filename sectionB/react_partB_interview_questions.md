# React Interview Questions (Part B)

## Section 1: Introduction to React

1.  What is React and why was it created by Facebook?
2.  How does React compare to other frameworks like Angular and Vue?
3.  What are the key advantages of using React in production
    applications?
4.  Explain the difference between Create React App and Vite. Why is
    Vite now recommended?
5.  What does the typical React project structure contain and why?

------------------------------------------------------------------------

## Section 2: JSX

6.  What is JSX? Is it HTML or JavaScript?
7.  Why can't browsers understand JSX directly?
8.  What is the difference between JSX expressions and JSX statements?
9.  Write JSX code to display a user's profile with conditional styling.
10. What JSX attributes are different from HTML attributes?
11. Can you return multiple elements from a component without wrapping
    them? How?
12. How do you add comments in JSX?
13. What happens when you write this JSX: `<img src={imageUrl} />`?
    Explain the transpilation.

------------------------------------------------------------------------

## Section 3: Components

14. What is the difference between Functional Components and Class
    Components?
15. What are the naming conventions for React components?
16. Write a functional component that receives `name` and `age` as props
    and displays them.
17. Can a component return `null`? What happens when it does?
18. What is component composition and why is it important?
19. How many components should you create in a single file?
20. What is the purpose of `default export` vs `named export` for
    components?

------------------------------------------------------------------------

## Section 4: Props

21. What are props in React? Can they be modified by the child
    component?
22. How do you pass props from a parent to a child component? Provide a
    code example.
23. What is prop destructuring? Why is it beneficial?
24. How do you pass a function as a prop? Provide a practical example.
25. What is the `children` prop? How is it different from other props?
26. What are default props? How do you set them in functional
    components?
27. Can you pass JSX elements as props? Show an example.

------------------------------------------------------------------------

## Section 5: State Management

28. What is state in React? How is it different from regular JavaScript
    variables?
29. What is the `useState` hook? Explain its syntax and return values.
30. Why can't we directly mutate state in React?
31. How do you update an object stored in state? Provide code example.
32. How do you update an array stored in state? Show add, remove, and
    update operations.
33. What is the functional form of `setState`? When should you use it?
34. Can you call `useState` conditionally or inside loops? Why or why
    not?
35. What happens when you call the state setter function? Is it
    synchronous or asynchronous?
36. How do you initialize state with a complex computation?
37. Write a counter component with increment, decrement, and reset
    functionality.

------------------------------------------------------------------------

## Section 6: State vs Props

38. What are the key differences between state and props?
39. Can props change? Under what circumstances?
40. When should you use state vs props?
41. Can you convert props to state? Should you?
42. How do you lift state up? Why would you do it?

------------------------------------------------------------------------

## Section 7: Conditional Rendering

43. What are the different ways to implement conditional rendering in
    React?
44. Write code demonstrating ternary operator for conditional rendering.
45. When should you use `&&` operator vs ternary operator for
    conditional rendering?
46. What is the switch case pattern for conditional rendering? Provide
    example.
47. How do you render nothing in React?
48. What are the performance considerations with conditional rendering?

------------------------------------------------------------------------

## Section 8: Lists and Keys

49. Why are keys important when rendering lists in React?
50. What makes a good key? What should you avoid?
51. When is it acceptable to use array index as a key?
52. What happens if you don't provide keys in a list?
53. Write code for rendering a nested list structure with proper keys.
54. Can keys be non-unique? What if two items have the same key?

------------------------------------------------------------------------

## Section 9: Fragments

55. What are React Fragments and why are they needed?
56. What is the difference between `<React.Fragment>` and `<>` syntax?
57. When would you use a Fragment over a div wrapper?

------------------------------------------------------------------------

## Section 10: Event Handling

58. How is event handling different in React compared to vanilla
    JavaScript?
59. What are Synthetic Events in React?
60. How do you pass parameters to event handlers?
61. What is event bubbling and event delegation in React?
62. Write code for a controlled form component with multiple input
    fields.
63. What is the difference between `onClick={handleClick}` and
    `onClick={handleClick()}`?
