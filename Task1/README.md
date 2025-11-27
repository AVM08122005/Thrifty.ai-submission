# Minimum Length Subarray with Sum ≥ k (JavaScript)

## Problem Statement
Given an array of **positive integers** `nums` and an integer `k`, find the **minimum length** of a contiguous subarray whose sum is **greater than or equal to `k`**.  
If no such subarray exists, return `0`.

Example:
Input: nums = [2,3,1,2,4,3], k = 7
Output: 2

---

## Algorithm Used
**Sliding Window (Two Pointers)**

We use two pointers (`left` and `right`) to maintain a window and a running sum.

### Steps:
1. Start with `left = 0`, `sum = 0`.
2. Move `right` forward and keep adding `nums[right]` to `sum`.
3. Whenever `sum >= k`:
   - Update the minimum window length.
   - Shrink the window from the left by subtracting `nums[left]` and moving `left` forward.
4. Continue until the array is fully traversed.
5. If no valid subarray is found, return `0`.

---


## Correctness Explanation

- Since all numbers are **positive**, expanding the window always increases the sum and shrinking always decreases it.
- Every valid window with `sum >= k` is considered.
- For each valid window, we try to minimize it by shrinking from the left.
- The smallest window length across all valid windows is stored and returned.
- If no window ever satisfies the condition, the function correctly returns `0`.

---

## Time and Space Complexity

- **Time Complexity:** `O(n)`  
  Each element is added and removed from the window at most once.

- **Space Complexity:** `O(1)`  
  Only a few variables are used; no extra data structures.

---

## Edge Cases Handled

1. **No valid subarray**
   ```text
   nums = [1,1,1], k = 10 → Output: 0
   ```

2. **Single element satisfies k**
    ```text
    nums = [1,4,5], k = 5 → Output: 1
    ```

3. **Entire array required**
    ```text
    nums = [2,2,2], k = 6 → Output: 3
    ```

4. **Valid subarray in the middle**
    ```text
    nums = [2,3,1,2,4,3], k = 7 → Output: 2
    ```

## How to run?
Make sure node is installed
- Run with 
```node solution.js```