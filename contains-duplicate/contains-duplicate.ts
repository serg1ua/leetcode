// 217. Contains Duplicate

// Given an integer array nums, return true if any value appears at least twice in the array,
// and return false if every element is distinct.

function containsDuplicate(nums: Array<number>): boolean {
  return nums.length !== new Set(nums).size;
}



const nums = [1, 2, 3, 1];
console.log(containsDuplicate(nums));