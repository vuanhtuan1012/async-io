# -*- coding: utf-8 -*-
# @Author: VU Anh Tuan
# @Date:   2026-07-25 08:23:10
# @Last Modified by:   VU Anh Tuan
# @Last Modified time: 2026-07-26 00:57:13
"""
Random
"""

import asyncio
import random

COLORS = (
    "\033[0m",  # End of color
    "\033[36m",  # Cyan
    "\033[91m",  # Red
    "\033[35m",  # Magenta
)


async def make_random(delay, threshold=6):
    """
    Makes random
    """
    color = COLORS[delay]
    print(f"{color}Initiated make_random({delay}).")

    while (number := random.randint(0, 10)) <= threshold:
        print(f"{color}make_random({delay}) = {number} too low: retrying.")
        await asyncio.sleep(delay)

    print(f"{color}---> Finished: make_random({delay}) = {number}{COLORS[0]}")
    return number


async def make_three_random():
    """
    Gathers three random
    """
    return await asyncio.gather(
        make_random(1, 9),
        make_random(2, 8),
        make_random(3, 8),
    )


def main():
    """
    Main function
    """
    random.seed(444)
    r1, r2, r3 = asyncio.run(make_three_random())
    print()
    print(f"r1: {r1}, r2: {r2}, r3: {r3}")


if __name__ == "__main__":
    main()
