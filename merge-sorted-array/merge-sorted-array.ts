// 88. Merge Sorted Array

// You are given two integer arrays nums1 and nums2, sorted in non-decreasing order,
// and two integers m and n, representing the number of elements in nums1 and nums2 respectively.
// Merge nums1 and nums2 into a single array sorted in non-decreasing order.
// The final sorted array should not be returned by the function, but instead be stored inside the array nums1.
// To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged,
// and the last n elements are set to 0 and should be ignored. nums2 has a length of n.

function merge(nums1: number[], m: number, nums2: number[], n: number): void {
  let nums1_index = m - 1;
  let nums2_index = n - 1;
  let insert_index = n + m - 1;

  while (nums2_index >= 0) {
    if (nums1_index >= 0 && nums1[nums1_index] > nums2[nums2_index]) {
      nums1[insert_index] = nums1[nums1_index];
      nums1_index -= 1;
    } else {
      nums1[insert_index] = nums2[nums2_index];
      nums2_index -= 1;
    }
    insert_index -= 1;
  }
}

const nums1 = [1, 2, 3, 0, 0, 0];
const m = 1;
const nums2 = [2, 5, 6];
const n = 1;
merge(nums1, m, nums2, n);

console.log(nums1);