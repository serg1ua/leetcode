# 11. Container With Most Water

# You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).
# Find two lines that together with the x-axis form a container, such that the container contains the most water.
# Return the maximum amount of water a container can store.
# Notice that you may not slant the container.

def max_area(height: list[int]) -> int:
    start, end = 0, len(height) - 1
    max = 0

    while(start < end):
        area = 0
        start_val, end_val = height[start],  height[end]

        if start_val < end_val:
            area = start_val * (end - start)
            start += 1
        else:
            area = end_val * (end - start)
            end -= 1
        if area > max:
            max = area
    return max

if __name__ == "__main__":
    height = [1,8,6,2,5,4,8,3,7]
    print(max_area(height))