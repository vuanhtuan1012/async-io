# Async I/O  <!-- omit in toc -->

- [Terms](#terms)
- [Async I/O in Python with `asyncio` package](#async-io-in-python-with-asyncio-package)
- [Async I/O in Context](#async-io-in-context)
- [Async I/O in Javascript](#async-io-in-javascript)
  - [Arrow Function](#arrow-function)
  - [Promise](#promise)
  - [Async / Await](#async--await)
  - [Fetch API](#fetch-api)
- [Reference](#reference)

## Terms
- **Concurrency:** dealing with **multiple tasks at once,** but **not** neccessarily **executing** them **simultaneously.** Only **one task** executes at any instant, but **many tasks** make progress.
- **Parallelism:** tasks are **actually** running at the same time. Multiple tasks **literally executes** at the same instant.
- **Threading:**
  - A thread is a lightweight execution path inside a process. One process can have many threads.
  - Threads share memory, variables, and are cheap to create.
  - It's good for: network requests, waiting for files, or GUI applications.
- **Multiprocessing:**
  - Multi processes can truly run simultaneously.
  - Each process has its own memory, Python interpreter, and its own GIL (Global Interpreter Lock).
- **Concurrency vs. Parallelism:**
  - Cocurrency = only one task executes at a time, making progress together.
  - Parallelism = tasks execute simultaneously, executing together.
  - It's good for CPU-intensive work.
- **Threading vs. Multiprocessing:**

  | Threading      | Multiprocessing              |
  |----------------|------------------------------|
  | Same process   | Separate process             |
  | Share memory   | Separate memory              |
  | Lightweight    | More expensive               |
  | Limited by GIL | Not limited by GIL           |
  | Great for I/O  | Great for CPU-intensive work |
- Python standard library has offered longstanding support for these models through its `multiprocessing`, `concurrent.futures`, and `threading` packages.
- **Concurrency, Parallelism vs. Threading, Multiprocessing:**
  - **Concurrency, parallelism** are *concepts* while **threading, multiprocessing** are *implementation mechanisms.*
  - **Concurrency** and **parallelism** describe **what** we're trying to achieve.
  - **Threading** and **multiprocessing** describe **how** we implement those goals.

## Async I/O in Python with `asyncio` package
- The `asyncio` package is a library to write **concurrent code.**
- Async I/O is a **single-threaded, single process** technique that uses cooperative multitasking.
- At the heart of async I/O is the concept of a **coroutine**, which is **an object** that *can suspend its execution and resume it later.*
- Coroutine objects **result from** calling a coroutine function, also known as an *asynchronous function.* We **define** a coroutine object with the `async def` construct.

**Example:**

```python
import asyncio
import time
from pathlib import Path


async def count():
    """
    Counts one, two
    """
    print("One")
    await asyncio.sleep(1)
    print("Two")
    await asyncio.sleep(1)


async def do_three_counts():
    """
    Calls count 3 times
    """
    await asyncio.gather(count(), count(), count())


def main():
    """
    Main function
    """
    start = time.perf_counter()
    asyncio.run(do_three_counts())
    elapsed = time.perf_counter() - start
    filename = Path(__file__).name
    print(f"{filename} executed in {elapsed:0.2f} seconds.")


if __name__ == "__main__":
    main()
```
- The `async` keyword turns the `count()`, `do_three_count()` into **coroutine functions.**
- The `await` keyword **suspends the current coroutine,** letting the event loop **run other tasks** (in the loop), while functions `asyncio.sleep`, `asyncio.gather` represent **asynchronous operations whose results** will be returned later.
  - `await asyncio.sleep(1)`:
    - `asyncio.sleep` **schedules** a timer.
    - the coroutine **pauses.**
    - the event loop **continues** running other tasks in the loop.
    - after 1 seconds, the sleep operation **completes,** and the coroutine `count()` **becomes ready to resume** in the event loop.
    - the event loop **resumes** the coroutine **when** it next has an opportunity to run it.
  - `await asyncio.gather(...)`:
    - coroutines **are scheduled.**
    - the coroutine **pauses.**
    - the event loop **runs** all those tasks **concurrently.**
    - when they all finish, `gather` **returns** their results.
- The `asyncio.run()` **launches** the event loop **and executes** the coroutine `do_three_count()`.

**Notes:**
- The input of `asyncio.run` is a **coroutine.**
- A coroutine is only **defined by** `async def` syntax construct.

## Async I/O in Context
- Threading and async I/O are **both** used to **achieve concurrency,** but they do it in fundamentally different ways.
- Threading uses **multiple OS threads,** while async I/O runs on a **single thread.**
- A **thread** can be **interrupted almost anywhere.** The OS decides when interrupt a thread. That's called **preemptive scheduling.**
- With **async I/O,** switches happen only at `await`. That's called **cooperative scheduling.**
- Threads require stack, thread-local storage, OS resources, **making thousands of threads expensive** to create.
- **Async I/O is much lighter.** Coroutines are user-space constructs with minimal overhead, so creating thousands of them in an event loop is perfectly fine.
- **Race conditions** are **common in threading.** They are **less frequent** and **easier to reason** in **async I/O.**
- The biggest **reason not to use** async I/O **is** that `await` **only supports a specific** set of objects that define a particular set of methods.

## Async I/O in Javascript
- Javascript **is single-threaded** and **synchronous.**
- **Asynchronous** behavior **comes from** APIs provided by the browser or Node.js. These APIs **delegate work** to the runtime, such as the operating system or browser subsystem, **return immediately,** and **notify** the Javascript engine later via the event loop using **callback** or **Promises.**
- **Example:**
  ```js
  const DURATION = 2000; // 2 seconds
  function printAfterDelay(value) {
    const start = Date.now();
    while (Date.now() - start < DURATION) { }
    console.log(value);
  }
  ```
  - Synchronous code:

    ```js
    // synchronous
    console.log(1);
    console.log(2);
    printAfterDelay(3);
    console.log(4);
    console.log(5);

    // Output: 1 2 3 4 5
    ```
  - Asynchronous code:

    ```js
    // asynchronous
    console.log(1);
    console.log(2);
    setTimeout(() => console.log("3"), DURATION);
    console.log(4);
    console.log(5);

    // Output: 1 2 4 5 3
    ```
- A **callback function** is a function **passed as an argument** to another function so that the receiving function **can invoke it later.**

  The callback may be executed immediately (e.g., `Array.prototype.forEach`) or at a later time in response to an event or asynchronous operation (e.g., `setTimeout`, `fetch().then()`, or event listeners).
- A [Promise](#promise) is a Javascript object that represents the **eventual result** of an asynchronous operation. Think of it as **a placeholder** for a value that **isn't available yet.**

### Arrow Function
- An **arrow function** is a **shorter way to write a function** in Javascript. It was **introduced in ES6** (ECMAScript 2015) and is commonly used because it is **more concise** and handles `this` differently from regular functions.
- An arrow function:
  - **uses** the `=>` syntax.
  - is **shorter and easier** to read.
  - **implicitly returns** a value for single-expression functions.
  - does **not have its own** `this` or `arguments`.
  - is **ideal for callbacks** and functional programming patterns.
- **Example:**
  - Regular function:

    ```js
    function greet(name) {
      return `Hello ${name}`;
    }

    console.log(greet("John")); // Hello John
    ```
  - Arrow function:

    ```js
    const greet = (name) => {
      return `Hello ${name}`;
    }

    console.log(greet("John")); // Hello John
    ```
- **Arrow function syntax:**
  - **Implicitly returns** a value.

    ```js
    const greet = (name) => `Hello ${name}`;

    console.log(greet("John")); // Hello John
    ```
  - Brackets `{}` are optional for a **single statement.**

    ```js
    const greet = (name) => console.log(`Hello ${name}`);

    greet("John"); // Hello John
    ```
  - Parentheses `()` are optional for a **single parameter.**

    ```js
    const greet = name => `Hello ${name}`;

    console.log(greet("John")); // Hello John
    ```
  - Returned object is **wrapped in parentheses.**

    ```js
    const createUser = (name, age) => ({name, age});

    console.log(createUser("Alice", 25)); // { name: "Alice", age: 25 }
    ```
- Arrow functions do **not have their own** `this`. They use `this` value **from** the surrounding scope. *For example,*
  - Regular function:

    ```js
    const person = {
      name: "John",
      greet: function () { console.log(this.name); }
    };

    person.greet(); // John
    ```
  - Arrow function:

    ```js
    const person = {
      name: "John",
      greet: () => console.log(this.name)
    };

    person.greet(); // undefined
    ```
- **Common use cases:**
  - array `map()`

    ```js
    const userIds = [1, 2, 3];
    const doubled = userIds.map(num => num * 2);
    console.log(doubled); // [ 2, 4, 6 ]
    ```
  - array `filter()`

    ```js
    const userIds = [1, 2, 3];
    const even = userIds.filter(num => num % 2 === 0);
    console.log(even); // [ 2 ]
    ```
  - array `forEach()`

    ```js
    const userIds = [1, 2, 3];
    userIds.forEach(num => console.log(num)); // 1 2 3
    ```

### Promise
- A Promise is a Javascript object that represents the **eventual completion or failure** of an **asynchronous operation.** It starts in the **pending** state and eventually becomes either **fulfilled** with a value or **rejected** with an error.
- Promises let us register code **to run later** using `.then()`, `.catch()`, or `await()`, avoiding deeply nested callback code.
- **Promise states:** a Promise can be in one of three states:
  - `pending`: the operation is still running: `Promise { <pending> }`
  - `fulfilled`: it completed successfully: `Promise { <fulfilled>: Response }`
  - `rejected`: it failed: `Promise { <rejected>: Error }`
- **Why do we need Promises?**

  In many operations (like *fetching data from a server*, *reading files*, or *waiting for timers*, etc.) are asynchronous and **cannot complete immediately.** Instead of blocking the entire program while waiting, a `Promise` represents a **future value:** it's an object that says, "I'm working on it; when the result is ready, I'll let you know."

  Promises give us **a structured way** to:
    - **Avoid blocking the main thread** while waiting for slow operations (e.g., network requests).
    - **Attach callbacks** for success (`.then`) or failure (`.catch`) in a clean, predictable way.
    - **Chain asynchronous steps** without falling into "callback hell."
    - **Work with modern syntax** like `async/await`, which is built on top of Promises.
- **Using** `.then()`

  ```js
  fetch("/users")
    .then(response => response.json())
    .then(users => console.log(users))
    .catch(error => console.log(error.message));
  ```

  The **execution order:**
  - Start fetch.
  - Promise returned immediately `Promise { <pending> }`.
  - Continue executing other code.
  - Network finishes `Promise { <fulfilled> }`.
  - Run the first callback `response => response.json()`.
  - Promise returned immediately `Promise { <pending> }`.
  - Continue executing other code.
  - Network finishes `Promise { <fulfilled> }`.
  - Run the second callback `users => console.log(users)`.

  **Notice that:**
  - `fetch()` **only downloads** the HTTP response. It returns a `Response` object containing header, status, and the **body is still** just **a stream of bytes.**
  - `.json()` **reads and parses** the body as JSON. It returns a Promise.
- **Using** `await`: `await` provides a **cleaner way** to work with Promises. *For example,* the code below does the same thing with the previous code.

  ```js
  async function fetchUsers() {
    try {
      const response = await fetch("/users");
      const users = await response.json();
      console.log(users);
    } catch (error) {
      console.log(error.message);
    }
  }
  ```
- **Creating Promise**
  - **Syntax:**

    ```js
    new Promise((resolve, reject) => {
      // do asynchronous operations

      if (success) {
        resolve(value);
      } else {
        reject(Error(message));
      }
    });
    ```
  - `resolve` and `reject` are two functions provided to a Promise.
  - `resolve(value)` returns the `value` and marks the Promise as successful.
  - `reject(Error(message))` returns the `Error(message)` and marks the Promise as failed.
  - **Example:**

    ```js
    const fetchUser = userId => new Promise(
      (resolve, reject) => {
        if (userId === 1) {
          resolve({
            id: 1,
            username: "John Doe",
            email: "john.doe@example.com"
          });
        } else if (userId === 2) {
          resolve({
            id: 2,
            username: "Sky Walker",
            email: "sky.walker@example.com"
          });
        } else if (userId === 3) {
          resolve({
            id: 3,
            username: "Nova Coder",
            email: "nova.coder@example.com"
          });
        } else {
          reject(Error(`Not found user with id=${userId}!`));
        }
      }
    );
    ```
  - Using `.then()`

    ```js
    fetchUser(1)
      .then(data => console.log(data))
      .catch(error => console.log(`${error.name}: ${error.message}`));

    // { id: 1, username: 'John Doe', email: 'john.doe@example.com' }
    ```
  - Using `await`

    ```js
    async function getUser(userId) {
      try {
        const data = await fetchUser(userId);
        console.log(data);
      } catch (error) {
        console.log(`${error.name}: ${error.message}`);
      }
    }
    getUser(9999); // Error: Not found user with id=9999!
    ```
- **Chaining Promises:**
  - Chaining is achieved **using** the `.then()` method. The **value returned** from one `.then()` callback function is **passed as an argument** to the next `.then()`. *For example,*

    ```js
    // .then() methods return a value
    const getNumber = num => Promise.resolve(num);

    getNumber(5)
      .then(num => {
        console.log(`fetched value: ${num}`);
        return num + 2;
      })
      .then(num => {
        console.log(`value returned from first then: ${num}`);
        return num - 3;
      })
      .then(num => {
        console.log(`value returned from sencond then: ${num}`);
        num *= 4;
        console.log(`result: ${num}`);
      });

    /**
     * Output:
      fetched value: 5
      value returned from first then: 7
      value returned from sencond then: 4
      result: 16
     */
    ```
  - If a `.then()` callback **returns a value,** the next `.then()` is called with that value. However, if the previous `.then()` **returns a Promise,** the next `.then()` waits for it. That's how chaining multiple promises becomes possible. *For example,*

    ```js
    // .then() methods return a Promise
    fetchUser(1)
      .then(data => {
        console.log(data);
        return fetchUser(2);
      })
      .then(data => {
        console.log(data);
        return fetchUser(3);
      })
      .then(data => {
        console.log(data);
      });

    /**
     * Output:
      { id: 1, username: 'John Doe', email: 'john.doe@example.com' }
      { id: 2, username: 'Sky Walker', email: 'sky.walker@example.com' }
      { id: 3, username: 'Nova Coder', email: 'nova.coder@example.com' }
    */
    ```
  - When **one** Promise in the chain **fails,** the control jumps to **the nearest** `.catch()` method **down** the chain. This **prevents errors** from one operation **affecting** subsequent operations. *For example,*

    ```js
    // handle errors
    fetchUser(1)
      .then(data => {
        console.log(data);
        return fetchUser(9999);
      })
      .then(data => {
        console.log(data);
        return fetchUser(2);
      })
      .then(data => {
        console.log(data);
      })
      .catch(error => console.log(`${error.name}: ${error.message}`));

    /**
     * Output:
      { id: 1, username: 'John Doe', email: 'john.doe@example.com' }
      Error: Not found user with id=9999!
    */
    ```

### Async / Await
- `async`/`await` is Javascript **syntax** built on top of Promises that let we **write asynchronous code** in a way that **looks like synchronous code.** It does the **same thing** with `.then` but is generally **easier to** read and maintain. *For example:*

  ```js
  async function getUser(userId) {
    try {
      const user = await fetchUser(userId);
      console.log(user);
    } catch (error) {
      console.log(`${error.name}: ${error.message}`);
    }
  }

  getUser(1); // { id: 1, username: 'John Doe', email: 'john.doe@example.com' }
  getUser(9999); // Error: Not found user with id=9999!
  ```
- The `async` keyword **is placed before** a function, **marks** a function as asynchronous and **ensures** that the function **always return a Promise.** *For example:* the two functions `sayHello` and `greet` below are equivalent.

  ```js
  async function sayHello() {
    return "Hello";
  }
  console.log(sayHello()); // Promise { 'Hello' }

  const greet = () => Promise.resolve("Hello");
  console.log(greet()); // Promise { 'Hello' }
  ```
- The `await` keyword can **only be used inside** an `async` function. It tells Javascript to **pause this async function until** this Promise settles, **then** continue with its result. *For example,* in the code snippet below, **only** the `getUserId1` function **pauses,** the code outside **keeps running.**
  ```js
  async function getUserId1() {
    console.log("Start fetching user.");
    const user = await fetchUser(1);
    console.log(user);
    console.log("End fetching user.");
  }
  getUserId1();
  console.log("Code outside async function.");

  /**
   * Output:
    Start fetching user.
    Code outside async function.
    { id: 1, username: 'John Doe', email: 'john.doe@example.com' }
    End fetching user.
   */
  ```
- To **handle errors,** we use the standard `try...catch` block. *For example:*

  ```js
  async function getUser(userId) {
    try { // fetch a user
      const user = await fetchUser(userId);
      console.log(user);
    } catch (error) { // handle all errors
      console.log(`${error.name}: ${error.message}`);
    }
  }
  ```

### Fetch API
- Fetch API `fetch()` is a **built-in** Javascript API for **making HTTP requests** (such as `GET`, `POST`, `PUT`, `DELETE`) to a server. *For example:*

  ```js
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  ```
- Javascript **doesn't perform** the **network request** itself. The browser or [Nodejs](https://nodejs.org/en) does.
- `fetch()` **returns a Promise** that **resolves to** a `Response` object. *For example:*
  ```js
  console.log(response);

  /**
   * Output:
    Response {
      status: 200,
      statusText: 'OK',
      headers: Headers {
        date: 'Sat, 01 Aug 2026 16:37:04 GMT',
        'content-type': 'application/json; charset=utf-8',
        'content-length': '1847',
        connection: 'keep-alive',
        'access-control-allow-credentials': 'true',
        'cache-control': 'max-age=43200',
        'content-encoding': 'gzip',
        etag: 'W/"160d-1eMSsxeJRfnVLRBmYJSbCiJZ1qQ"',
        expires: '-1',
        nel: '{"report_to":"heroku-nel","response_headers":["Via"],"max_age":3600,"success_fraction":0.01,"failure_fraction":0.1}',
        pragma: 'no-cache',
        'report-to': '{"group":"heroku-nel","endpoints":[{"url":"https://nel.heroku.com/reports?s=7%2F75m7Mn1YENeG4Pa8iGdVmeD2ufYv8uAOYOcMd1Z30%3D\\u0026sid=e11707d5-02a7-43ef-b45e-2cf4d2036f7d\\u0026ts=1785194659"}],"max_age":3600}',
        'reporting-endpoints': 'heroku-nel="https://nel.heroku.com/reports?s=7%2F75m7Mn1YENeG4Pa8iGdVmeD2ufYv8uAOYOcMd1Z30%3D&sid=e11707d5-02a7-43ef-b45e-2cf4d2036f7d&ts=1785194659"',
        server: 'cloudflare',
        vary: 'Origin, Accept-Encoding',
        via: '2.0 heroku-router',
        'x-content-type-options': 'nosniff',
        'x-powered-by': 'Express',
        'x-ratelimit-limit': '1000',
        'x-ratelimit-remaining': '999',
        'x-ratelimit-reset': '1785194663',
        age: '4353',
        'accept-ranges': 'bytes',
        'cf-cache-status': 'HIT',
        'cf-ray': 'a24643eeef026ec0-CDG',
        'alt-svc': 'h3=":443"; ma=86400'
      },
      body: ReadableStream { locked: false, state: 'readable', supportsBYOB: true },
      bodyUsed: false,
      ok: true,
      redirected: false,
      type: 'basic',
      url: 'https://jsonplaceholder.typicode.com/users'
    }
   */
  ```
- The response **body hasn't been parsed** yet. It can be read asynchronously using methods such as `.json()`, `.text()`, or `.blob()`. *For example:*
  ```js
  const users = await response.json();
  ```
- `fetch()` **only throws network errors** like no internet connection, DNS failure, CORS blocked, server unreachable, or request aborted. For **HTTP errors** like 404, 500, etc., we **have to check** the `.ok` attribute manually. *For example:*
  ```js
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
  ```

## Reference
1. [Python's asyncio: A Hands-On Walkthrough](https://realpython.com/async-io-python/)
2. ChatGPT
3. MSIT / Async IO