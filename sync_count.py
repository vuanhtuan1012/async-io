# -*- coding: utf-8 -*-
# @Author: VU Anh Tuan
# @Date:   2026-07-24 21:59:52
# @Last Modified by:   VU Anh Tuan
# @Last Modified time: 2026-07-25 05:56:16
"""
Synchronous count
"""

from pathlib import Path
import time


def count():
    """
    Counts one, two
    """
    print("One")
    time.sleep(1)
    print("Two")
    time.sleep(1)


def do_three_counts():
    """
    Calls count 3 times
    """
    for _ in range(3):
        count()


def main():
    """
    Main function
    """
    start = time.perf_counter()
    do_three_counts()
    elapsed = time.perf_counter() - start
    filename = Path(__file__).name
    print(f"{filename} executed in {elapsed:0.2f} seconds.")


if __name__ == "__main__":
    main()
