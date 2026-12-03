# 141. Linked List Cycle

# Given head, the head of a linked list, determine if the linked list has a cycle in it.

# There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.
# Internally, pos is used to denote the index of the node that tail's next pointer is connected to.
# Note that pos is not passed as a parameter.


from typing import Any

class ListNode:
    def __init__(self, x: int):
        self.val = x
        self.next: Any = None

def has_cycle(head: ListNode):
    slow = fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

if __name__ == "__main__":
    node0 = ListNode(3)
    node1 = ListNode(2)
    node2 = ListNode(0)
    node3 = ListNode(-4)

    node0.next = node1
    node1.next = node2
    node2.next = node3
    node3.next = node1

    head = node1  # [3,2,0,-4], pos = 1
    print(has_cycle((head)))