function minSubArrayLen(nums, k) {
  const n = nums.length;
  let left = 0;
  let sum = 0;
  let minLen = Infinity;

  for (let right = 0; right < n; right++) {
    sum += nums[right];

    // shrink while window is valid
    while (sum >= k) {
      minLen = Math.min(minLen, right - left + 1);
      sum -= nums[left];
      left++;
    }
  }

  return minLen === Infinity ? 0 : minLen;
}

const a = [2,3,1,2,4,3];
const k = 7;
const ans = minSubArrayLen(a, k);
console.log(ans);
