# 217. Contains Duplicate

# Given an integer array nums, return true if any value appears at least twice in the array,
# and return false if every element is distinct.

def contains_duplicate(nums: list[int]) -> bool:
    return len(nums) != len(set(nums))


if __name__ == "__main__":
    nums = [1,2,3,1]
    print(contains_duplicate(nums))