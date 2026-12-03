---
title: "Six Coding Patterns for Java Interviews"
description: "Recognize common array, string, graph, and ordering problems by their signals, invariants, and time-space trade-offs."
pubDate: '2026-12-03'
---

Interview problems often look different on the surface but share a small set of useful patterns. The fastest way to recognize one is to look at the input shape, the operation being repeated, and the invariant that must remain true as the algorithm runs.

Java 21 does not change these core algorithmic ideas. It gives you a modern runtime and language; the main task is still choosing the right state and complexity for the constraints.

## 1. Sliding window: contiguous ranges

Use a sliding window when the answer concerns a contiguous substring or subarray and the validity condition can be maintained as the range expands or shrinks.

For a fixed-size window, add the new right-hand value and remove the value that leaves on the left. For a variable window, expand until the condition is met, then shrink while it remains valid. Each index should move forward at most a small number of times, giving linear time in typical problems.

Be careful with negative values: many sum constraints are not monotonic then, so shrinking a window may not preserve the property you need.

## 2. Two pointers: sorted data and linked structures

On a sorted array, move pointers inward based on whether the current pair is too small or too large. For in-place compaction, use one pointer to read and another to mark the next valid write position. For cycle detection, Floyd's algorithm advances one pointer by one step and another by two.

State the invariant before coding: what has already been examined, and what region remains possible?

## 3. Prefix sums and hashing: cumulative relationships

Prefix sums turn a range sum into a difference between two cumulative sums. A frequency map can count how many earlier prefixes make the current range satisfy a target.

```java
import java.util.HashMap;
import java.util.Map;

long countSubarraysWithSum(int[] values, long target) {
    Map<Long, Long> counts = new HashMap<>();
    counts.put(0L, 1L);

    long prefix = 0;
    long result = 0;
    for (int value : values) {
        prefix += value;
        result += counts.getOrDefault(prefix - target, 0L);
        counts.merge(prefix, 1L, Long::sum);
    }
    return result;
}
```

The initial `0` prefix represents a range that starts at index zero. Using `long` for cumulative sums and counts avoids overflow in larger inputs.

## 4. Binary search: ordered space or monotonic feasibility

Binary search applies not only to sorted arrays. If a predicate such as `canFinish(capacity)` changes monotonically from false to true, search for the first feasible value.

Maintain a clear boundary invariant: the answer remains inside the search interval. Use `mid = low + (high - low) / 2` to avoid overflow, and decide consistently whether each boundary is inclusive.

## 5. Trees and graphs: traversal and dependencies

Use DFS for path or subtree state, BFS for shortest paths in an unweighted graph, and topological sorting for dependency ordering. In graph traversals, mark a node visited when it is enqueued (or pushed), not later, to prevent duplicate work.

For a directed acyclic dependency graph, Kahn's algorithm repeatedly removes nodes with zero in-degree. If fewer than all nodes are removed, a cycle remains.

## 6. Heaps, intervals, and monotonic stacks

- Use a heap for repeated minimum/maximum selection or top-K problems. A heap of size `k` can keep memory bounded while scanning a large input.
- Sort intervals by start time, then merge each interval that overlaps the previous one.
- Use a monotonic stack when each element needs the next greater or smaller element. Store unresolved indices and pop them when the current value resolves their answer.

## A quick problem-solving checklist

1. Read the constraints before selecting an algorithm.
2. Identify whether the input is ordered, contiguous, hierarchical, or graph-shaped.
3. State the invariant your loop or recursion preserves.
4. Account for empty inputs, null nodes, integer overflow, and duplicate values.
5. Estimate time and space complexity before optimizing.

Pattern recognition narrows the search space, but correctness comes from the invariant. Explain that invariant clearly, then use it to guide the implementation and test edge cases.

## Java reference implementations

These snippets show the core mechanics. They assume the usual supporting types and imports, and can be adapted to a specific problem's input and return types.

### Sliding window: longest substring without repeated characters

Store the most recent index for each character. When a repeated character falls inside the current window, move the left boundary past its previous occurrence. The boundary never moves backward.

```java
int lengthOfLongestSubstring(String text) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int left = 0;
    int best = 0;

    for (int right = 0; right < text.length(); right++) {
        char current = text.charAt(right);
        Integer previous = lastSeen.put(current, right);
        if (previous != null) {
            left = Math.max(left, previous + 1);
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}
```

Time is O(n); space is O(min(n, alphabet size)). A fixed-size window uses the same add-right/remove-left idea, while minimum-window problems shrink while the required condition remains satisfied.

### Two pointers: detect a linked-list cycle

The slow pointer advances one node and the fast pointer two. If they meet, reset one pointer to the head; advancing both one step at a time makes them meet at the cycle entry.

```java
ListNode detectCycle(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            ListNode entry = head;
            while (entry != slow) {
                entry = entry.next;
                slow = slow.next;
            }
            return entry;
        }
    }
    return null;
}
```

This is O(n) time and O(1) extra space. The same pointer family includes opposite-end movement for sorted pair searches and separate read/write indices for in-place deduplication.

### Prefix sum: count subarrays equal to a target

For each current prefix sum `p`, an earlier prefix of `p - target` identifies a subarray whose sum is the target. The map stores how many times each prefix has appeared.

```java
long countSubarraysWithSum(int[] values, long target) {
    Map<Long, Long> counts = new HashMap<>();
    counts.put(0L, 1L);
    long prefix = 0;
    long result = 0;

    for (int value : values) {
        prefix += value;
        result += counts.getOrDefault(prefix - target, 0L);
        counts.merge(prefix, 1L, Long::sum);
    }
    return result;
}
```

This takes O(n) time and O(n) space. Prefix sums work with negative values, where a sliding window may not be monotonic. Related uses include storing the first index for a balanced range and combining prefix/suffix products to avoid division.

### Binary search on a monotonic answer

Suppose `canFinish(speed)` is false for small speeds and true from some minimum speed onward. Binary search the first true result:

```java
int minEatingSpeed(int[] piles, int hoursAvailable) {
    int low = 1;
    int high = Arrays.stream(piles).max().orElseThrow();

    while (low < high) {
        int speed = low + (high - low) / 2;
        if (canFinish(piles, speed, hoursAvailable)) {
            high = speed;
        } else {
            low = speed + 1;
        }
    }
    return low;
}

boolean canFinish(int[] piles, int speed, int hoursAvailable) {
    long hours = 0;
    for (int pile : piles) {
        hours += (pile + (long) speed - 1) / speed;
    }
    return hours <= hoursAvailable;
}
```

The feasibility check is O(n), so the total is O(n log M), where M is the upper bound. Use `long` in the accumulated hours, and ensure the search bounds include every feasible answer.

### Graphs: topological sort for course prerequisites

Build an adjacency list and count incoming edges. Kahn's algorithm processes nodes with zero in-degree; if every course is visited, the dependency graph has no cycle.

```java
boolean canFinishCourses(int courseCount, int[][] prerequisites) {
    List<List<Integer>> next = new ArrayList<>();
    for (int i = 0; i < courseCount; i++) {
        next.add(new ArrayList<>());
    }

    int[] inDegree = new int[courseCount];
    for (int[] prerequisite : prerequisites) {
        int course = prerequisite[0];
        int required = prerequisite[1];
        next.get(required).add(course);
        inDegree[course]++;
    }

    Deque<Integer> ready = new ArrayDeque<>();
    for (int course = 0; course < courseCount; course++) {
        if (inDegree[course] == 0) {
            ready.addLast(course);
        }
    }

    int visited = 0;
    while (!ready.isEmpty()) {
        int course = ready.removeFirst();
        visited++;
        for (int dependent : next.get(course)) {
            if (--inDegree[dependent] == 0) {
                ready.addLast(dependent);
            }
        }
    }
    return visited == courseCount;
}
```

This is O(V + E) time and space. For unweighted shortest paths, use BFS and mark nodes visited when enqueuing them; for subtree values, post-order DFS can pass computed state upward.

### Heap, intervals, and monotonic stack

For top-K frequency, count first, then keep a min-heap of at most `k` entries:

```java
List<Integer> topKFrequent(int[] values, int k) {
    Map<Integer, Integer> frequency = new HashMap<>();
    for (int value : values) {
        frequency.merge(value, 1, Integer::sum);
    }

    PriorityQueue<Map.Entry<Integer, Integer>> heap =
        new PriorityQueue<>(Map.Entry.comparingByValue());
    for (Map.Entry<Integer, Integer> entry : frequency.entrySet()) {
        heap.offer(entry);
        if (heap.size() > k) {
            heap.poll();
        }
    }

    List<Integer> result = new ArrayList<>();
    while (!heap.isEmpty()) {
        result.add(heap.poll().getKey());
    }
    return result;
}
```

The heap approach is O(n + u log k) time and O(u + k) space, where `u` is the number of unique values. Sorting all frequencies is another option when `k` is large.

For interval merging, sort by start, then extend the previous interval while the next start is no greater than its end. Sorting dominates at O(n log n); the scan is O(n).

For a next-greater-element problem such as daily temperatures, keep unresolved indices on a decreasing stack:

```java
int[] dailyTemperatures(int[] temperatures) {
    int[] wait = new int[temperatures.length];
    Deque<Integer> unresolved = new ArrayDeque<>();

    for (int day = 0; day < temperatures.length; day++) {
        while (!unresolved.isEmpty()
                && temperatures[day] > temperatures[unresolved.peek()]) {
            int previous = unresolved.pop();
            wait[previous] = day - previous;
        }
        unresolved.push(day);
    }
    return wait;
}
```

Each index is pushed and popped once, so this is O(n) time and O(n) space. The invariant is that unresolved temperatures remain decreasing from the stack top toward the bottom.

## Complexity signals and interview execution

Constraints are a clue, not a proof: an input around 10^5 usually rules out a quadratic scan, while a size around 20 may permit backtracking or bitmask dynamic programming. Use the actual operation count and memory limits to choose.

Before coding, state the invariant in one sentence. Then test empty and singleton inputs, duplicate values, null links where relevant, overflow boundaries, and cases where the answer is at the first or last search boundary. This makes the explanation and implementation easier to verify.
