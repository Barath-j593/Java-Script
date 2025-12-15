function f1() {
    console.log("Function f1 started");
}

function f2() {
    console.log("Function f2 started");
}

function f3() {
    console.log("Function f3 started");
}

f1();
f2();
f3();

/*In the above code, we have three functions f1, f2, and f3 that log messages to the console. When we call these functions one after the other, they execute synchronously, meaning each function waits for the previous one to complete before starting. The output will be:
Function f1 started
Function f2 started
Function f3 started
This demonstrates synchronous execution in JavaScript.*/

f1();
setTimeout(f2,2000); //asynchronous execution after 2 seconds
f3();

/*In the above code, we demonstrated asynchronous execution in JavaScript using setTimeout.
- We defined three functions: f1, f2, and f3.
- We called f1 and f3 synchronously, so they execute immediately in the order they are called.
- We used setTimeout to call f2 after a delay of 2000 milliseconds (2 seconds). This makes f2 execute asynchronously after the specified delay, allowing f3 to execute before f2 despite being called later in the code.*/

//call stack - the mechanism that keeps track of function calls in a program. It follows the Last In First Out (LIFO) principle, meaning the last function added to the stack is the first one to be executed. When a function is called, it is pushed onto the stack, and when it completes, it is popped off the stack. This helps manage the execution context and ensures that functions are executed in the correct order.

//event loop - a programming construct that waits for and dispatches events or messages in a program. It continuously checks the call stack and the task queue. If the call stack is empty, it takes the first event from the task queue and pushes it onto the call stack for execution. This allows asynchronous operations (like setTimeout, promises, etc.) to be handled efficiently without blocking the main thread, enabling non-blocking I/O operations in JavaScript.

//web api - a set of built-in functions and objects provided by the browser (or other environments like Node.js) that allow developers to perform various tasks, such as making network requests (fetch API), manipulating the DOM (Document Object Model), handling events, and more. These APIs are not part of the JavaScript language itself but are accessible through JavaScript code running in the browser or other environments. They enable developers to create rich, interactive web applications by leveraging the capabilities of the underlying platform.

//task queue - a data structure that holds tasks (callbacks) that are ready to be executed after the current execution context is completed. When an asynchronous operation (like setTimeout, promises, etc.) completes, its callback function is added to the task queue. The event loop continuously checks the call stack and the task queue. If the call stack is empty, it takes the first task from the task queue and pushes it onto the call stack for execution. This mechanism allows JavaScript to handle asynchronous operations without blocking the main thread.

//micro task queue - a specialized task queue that holds microtasks, which are tasks that need to be executed after the current execution context but before the next event loop iteration. Microtasks include promise callbacks (then, catch, finally) and mutation observer callbacks. The microtask queue has a higher priority than the regular task queue, meaning that when the call stack is empty, the event loop first processes all microtasks in the microtask queue before moving on to the regular task queue. This ensures that promise resolutions and other microtasks are handled promptly, allowing for more predictable and efficient asynchronous behavior in JavaScript.

//macro task queue - a task queue that holds macrotasks, which are tasks that are scheduled to be executed after the current execution context and all microtasks have been completed. Macrotasks include tasks like setTimeout, setInterval, I/O operations, and UI rendering. The macro task queue has a lower priority than the microtask queue, meaning that when the call stack is empty, the event loop first processes all microtasks in the microtask queue before moving on to the macrotask queue. This ensures that microtasks are handled promptly, while macrotasks are executed in a more controlled manner, allowing for efficient management of asynchronous operations in JavaScript.

/*In summary, the call stack manages function calls in a LIFO manner, the event loop coordinates the execution of synchronous and asynchronous code, web APIs provide additional functionalities beyond the core JavaScript language, and the task queue holds callbacks from completed asynchronous operations to be executed when the call stack is empty. Together, these components enable JavaScript to handle both synchronous and asynchronous operations efficiently.*/

//flow of asynchronous code execution:
//1. f1 is called and pushed onto the call stack, it executes and logs "Function f1 started", then it is popped off the stack.
//2. setTimeout is called with f2 and a delay of 2000ms. The setTimeout function is pushed onto the call stack, it sets a timer in the Web API environment, and then it is popped off the stack.
//3. f3 is called and pushed onto the call stack, it executes and logs "Function f3 started", then it is popped off the stack.
//4. After 2000ms, the timer set by setTimeout completes in the Web API environment, and the callback function f2 is added to the task queue.
//5. The event loop checks the call stack and finds it empty, so it takes f2 from the task queue and pushes it onto the call stack.
//6. f2 executes and logs "Function f2 started", then it is popped off the stack.


