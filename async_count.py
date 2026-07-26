# -*- coding: utf-8 -*-
# @Author: VU Anh Tuan
# @Date:   2026-07-24 22:07:30
# @Last Modified by:   VU Anh Tuan
# @Last Modified time: 2026-07-25 05:56:09
"""
Asynchronous count
"""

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
