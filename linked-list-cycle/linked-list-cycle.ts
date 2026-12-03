// 141. Linked List Cycle

// Given head, the head of a linked list, determine if the linked list has a cycle in it.

// There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer.
// Internally, pos is used to denote the index of the node that tail's next pointer is connected to.
// Note that pos is not passed as a parameter.

class ListNode {
  val: number;
  next: ListNode | null;

  constructor(val: number, next?: ListNode | null) {
    this.val = val;
    this.next = next ?? null;
  }
}

function hasCycle(head: ListNode | null): boolean {
  let slow: ListNode | null | undefined = head;
  let fast: ListNode | null | undefined = head;

  while (fast?.next) {
    slow = slow?.next;
    fast = fast?.next?.next;
    if (slow === fast) {
      return true;
    }
  }
  return false;
}

const node0 = new ListNode(3);
const node1 = new ListNode(2);
const node2 = new ListNode(0);
const node3 = new ListNode(-4);

node0.next = node1;
node1.next = node2;
node2.next = node3;
node3.next = node1;

const head = node1;  // [3,2,0,-4], pos = 1
console.log(hasCycle((head)));