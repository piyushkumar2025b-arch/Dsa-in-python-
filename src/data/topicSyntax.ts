import type { TopicName, TopicSyntaxNote } from '../types/dsa';
import { TOPIC_SYNTAX_MULTI } from './topicSyntaxMulti';

const BASE_TOPIC_SYNTAX_NOTES: TopicSyntaxNote[] = [
  {
    topic: 'Arrays & Hashing',
    summary: 'Use Python dicts, sets, Counter, and defaultdict for O(1) lookups and frequency grouping.',
    syntaxPoints: [
      'd.get(k, 0) safely reads missing keys; defaultdict(list) auto-creates empty lists.',
      'Counter(s) counts hashable items in one line and supports Counter(a) == Counter(b).',
      'Lists cannot be dict keys — convert mutable lists to tuple(counts) first.',
      'enumerate(nums) gives (index, value) cleanly without manual i = 0 counters.',
    ],
    gotcha: 'Never check `if x in my_list:` inside a loop (O(n)); convert to `set(my_list)` for O(1) lookup.',
    code: `from collections import Counter, defaultdict

# Frequency map + safe lookup
freq = Counter(nums)                # counts every element in O(n)
groups = defaultdict(list)          # auto-initializes [] for unseen keys

for i, val in enumerate(nums):
    need = target - val             # complement lookup in dict
    if need in seen:                # O(1) average hash lookup
        return [seen[need], i]
    seen[val] = i                   # store after check to avoid reusing index i
    groups[tuple(sorted(word))].append(word)  # tuple key is hashable`,
  },
  {
    topic: 'Two Pointers',
    summary: 'Converge l and r indices from both ends or walk read/write pointers without extra copies.',
    syntaxPoints: [
      'l, r = 0, len(arr) - 1 sets opposite-end pointers cleanly.',
      'ch.isalnum() and ch.lower() filter and normalize palindrome characters.',
      'arr.sort() sorts in-place (returns None); sorted(arr) returns a new sorted list.',
      'Skip duplicates with `while l < r and nums[l] == nums[l - 1]: l += 1`.',
    ],
    gotcha: 'Always check `l < r` inside inner skip loops so pointers never cross out of bounds.',
    code: `# Converging two pointers on sorted array
nums.sort()                         # sort in-place before moving pointers
l, r = 0, len(nums) - 1             # start at both ends

while l < r:                        # stop when pointers meet
    total = nums[l] + nums[r]       # current pair sum
    if total < target:
        l += 1                      # sum too small -> move left pointer right
    elif total > target:
        r -= 1                      # sum too big -> move right pointer left
    else:
        return [l, r]               # found exact match`,
  },
  {
    topic: 'Sliding Window',
    summary: 'Expand right pointer r with enumerate(), shrink left pointer l in a while loop, and track counts.',
    syntaxPoints: [
      'for r, ch in enumerate(s): advances the window right edge cleanly.',
      'Window length is always `r - l + 1` (inclusive bounds [l..r]).',
      'Delete zero-count keys (`if win[ch] == 0: del win[ch]`) before Counter equality checks.',
      'Use `collections.deque` when you need O(1) `popleft()` for monotonic window maximums.',
    ],
    gotcha: 'Do not use `list.pop(0)` for sliding queues—it is O(n). Always use `deque.popleft()` (O(1)).',
    code: `from collections import defaultdict

counts = defaultdict(int)           # char frequencies inside [l..r]
l = 0                               # left boundary of valid window
best = 0                            # longest valid window seen

for r, ch in enumerate(s):          # expand window one char to the right
    counts[ch] += 1                 # include s[r] in current window
    while window_is_invalid(counts):# shrink left until constraint holds
        counts[s[l]] -= 1           # remove s[l] from window
        l += 1                      # advance left boundary
    best = max(best, r - l + 1)     # record current valid window size`,
  },
  {
    topic: 'Stack',
    summary: 'Python plain lists act as O(1) LIFO stacks using .append(), .pop(), and stack[-1].',
    syntaxPoints: [
      'stack.append(x) pushes in O(1); stack.pop() pops top in O(1); stack[-1] peeks top.',
      '`if stack:` checks non-empty; `if not stack:` checks empty (Pythonic truthiness).',
      'Store indices on monotonic stacks (`stack.append(i)`) to compute distances like `i - prev`.',
      'Use `int(a / b)` (NOT `a // b`) when division must truncate toward zero for negative numbers.',
    ],
    gotcha: 'In Python, `-3 // 2` equals `-2` (floor division), whereas `int(-3 / 2)` equals `-1` (truncates toward 0).',
    code: `# Monotonic decreasing stack storing indices
stack = []                          # holds indices waiting for next greater item
res = [0] * len(nums)               # default answer if none found

for i, val in enumerate(nums):
    while stack and val > nums[stack[-1]]:  # current value beats stack top
        prev_i = stack.pop()        # resolve popped index
        res[prev_i] = i - prev_i    # distance to next greater element
    stack.append(i)                 # push current index onto stack`,
  },
  {
    topic: 'Binary Search',
    summary: 'Use integer mid = (l + r) // 2 or bisect.bisect_left / bisect_right on sorted ranges.',
    syntaxPoints: [
      '`mid = (l + r) // 2` never overflows in Python (arbitrary-precision ints).',
      'Use `while l <= r:` when returning exact match inside loop; `while l < r:` when narrowing to 1 candidate.',
      '`bisect.bisect_left(arr, x)` returns first index >= x; `bisect_right` returns first index > x.',
      '`divmod(mid, cols)` maps a 1D index to `(row, col)` in a 2D matrix.',
    ],
    gotcha: 'With `while l < r:`, use `r = mid` (not `mid - 1`) when `mid` could still be the valid answer, else infinite loop or skipped answer.',
    code: `import bisect

# Template 1: Lower bound / search on answer [1..max_val]
l, r = 1, max(piles)                # inclusive feasible range
while l < r:                        # shrink until l == r
    mid = (l + r) // 2              # midpoint without overflow
    if is_valid(mid):               # mid works -> try smaller values
        r = mid
    else:                           # mid too small -> discard left half
        l = mid + 1

# Template 2: Built-in binary search
idx = bisect.bisect_left(nums, target)  # first position >= target`,
  },
  {
    topic: 'Linked List',
    summary: 'Create dummy = ListNode(0, head) to avoid head-deletion edge cases and swap pointers cleanly.',
    syntaxPoints: [
      '`dummy = tail = ListNode(0, head)` simplifies inserting/removing the very first node.',
      'Parallel pointer swap: `curr.next, prev, curr = prev, curr, curr.next` (or save `nxt = curr.next`).',
      'Fast/slow runner: `slow, fast = head, head` with `while fast and fast.next:`.',
      'Use `is` (`slow is fast`) or hash node objects directly in a `set()` / `dict` (nodes are hashable).',
    ],
    gotcha: 'In reverse loops, always save `nxt = curr.next` BEFORE overwriting `curr.next = prev` or you lose the rest of the list.',
    code: `# Dummy node + safe 3-pointer reversal
dummy = ListNode(0, head)           # stable anchor before head
prev, curr = None, head             # start reversal from head

while curr:
    nxt = curr.next                 # save remaining list before breaking link
    curr.next = prev                # reverse pointer backward
    prev = curr                     # advance prev forward
    curr = nxt                      # advance curr to saved next node
return prev                         # prev is the new head`,
  },
  {
    topic: 'Trees',
    summary: 'Write concise DFS helpers with base case `if not node:` and BFS level loops with deque.',
    syntaxPoints: [
      'Always handle `if not node: return ...` at the very top of tree DFS functions.',
      'Use `nonlocal best` when an inner `dfs(node)` updates an outer scalar like diameter or max sum.',
      'Swap children in one line: `node.left, node.right = node.right, node.left`.',
      'Level-order BFS: snapshot level size via `for _ in range(len(q)):`.',
    ],
    gotcha: 'Without `nonlocal best`, assigning `best = max(...)` inside an inner `dfs()` creates a local variable and raises `UnboundLocalError`.',
    code: `from collections import deque

# DFS with nonlocal accumulator
best = 0
def depth(node) -> int:
    nonlocal best                   # allow updating outer best inside dfs
    if not node:                    # base case: empty child has height 0
        return 0
    lh, rh = depth(node.left), depth(node.right)  # post-order child results
    best = max(best, lh + rh)       # combine left + right at current node
    return 1 + max(lh, rh)          # return height to parent`,
  },
  {
    topic: 'Tries',
    summary: 'Represent Trie nodes cleanly with nested Python dicts or a lightweight TrieNode class.',
    syntaxPoints: [
      '`curr = curr.setdefault(ch, {})` inserts a child branch if missing and returns it in 1 line.',
      'Use a sentinel key like `"$"` or `"#"` inside a dict node to mark end-of-word.',
      '`node.pop("$")` removes a matched word in-place so Word Search II never returns duplicates.',
      'Clean OOP alternative: `class TrieNode: def __init__(self): self.children = {}; self.end = False`.',
    ],
    gotcha: 'Remember that `len(node)` counts `"$"` end markers too—check `if k != "$"` when iterating character children.',
    code: `# Nested-dict Trie (zero boilerplate class needed)
root = {}                           # root trie dictionary
for word in words:
    curr = root
    for ch in word:
        curr = curr.setdefault(ch, {})  # get or create child dict
    curr["$"] = word                # mark end of complete word

# Check prefix existence
node = root
for ch in prefix:
    if ch not in node:              # missing edge -> prefix absent
        return False
    node = node[ch]                 # step down to child`,
  },
  {
    topic: 'Heap / Priority Queue',
    summary: 'Python heapq provides a min-heap; negate numbers (-x) for max-heaps and pack tuples for custom keys.',
    syntaxPoints: [
      '`heapq.heapify(arr)` turns a list into a min-heap in O(n) in-place.',
      'Simulate a max-heap by pushing `-val` and negating back (`-heapq.heappop(h)`).',
      'Push tuples `(priority, tie_breaker, item)` — add an index `i` so unorderable objects never clash!',
      '`heapq.heapreplace(h, val)` pops smallest and pushes `val` in one fast O(log k) step.',
    ],
    gotcha: 'If two tuples have equal priority `(val, node)`, Python compares `node < node` and crashes on `ListNode` unless you add a unique index `(val, i, node)`.',
    code: `import heapq

heap = nums[:k]                     # seed heap with first k elements
heapq.heapify(heap)                 # O(k) in-place min-heap build

for n in nums[k:]:                  # stream remaining values
    if n > heap[0]:                 # peek smallest of top k at heap[0]
        heapq.heapreplace(heap, n)  # pop min and push n in one O(log k) op

# Max-heap pattern using negation
max_h = [-x for x in stones]        # negate values so largest becomes smallest
heapq.heapify(max_h)
largest = -heapq.heappop(max_h)     # restore original positive sign`,
  },
  {
    topic: 'Backtracking',
    summary: 'Follow choose -> explore -> undo using path.append() / path.pop(), and copy path when saving.',
    syntaxPoints: [
      'ALWAYS append `path.copy()` (or `path[:]`), NEVER `res.append(path)`!',
      'Undo state cleanly after recursion: `path.pop()` and `used.remove(x)`.',
      'Sort first (`nums.sort()`) + skip siblings (`if i > start and nums[i] == nums[i-1]: continue`) to deduplicate.',
      'Check 4 grid directions cleanly with `for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):`.',
    ],
    gotcha: '`res.append(path)` stores a reference to the mutating list, leaving `res` full of empty `[]` at the end. Always use `path.copy()`.',
    code: `res, path = [], []
nums.sort()                         # sort first if duplicates must be skipped

def dfs(start: int) -> None:
    res.append(path.copy())         # snapshot current path (never res.append(path)!)
    for i in range(start, len(nums)):
        if i > start and nums[i] == nums[i - 1]:
            continue                # skip duplicate choice at same tree depth
        path.append(nums[i])        # 1. choose
        dfs(i + 1)                  # 2. explore deeper
        path.pop()                  # 3. undo choice before next sibling`,
  },
  {
    topic: 'Graphs',
    summary: 'Build adjacency lists with defaultdict(list), traverse grids with tuple deltas, and track visited sets.',
    syntaxPoints: [
      'Initialize adjacency list: `adj = defaultdict(list)` then `adj[u].append(v)`.',
      'Grid bounds check: `0 <= nr < rows and 0 <= nc < cols`.',
      'Mark cells/nodes visited WHEN ENQUEUING (not after `popleft()`) to prevent duplicate queue entries!',
      'For grid flood fill, overwrite `grid[r][c] = "0"` or `"#"` in-place to save a visited set.',
    ],
    gotcha: 'In BFS, marking `visited.add(nxt)` only after `popleft()` pushes the same cell multiple times and causes TLE.',
    code: `from collections import defaultdict, deque

adj = defaultdict(list)             # node -> list of neighbors
for u, v in edges:
    adj[u].append(v); adj[v].append(u)

seen = {start}                      # mark start visited BEFORE pushing to queue
q = deque([start])

while q:
    node = q.popleft()              # O(1) pop from front of queue
    for nei in adj[node]:
        if nei not in seen:
            seen.add(nei)           # mark visited on enqueue to avoid duplicates
            q.append(nei)`,
  },
  {
    topic: 'Advanced Graphs',
    summary: 'Combine heapq with visited/dist dicts for Dijkstra, Union-Find for MSTs, and indeg arrays for Topo Sort.',
    syntaxPoints: [
      'Dijkstra: push `(cost, node)` into min-heap and skip stale pops (`if u in visited: continue`).',
      'Topological sort (Kahn): `indeg = [0] * n` + `deque(i for i in range(n) if indeg[i] == 0)`.',
      'Hierholzer Eulerian path: sort reversed + `.pop()` from end in O(1), then reverse `route[::-1]`.',
      'Bellman-Ford: copy distance array `nxt = dist[:]` each round when restricting to K stops.',
    ],
    gotcha: 'In Dijkstra, do NOT mark a node visited when pushing to the heap—mark it only when popped with the minimum cost!',
    code: `from collections import defaultdict
import heapq

adj = defaultdict(list)             # u -> [(v, weight)]
for u, v, w in times:
    adj[u].append((v, w))

heap = [(0, src)]                   # (distance_from_src, node)
dist = {}                           # node -> finalized shortest distance

while heap:
    d, u = heapq.heappop(heap)
    if u in dist:                   # already finalized with shorter path
        continue
    dist[u] = d                     # lock shortest distance on pop
    for v, w in adj[u]:
        if v not in dist:
            heapq.heappush(heap, (d + w, v))`,
  },
  {
    topic: '1-D Dynamic Programming',
    summary: 'Use @functools.cache for instant top-down memoization or rolling variables (prev2, prev1) for O(1) space.',
    syntaxPoints: [
      '`from functools import cache` + `@cache` above `def dfs(i):` caches every subproblem automatically.',
      'Rolling state update in one line: `prev2, prev1 = prev1, max(n + prev2, prev1)`.',
      'Initialize unreachable min-DP slots with `amount + 1` or `float("inf")`.',
      'Walk sums backward (`range(target, n - 1, -1)`) in 0/1 knapsack so each item is used at most once.',
    ],
    gotcha: 'Never use `@cache` when arguments include unhashable types like `list` or `dict`—pass indices or tuples instead.',
    code: `from functools import cache

# Top-down: @cache memoizes dfs(i) automatically
@cache
def dfs(i: int) -> int:
    if i >= len(nums):              # base case past end of array
        return 0
    take = nums[i] + dfs(i + 2)     # take current, skip neighbor
    skip = dfs(i + 1)               # skip current, move to next
    return max(take, skip)

# Bottom-up O(1) space equivalent
prev2 = prev1 = 0
for n in nums:
    prev2, prev1 = prev1, max(n + prev2, prev1)  # shift rolling states`,
  },
  {
    topic: '2-D Dynamic Programming',
    summary: 'Allocate 2D tables safely with list comprehensions and use @cache for clean grid/string transitions.',
    syntaxPoints: [
      'Create an m x n grid with `dp = [[0] * cols for _ in range(rows)]`.',
      'Pad string/grid DP tables with an extra `+ 1` row and column for clean empty base cases.',
      'For unbounded knapsack (Coin Change II), loop `for coin in coins:` outside `for a in range(coin, amount + 1):`.',
      'Use `math.comb(m + n - 2, m - 1)` for exact lattice path combinations.',
    ],
    gotcha: 'NEVER write `dp = [[0] * cols] * rows`! All rows share the exact same list reference, so modifying `dp[0][0]` mutates every row.',
    code: `# SAFE 2D table allocation (rows + 1) x (cols + 1)
m, n = len(text1), len(text2)
dp = [[0] * (n + 1) for _ in range(m + 1)]  # independent row lists

for i in range(m - 1, -1, -1):      # fill bottom-up from empty suffix
    for j in range(n - 1, -1, -1):
        if text1[i] == text2[j]:    # characters match -> 1 + diagonal
            dp[i][j] = 1 + dp[i + 1][j + 1]
        else:                       # skip one character from either string
            dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
return dp[0][0]`,
  },
  {
    topic: 'Greedy',
    summary: 'Maintain a single running invariant (best reach, Kadane sum, or min/max open count) in O(n) time.',
    syntaxPoints: [
      'Kadane local reset: `cur = max(n, cur + n)` restarts subarray whenever prefix turns negative.',
      'Use `last = {ch: i for i, ch in enumerate(s)}` to store the rightmost index of every character.',
      'Iterate backward (`range(len(nums) - 2, -1, -1)`) to pull reachability goals toward index 0.',
      'Check `sum(gas) < sum(cost)` upfront before running a single greedy pass.',
    ],
    gotcha: 'Never initialize Kadane `best = 0`—if all numbers are negative, `best` must be `nums[0]` or `float("-inf")`.',
    code: `# Kadane greedy invariant in O(n) time, O(1) space
best = nums[0]                      # safe even when all numbers are negative
cur = 0                             # running subarray sum

for n in nums:
    cur = max(n, cur + n)           # extend current subarray OR start fresh at n
    best = max(best, cur)           # track global maximum seen so far
return best`,
  },
  {
    topic: 'Intervals',
    summary: 'Sort intervals by start time (`iv[0]`) to merge overlaps, or by end time (`iv[1]`) to count/remove.',
    syntaxPoints: [
      'Sort by start: `intervals.sort(key=lambda iv: iv[0])` (or end: `iv[1]`).',
      'Two intervals `[s1, e1]` and `[s2, e2]` (with `s1 <= s2`) overlap iff `s2 <= e1` (or `<` for half-open meetings).',
      'Merge overlap in-place on `res[-1]`: `res[-1][1] = max(res[-1][1], e)`.',
      'Track concurrent rooms via sorted `starts`/`ends` pointers or a min-heap of active end times.',
    ],
    gotcha: 'Check whether touching endpoints like `[1, 4]` and `[4, 5]` count as overlapping (`<=`) or non-overlapping (`<` in Meeting Rooms).',
    code: `# Sort by start time and merge overlapping intervals
intervals.sort(key=lambda iv: iv[0])  # order by start coordinate
merged = [intervals[0]]               # seed result with first interval

for s, e in intervals[1:]:
    if s <= merged[-1][1]:            # current overlaps the previous interval
        merged[-1][1] = max(merged[-1][1], e)  # extend end boundary
    else:
        merged.append([s, e])         # disjoint -> start a new interval
return merged`,
  },
  {
    topic: 'Math & Geometry',
    summary: 'Rotate matrices with transpose + reverse, split digits with divmod(x, 10), and square powers by half.',
    syntaxPoints: [
      '90° clockwise matrix rotation: transpose (`matrix[r][c], matrix[c][r] = ...`) then `row.reverse()`.',
      '`divmod(x, 10)` returns `(quotient, last_digit)` in one built-in call.',
      'In-place matrix mutation: assign back with slice syntax `matrix[:] = ...` so callers see changes.',
      'Fast exponentiation halves exponent each step (`exp // 2`) in O(log n) time.',
    ],
    gotcha: '`matrix = new_grid` only rebinds the local parameter! Use `matrix[:] = new_grid` to modify a matrix in-place.',
    code: `# 90-degree clockwise matrix rotation in O(1) extra space
n = len(matrix)
for r in range(n):
    for c in range(r + 1, n):       # swap strictly above main diagonal
        matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]

for row in matrix:
    row.reverse()                   # mirror each row horizontally

# Digit extraction via divmod
q, digit = divmod(num, 10)          # quotient = num // 10, digit = num % 10`,
  },
  {
    topic: 'Bit Manipulation',
    summary: 'Use XOR (^), bit masks (&, |, <<, >>), n & (n - 1), and Python int.bit_count() for O(1) bit ops.',
    syntaxPoints: [
      'XOR cancels pairs (`x ^ x == 0`) and preserves identity (`x ^ 0 == x`).',
      '`n & (n - 1)` strips the lowest set `1` bit in a single operation.',
      '`n.bit_count()` (Python 3.10+) or `bin(n).count("1")` counts 1-bits directly.',
      '`f"{n:032b}"` formats an integer padded to 32 binary bits.',
    ],
    gotcha: 'Python integers have infinite bits (no automatic 32-bit overflow), so bitwise addition with negatives needs `mask = 0xFFFFFFFF`.',
    code: `# Clear lowest set bit trick + 32-bit masking
ones = 0
while n:
    n &= n - 1                      # drops rightmost 1-bit each iteration
    ones += 1

# XOR cancellation to find unpaired value
single = 0
for x in nums:
    single ^= x                     # pairs cancel out (a ^ a = 0)`,
  },
];

export const TOPIC_SYNTAX_NOTES: TopicSyntaxNote[] = BASE_TOPIC_SYNTAX_NOTES.map((entry) => ({
  ...entry,
  ...TOPIC_SYNTAX_MULTI[entry.topic],
}));

export const TOPIC_SYNTAX_MAP: Record<string, TopicSyntaxNote> = Object.fromEntries(
  TOPIC_SYNTAX_NOTES.map((entry) => [entry.topic, entry]),
) as Record<TopicName, TopicSyntaxNote>;
