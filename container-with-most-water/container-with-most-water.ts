// 11. Container With Most Water

// You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).
// Find two lines that together with the x-axis form a container, such that the container contains the most water.
// Return the maximum amount of water a container can store.
// Notice that you may not slant the container.

function maxArea(height: number[]): number {
  let start = 0;
  let end = height.length - 1;
  let max = 0;

  while (start < end) {
    let area = 0;
    const startVal = height[start];
    const endVal = height[end];

    if (startVal < endVal) {
      area = startVal * (end - start);
      start += 1;
    } else {
      area = endVal * (end - start);
      end -= 1;
    }
    if (area > max) {
      max = area;
    }
  }
  return max;
}

const height = [1, 8, 6, 2, 5, 4, 8, 3, 7];
console.log(maxArea(height));