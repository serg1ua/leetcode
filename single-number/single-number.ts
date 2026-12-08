// 136. Single Number

// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
// You must implement a solution with a linear runtime complexity and use only constant extra space.

// Constraints:
// 1 <= nums.length <= 3 * 104
// -3 * 104 <= nums[i] <= 3 * 104
// Each element in the array appears twice except for one element which appears only once.

function singleNumber(nums: number[]): number {
  let res = 0;

  for (const num of nums) {
    res ^= num;
  }
  return res;
}


const nums = [2, 1, 3, 2, 3];
console.log((singleNumber(nums)));