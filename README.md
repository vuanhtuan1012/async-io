# Async I/O in Python  <!-- omit in toc -->

- [Terms](#terms)
- [Async I/O in Python with `asyncio` package](#async-io-in-python-with-asyncio-package)
- [Async I/O in Context](#async-io-in-context)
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

## Reference
1. [Python's asyncio: A Hands-On Walkthrough](https://realpython.com/async-io-python/)
2. ChatGPT