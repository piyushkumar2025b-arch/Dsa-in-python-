import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PYTHON_EXTRA_2: Record<string, SolutionApproach[]> = {
  'invert-binary-tree': [
    {
      title: 'Way 3: Iterative Stack DFS (No Recursion)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def invertTree(root):
    stack = [root]  # visit nodes iteratively with an explicit stack
    while stack:
        node = stack.pop()
        if not node: continue  # skip null children
        node.left, node.right = node.right, node.left  # flip children
        stack.append(node.left)
        stack.append(node.right)
    return root`,
    },
  ],
  'maximum-depth-of-binary-tree': [
    {
      title: 'Way 3: Iterative Stack DFS Tracking Depth',
      complexity: 'Time O(n) · Space O(h)',
      code: `def maxDepth(root) -> int:
    if not root: return 0
    stack = [(root, 1)]  # store (node, depth_so_far)
    best = 0
    while stack:  # repeat step until stopping condition is met
        node, depth = stack.pop()
        best = max(best, depth)  # update deepest level reached
        if node.left: stack.append((node.left, depth + 1))
        if node.right: stack.append((node.right, depth + 1))
    return best`,
    },
  ],
  'diameter-of-binary-tree': [
    {
      title: 'Way 3: Iterative Postorder Height Map (No Recursion)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def diameterOfBinaryTree(root) -> int:
    heights = {None: 0}  # node -> subtree height
    stack = [(root, False)]
    best = 0
    while stack:
        node, visited = stack.pop()
        if not node: continue
        if visited:  # children heights are ready now
            lh, rh = heights[node.left], heights[node.right]
            best = max(best, lh + rh)  # longest path through node
            heights[node] = 1 + max(lh, rh)
        else:        # push node first so it pops after both children
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return best`,
    },
  ],
  'balanced-binary-tree': [
    {
      title: 'Way 3: Iterative Postorder Balance Check',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isBalanced(root) -> bool:
    heights = {None: 0}
    stack = [(root, False)]
    while stack:  # repeat step until stopping condition is met
        node, ready = stack.pop()
        if not node: continue
        if ready:  # compare left and right heights bottom-up
            lh, rh = heights[node.left], heights[node.right]
            if abs(lh - rh) > 1: return False  # unbalanced node found
            heights[node] = 1 + max(lh, rh)
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return True`,
    },
  ],
  'same-tree': [
    {
      title: 'Way 3: Iterative Queue Pair Check',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def isSameTree(p, q) -> bool:
    queue = deque([(p, q)])  # compare matching node pairs level by level
    while queue:
        a, b = queue.popleft()
        if not a and not b: continue   # both null -> match
        if not a or not b or a.val != b.val:
            return False               # structure or value mismatch
        queue.append((a.left, b.left))
        queue.append((a.right, b.right))
    return True`,
    },
  ],
  'subtree-of-another-tree': [
    {
      title: 'Way 3: BFS Over Root + SameTree Helper',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def isSubtree(root, subRoot) -> bool:
    def same(a, b) -> bool:
        if not a and not b: return True
        if not a or not b or a.val != b.val: return False
        return same(a.left, b.left) and same(a.right, b.right)  # return final computed answer

    q = deque([root])
    while q:  # test every node in root as a candidate subtree start
        node = q.popleft()
        if not node: continue
        if same(node, subRoot): return True
        q.append(node.left); q.append(node.right)
    return False`,
    },
  ],
  'lowest-common-ancestor-of-a-bst': [
    {
      title: 'Way 3: Build Root-to-Node Paths (Works for Any Tree)',
      complexity: 'Time O(h) · Space O(h)',
      code: `def lowestCommonAncestor(root, p, q):
    def find_path(node, target):
        path = []
        while node:  # follow BST property to record ancestors
            path.append(node)
            if target.val < node.val: node = node.left
            elif target.val > node.val: node = node.right
            else: break
        return path  # return final computed answer

    p_path, q_path = find_path(root, p), find_path(root, q)
    lca = root
    for a, b in zip(p_path, q_path):  # last common node along both paths
        if a is b: lca = a
        else: break
    return lca  # return final computed answer`,
    },
  ],
  'binary-tree-level-order-traversal': [
    {
      title: 'Way 3: Iterative Stack DFS With Level Tracking',
      complexity: 'Time O(n) · Space O(n)',
      code: `def levelOrder(root) -> list[list[int]]:
    if not root: return []
    levels = []
    stack = [(root, 0)]  # (node, depth_level)
    while stack:
        node, lvl = stack.pop()
        if lvl == len(levels): levels.append([])  # create bucket for new depth
        levels[lvl].append(node.val)
        if node.right: stack.append((node.right, lvl + 1))  # push right first
        if node.left: stack.append((node.left, lvl + 1))    # so left pops first
    return levels`,
    },
  ],
  'binary-tree-right-side-view': [
    {
      title: 'Way 3: Level Order First, Then Take Last Value (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def rightSideView(root) -> list[int]:
    if not root: return []
    view = []
    q = deque([root])
    while q:
        level_vals = []
        for _ in range(len(q)):  # collect all values on current level
            node = q.popleft()
            level_vals.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        view.append(level_vals[-1])  # rightmost node is simply last in level
    return view`,
    },
  ],
  'count-good-nodes-in-binary-tree': [
    {
      title: 'Way 3: Level-Order BFS Carrying Path Max',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def goodNodes(root) -> int:
    count = 0
    q = deque([(root, root.val)])  # (node, max_value_from_root_to_node)
    while q:
        node, max_so_far = q.popleft()
        if node.val >= max_so_far: count += 1  # current node is "good"
        next_max = max(max_so_far, node.val)
        if node.left: q.append((node.left, next_max))
        if node.right: q.append((node.right, next_max))
    return count`,
    },
  ],
  'validate-binary-search-tree': [
    {
      title: 'Way 3: Iterative Inorder Traversal (Sorted Check)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isValidBST(root) -> bool:
    stack = []
    curr = root
    prev = float("-inf")  # previous inorder value must stay strictly smaller
    while curr or stack:
        while curr:  # repeat step until stopping condition is met
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        if curr.val <= prev: return False  # BST requires strictly increasing values
        prev = curr.val
        curr = curr.right
    return True`,
    },
  ],
  'kth-smallest-element-in-a-bst': [
    {
      title: 'Way 3: Collect All Inorder Values in List (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def kthSmallest(root, k: int) -> int:
    vals = []  # inorder traversal of BST visits nodes in sorted order
    def inorder(node):
        if not node: return
        inorder(node.left)
        vals.append(node.val)  # append node value in sorted sequence
        inorder(node.right)

    inorder(root)
    return vals[k - 1]         # 1-indexed k -> index k - 1`,
    },
  ],
  'construct-binary-tree-from-preorder-and-inorder-traversal': [
    {
      title: 'Way 3: Iterative Stack Construction',
      complexity: 'Time O(n) · Space O(n)',
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    root = TreeNode(preorder[0])  # first preorder item is always root
    stack = [root]
    in_idx = 0
    for val in preorder[1:]:
        node = TreeNode(val)
        if stack[-1].val != inorder[in_idx]:  # keep attaching as left child
            stack[-1].left = node
        else:  # pop finished subtrees until finding node needing right child
            while stack and stack[-1].val == inorder[in_idx]:
                parent = stack.pop()
                in_idx += 1
            parent.right = node
        stack.append(node)
    return root`,
    },
  ],
  'binary-tree-maximum-path-sum': [
    {
      title: 'Way 3: Iterative Postorder Gain DP',
      complexity: 'Time O(n) · Space O(n)',
      code: `def maxPathSum(root) -> int:
    gain = {None: 0}  # best downward single-branch gain from node
    best = float("-inf")
    stack = [(root, False)]
    while stack:
        node, ready = stack.pop()
        if not node: continue
        if ready:
            lg = max(gain[node.left], 0)   # drop negative child sums
            rg = max(gain[node.right], 0)
            best = max(best, node.val + lg + rg)  # arch path through node
            gain[node] = node.val + max(lg, rg)   # single branch to parent
        else:
            stack.append((node, True))
            stack.append((node.right, False)); stack.append((node.left, False))
    return best`,
    },
  ],
  'implement-trie': [
    {
      title: 'Way 3: Simple Set of Words + Prefix Scan (Easiest Idea)',
      complexity: 'Time O(n · L) startsWith · Space O(total chars)',
      code: `class Trie:
    def __init__(self):
        self.words = set()  # stores every inserted complete word

    def insert(self, word: str) -> None:
        self.words.add(word)  # O(L) insertion into set

    def search(self, word: str) -> bool:
        return word in self.words  # O(L) exact word lookup

    def startsWith(self, prefix: str) -> bool:
        # Check whether any stored word begins with prefix
        return any(w.startswith(prefix) for w in self.words)`,
    },
  ],
  'design-add-and-search-words-data-structure': [
    {
      title: 'Way 3: Bucket Words by Length (Easiest)',
      complexity: 'Time O(N · L) search · Space O(N · L)',
      code: `from collections import defaultdict

class WordDictionary:
    def __init__(self):
        self.by_len = defaultdict(list)  # group words by exact length

    def addWord(self, word: str) -> None:
        self.by_len[len(word)].append(word)  # save current item into result/state list

    def search(self, word: str) -> bool:
        for candidate in self.by_len[len(word)]:  # only compare same-length words
            if all(w == "." or w == c for w, c in zip(word, candidate)):
                return True
        return False`,
    },
  ],
  'word-search-ii': [
    {
      title: 'Way 3: Pruned Set of Remaining Words + DFS',
      complexity: 'Time O(M·N·4^L) · Space O(total chars)',
      code: `def findWords(board: list[list[str]], words: list[str]) -> list[str]:
    rows, cols = len(board), len(board[0])
    word_set = set(words)
    prefixes = {w[:i] for w in words for i in range(1, len(w) + 1)}  # valid prefixes
    found = set()

    def dfs(r, c, cur):
        if cur in word_set: found.add(cur)  # complete word matched
        if cur not in prefixes: return      # prune dead prefixes early
        ch, board[r][c] = board[r][c], "#"
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != "#":
                dfs(nr, nc, cur + board[nr][nc])
        board[r][c] = ch

    for r in range(rows):  # loop through each row or index in sequence
        for c in range(cols): dfs(r, c, board[r][c])
    return list(found)`,
    },
  ],
  'kth-largest-element-in-a-stream': [
    {
      title: 'Way 3: Binary Search Insert Into Sorted List (No Heap)',
      complexity: 'Time O(n) insert · Space O(n)',
      code: `import bisect

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.nums = sorted(nums)  # keep stream always sorted ascending

    def add(self, val: int) -> int:
        bisect.insort(self.nums, val)  # insert val in sorted position
        return self.nums[-self.k]      # kth largest sits k spots from the end`,
    },
  ],
  'last-stone-weight': [
    {
      title: 'Way 3: Bucket Counting Stones by Weight',
      complexity: 'Time O(n + W) · Space O(W)',
      code: `def lastStoneWeight(stones: list[int]) -> int:
    max_w = max(stones)
    buckets = [0] * (max_w + 1)  # buckets[w] = count of stones with weight w
    for s in stones: buckets[s] += 1
    big = 0
    for w in range(max_w, 0, -1):  # scan through each element one step at a time
        if buckets[w] == 0: continue
        if big == 0:
            buckets[w] %= 2  # equal pairs smash cleanly to 0
            if buckets[w] == 1: big = w
        else:
            buckets[w] -= 1
            diff = big - w   # leftover piece from smashing big against w
            big = 0
            if diff > w: big = diff
            else: buckets[diff] += 1
    return big`,
    },
  ],
  'k-closest-points-to-origin': [
    {
      title: 'Way 3: Compute (dist, point) Tuples + Sort (Easiest Step-by-Step)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    scored = []  # store (squared_distance, point)
    for x, y in points:
        dist = x * x + y * y  # no sqrt needed to compare distances
        scored.append((dist, [x, y]))
    scored.sort(key=lambda item: item[0])  # smallest distance first
    return [pt for _, pt in scored[:k]]`,
    },
  ],
  'kth-largest-element-in-an-array': [
    {
      title: 'Way 3: Quickselect Partition (Optimal Average O(n))',
      complexity: 'Time O(n) avg · Space O(n)',
      code: `import random

def findKthLargest(nums: list[int], k: int) -> int:
    pivot = random.choice(nums)  # split values relative to random pivot
    bigger = [x for x in nums if x > pivot]
    equal = [x for x in nums if x == pivot]
    smaller = [x for x in nums if x < pivot]

    if k <= len(bigger): return findKthLargest(bigger, k)
    if k <= len(bigger) + len(equal): return pivot  # kth sits inside equal group
    # return final computed answer
    return findKthLargest(smaller, k - len(bigger) - len(equal))`,
    },
  ],
  'task-scheduler': [
    {
      title: 'Way 3: Cooldown Queue + Max-Heap Simulation',
      complexity: 'Time O(total_time) · Space O(1)',
      code: `import heapq
from collections import Counter, deque

def leastInterval(tasks: list[str], n: int) -> int:
    heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(heap)  # always pick most frequent ready task
    cooldown = deque()   # (remaining_neg_count, ready_time)
    time = 0
    while heap or cooldown:
        time += 1
        if heap:
            left = heapq.heappop(heap) + 1
            if left < 0: cooldown.append((left, time + n))  # wait n slots
        if cooldown and cooldown[0][1] == time:
            heapq.heappush(heap, cooldown.popleft()[0])     # task ready again
    return time`,
    },
  ],
  'design-twitter': [
    {
      title: 'Way 3: Store Tweet Feed & Filter by Followed Set (Easiest)',
      complexity: 'Time O(T) getNewsFeed · Space O(T + F)',
      code: `from collections import defaultdict

class Twitter:
    def __init__(self):
        self.all_tweets = []  # chronological [(userId, tweetId)]
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.all_tweets.append((userId, tweetId))

    def getNewsFeed(self, userId: int) -> list[int]:
        allowed = self.following[userId] | {userId}  # self + followees
        feed = []
        for uid, tid in reversed(self.all_tweets):    # newest -> oldest
            if uid in allowed:
                feed.append(tid)
                if len(feed) == 10: break             # stop after 10 tweets
        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].discard(followeeId)`,
    },
  ],
  'find-median-from-data-stream': [
    {
      title: 'Way 3: Re-Sort List on Median Query (Simple Baseline)',
      complexity: 'Time O(n log n) findMedian · Space O(n)',
      code: `class MedianFinder:
    def __init__(self):
        self.nums = []  # store every incoming number

    def addNum(self, num: int) -> None:
        self.nums.append(num)  # O(1) append

    def findMedian(self) -> float:
        self.nums.sort()       # ensure elements are sorted before indexing
        mid = len(self.nums) // 2
        if len(self.nums) % 2: return float(self.nums[mid])
        return (self.nums[mid - 1] + self.nums[mid]) / 2`,
    },
  ],
  'subsets': [
    {
      title: 'Way 3: Bitmask Enumerating 0 .. 2^n - 1',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `def subsets(nums: list[int]) -> list[list[int]]:
    n = len(nums)
    res = []
    for mask in range(1 << n):  # each bit i decides whether nums[i] is included
        cur = []
        for i in range(n):  # scan through each element one step at a time
            if mask & (1 << i): cur.append(nums[i])
        res.append(cur)         # collect subset for this bitmask
    return res`,
    },
  ],
  'combination-sum': [
    {
      title: 'Way 3: Unbounded Knapsack DP Table (No Recursion)',
      complexity: 'Time O(target · n) · Space O(target)',
      code: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    dp = [[] for _ in range(target + 1)]
    dp[0] = [[]]  # one way (empty list) to sum to 0
    for c in candidates:  # scan through each element one step at a time
        for s in range(c, target + 1):  # add c onto every valid combination for s - c
            for prev in dp[s - c]:
                dp[s].append(prev + [c])
    return dp[target]`,
    },
  ],
  'permutations': [
    {
      title: 'Way 3: Iterative Insertion One Number at a Time',
      complexity: 'Time O(n · n!) · Space O(n!)',
      code: `def permute(nums: list[int]) -> list[list[int]]:
    perms = [[]]  # start with empty permutation
    for n in nums:
        next_perms = []
        for p in perms:
            for i in range(len(p) + 1):  # insert n at every possible slot
                next_perms.append(p[:i] + [n] + p[i:])
        perms = next_perms
    return perms  # return final computed answer`,
    },
  ],
  'subsets-ii': [
    {
      title: 'Way 3: Iterative Build-Up Avoiding Duplicate Expansions',
      complexity: 'Time O(n · 2ⁿ) · Space O(2ⁿ)',
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()  # group identical numbers side-by-side
    res = [[]]
    start = 0
    for i, n in enumerate(nums):
        # For duplicate n, only extend subsets created in the previous step
        idx = start if i > 0 and nums[i] == nums[i - 1] else 0
        start = len(res)
        for j in range(idx, len(res)):  # scan through each element one step at a time
            res.append(res[j] + [n])
    return res`,
    },
  ],
  'combination-sum-ii': [
    {
      title: 'Way 3: Pick-or-Skip Recursion Skipping Duplicates',
      complexity: 'Time O(2ⁿ) · Space O(n)',
      code: `def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []

    def dfs(i, path, total):
        if total == target: res.append(path.copy()); return
        if i == len(candidates) or total > target: return
        path.append(candidates[i])  # Choice 1: include candidates[i]
        dfs(i + 1, path, total + candidates[i])
        path.pop()
        while i + 1 < len(candidates) and candidates[i] == candidates[i + 1]:
            i += 1                  # Choice 2: skip all equal values
        dfs(i + 1, path, total)

    dfs(0, [], 0)  # recursively explore next branch or subproblem
    return res  # return final computed answer`,
    },
  ],
  'word-search': [
    {
      title: 'Way 3: DFS With Visited Set (No Board Mutation)',
      complexity: 'Time O(M·N·4^L) · Space O(L)',
      code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    seen = set()  # track cells currently on active DFS path

    def dfs(r, c, i):
        if i == len(word): return True
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in seen or board[r][c] != word[i]:
            return False  # condition failed — return false
        seen.add((r, c))  # lock cell for current path
        ok = any(dfs(r + dr, c + dc, i + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        seen.remove((r, c))
        return ok

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))`,
    },
  ],
  'palindrome-partitioning': [
    {
      title: 'Way 3: DP Memoized Partitioning (@cache)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `from functools import cache

def partition(s: str) -> list[list[str]]:
    @cache
    def dfs(start: int) -> list[list[str]]:
        if start == len(s): return [[]]  # one empty suffix partition
        res = []
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:      # prepend palindrome to suffix cuts
                for rest in dfs(end):
                    res.append([piece] + rest)  # save current item into result/state list
        return res

    return dfs(0)`,
    },
  ],
  'letter-combinations-of-a-phone-number': [
    {
      title: 'Way 3: Queue BFS Expansion',
      complexity: 'Time O(4ⁿ) · Space O(4ⁿ)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def letterCombinations(digits: str) -> list[str]:
    if not digits: return []
    phone = {"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}
    q = deque([""])  # build combinations level by level per digit
    for d in digits:
        for _ in range(len(q)):  # scan through each element one step at a time
            prefix = q.popleft()
            for ch in phone[d]: q.append(prefix + ch)
    return list(q)`,
    },
  ],
  'n-queens': [
    {
      title: 'Way 3: Simple Board Conflict Helper (Easiest to Read)',
      complexity: 'Time O(n!) · Space O(n²)',
      code: `def solveNQueens(n: int) -> list[list[str]]:
    board = [["."] * n for _ in range(n)]
    res = []

    def is_safe(r: int, c: int) -> bool:
        for prev_r in range(r):  # check column and both upper diagonals
            if board[prev_r][c] == "Q": return False
            diff = r - prev_r
            if c - diff >= 0 and board[prev_r][c - diff] == "Q": return False
            if c + diff < n and board[prev_r][c + diff] == "Q": return False
        return True  # all checks passed — return true

    def dfs(r: int):
        if r == n: res.append(["".join(row) for row in board]); return
        for c in range(n):  # scan through each element one step at a time
            if is_safe(r, c):
                board[r][c] = "Q"; dfs(r + 1); board[r][c] = "."

    dfs(0)  # recursively explore next branch or subproblem
    return res`,
    },
  ],
  'number-of-islands': [
    {
      title: 'Way 3: Iterative Stack DFS (Avoids Recursion Limit)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0
    for r in range(rows):  # loop through each row or index in sequence
        for c in range(cols):
            if grid[r][c] != "1": continue
            islands += 1
            stack = [(r, c)]  # flood-fill entire island using stack
            grid[r][c] = "0"
            while stack:  # repeat step until stopping condition is met
                cr, cc = stack.pop()
                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                        grid[nr][nc] = "0"; stack.append((nr, nc))
    return islands  # return final computed answer`,
    },
  ],
  'max-area-of-island': [
    {
      title: 'Way 3: Visited Set DFS (Preserves Input Grid)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    seen = set()  # keep grid untouched by storing visited cells

    def dfs(r: int, c: int) -> int:
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in seen or grid[r][c] == 0:
            return 0  # no valid match found — return default value
        seen.add((r, c))
        # return final computed answer
        return 1 + dfs(r+1, c) + dfs(r-1, c) + dfs(r, c+1) + dfs(r, c-1)

    return max((dfs(r, c) for r in range(rows) for c in range(cols)), default=0)`,
    },
  ],
  'clone-graph': [
    {
      title: 'Way 3: Two-Pass Gather All Nodes, Then Wire Neighbors (Easiest)',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def cloneGraph(node):
    if not node: return None
    clones = {node: Node(node.val)}  # Pass 1: discover & allocate all nodes
    q = deque([node])
    while q:
        cur = q.popleft()
        for nb in cur.neighbors:
            if nb not in clones:
                clones[nb] = Node(nb.val)
                q.append(nb)
    for orig, copy in clones.items():  # Pass 2: connect neighbor lists
        copy.neighbors = [clones[nb] for nb in orig.neighbors]
    return clones[node]`,
    },
  ],
  'walls-and-gates': [
    {
      title: 'Way 3: Run Separate BFS From Each Gate',
      complexity: 'Time O(G · M · N) · Space O(M · N)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def wallsAndGates(rooms: list[list[int]]) -> None:
    rows, cols = len(rooms), len(rooms[0])
    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] != 0: continue  # start fresh BFS from every gate 0
            q = deque([(r, c, 0)])
            while q:
                cr, cc, d = q.popleft()
                for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                    nr, nc = cr + dr, cc + dc
                    if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] > d + 1:
                        rooms[nr][nc] = d + 1  # found shorter path to room
                        q.append((nr, nc, d + 1))`,
    },
  ],
  'rotting-oranges': [
    {
      title: 'Way 3: Explicit Round-by-Round Simulation (Easiest)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    minutes = 0
    while True:
        to_rot = []  # fresh oranges adjacent to a rotten one this minute
        for r in range(rows):
            for c in range(cols):  # scan through each element one step at a time
                if grid[r][c] != 1: continue
                if any(0 <= r+dr < rows and 0 <= c+dc < cols and grid[r+dr][c+dc] == 2
                       for dr, dc in ((1,0),(-1,0),(0,1),(0,-1))):
                    to_rot.append((r, c))
        if not to_rot: break  # simulation stabilized
        for r, c in to_rot: grid[r][c] = 2
        minutes += 1
    return -1 if any(1 in row for row in grid) else minutes`,
    },
  ],
  'pacific-atlantic-water-flow': [
    {
      title: 'Way 3: Downhill Check From Every Cell (Easiest Logic)',
      complexity: 'Time O((M · N)²) · Space O(M · N)',
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])

    def can_reach(r: int, c: int, is_pacific: bool, seen: set) -> bool:
        if (is_pacific and (r == 0 or c == 0)) or (not is_pacific and (r == rows-1 or c == cols-1)):
            return True  # reached target ocean border
        seen.add((r, c))
        for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and heights[nr][nc] <= heights[r][c]:
                if can_reach(nr, nc, is_pacific, seen): return True
        return False  # condition failed — return false

    return [[r, c] for r in range(rows) for c in range(cols)  # return final computed answer
            if can_reach(r, c, True, set()) and can_reach(r, c, False, set())]`,
    },
  ],
  'surrounded-regions': [
    {
      title: 'Way 3: Iterative Stack Border Flood Fill',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])
    stack = []  # seed with every border "O"
    for r in range(rows):
        for c in range(cols):  # scan through each element one step at a time
            if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O":
                board[r][c] = "S"; stack.append((r, c))
    while stack:  # mark all border-connected "O" cells safe as "S"
        r, c = stack.pop()
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == "O":
                board[nr][nc] = "S"; stack.append((nr, nc))
    for r in range(rows):  # loop through each row or index in sequence
        for c in range(cols):
            board[r][c] = "O" if board[r][c] == "S" else "X"`,
    },
  ],
  'course-schedule': [
    {
      title: 'Way 3: Repeatedly Prune Zero-Prereq Courses (Easiest)',
      complexity: 'Time O(V · (V + E)) · Space O(V + E)',
      code: `def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    taken = set()
    while True:  # repeat step until stopping condition is met
        blocked = {course for course, pre in prerequisites if pre not in taken}
        ready = [c for c in range(numCourses) if c not in taken and c not in blocked]
        if not ready: break        # no more unlockable courses
        taken.update(ready)        # mark all unlocked courses as taken
    return len(taken) == numCourses`,
    },
  ],
  'course-schedule-ii': [
    {
      title: 'Way 3: Postorder DFS Topological Sort',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    prereqs = [[] for _ in range(numCourses)]
    for course, pre in prerequisites: prereqs[course].append(pre)
    state = [0] * numCourses  # 0=unvisited, 1=visiting, 2=done
    order = []

    def dfs(c: int) -> bool:
        if state[c] == 1: return False  # cycle detected
        if state[c] == 2: return True
        state[c] = 1
        for pre in prereqs[c]:  # scan through each element one step at a time
            if not dfs(pre): return False
        state[c] = 2
        order.append(c)  # append after all prerequisites finish
        return True

    return order if all(dfs(c) for c in range(numCourses)) else []`,
    },
  ],
  'graph-valid-tree': [
    {
      title: 'Way 3: BFS Connectivity + Edge Count Check (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1: return False  # a tree must have exactly n - 1 edges
    adj = [[] for _ in range(n)]
    for u, v in edges: adj[u].append(v); adj[v].append(u)
    seen = {0}
    q = deque([0])
    while q:  # verify all n nodes are reachable from node 0
        u = q.popleft()
        for v in adj[u]:
            if v not in seen: seen.add(v); q.append(v)
    return len(seen) == n`,
    },
  ],
  'number-of-connected-components-in-an-undirected-graph': [
    {
      title: 'Way 3: Iterative BFS Component Counter',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def countComponents(n: int, edges: list[list[int]]) -> int:
    adj = [[] for _ in range(n)]
    for u, v in edges: adj[u].append(v); adj[v].append(u)
    seen = set()
    components = 0
    for start in range(n):
        if start in seen: continue  # already belongs to an explored component
        components += 1
        q = deque([start]); seen.add(start)  # FIFO queue for level-by-level / BFS traversal
        while q:
            u = q.popleft()
            for v in adj[u]:  # scan through each element one step at a time
                if v not in seen: seen.add(v); q.append(v)
    return components`,
    },
  ],
  'redundant-connection': [
    {
      title: 'Way 3: Try Removing Edges From End & Check Reachability',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    adj = {i: set() for i in range(1, len(edges) + 1)}

    def connected(src: int, dst: int, seen: set) -> bool:
        if src == dst: return True
        seen.add(src)
        # return final computed answer
        return any(nb not in seen and connected(nb, dst, seen) for nb in adj[src])

    for u, v in edges:
        if connected(u, v, set()): return [u, v]  # u and v already connected -> cycle edge
        adj[u].add(v); adj[v].add(u)
    return []  # no valid match found — return default value`,
    },
  ],
  'word-ladder': [
    {
      title: 'Way 3: Direct 1-Letter Comparison BFS (No Wildcard Dict)',
      complexity: 'Time O(N² · L) · Space O(N)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    words = set(wordList)
    if endWord not in words: return 0
    q = deque([(beginWord, 1)])  # (current_word, steps)
    while q:
        word, steps = q.popleft()
        if word == endWord: return steps
        for i in range(len(word)):  # try swapping each position to 'a'..'z'
            for c in "abcdefghijklmnopqrstuvwxyz":
                nxt = word[:i] + c + word[i + 1 :]
                if nxt in words: words.remove(nxt); q.append((nxt, steps + 1))
    return 0`,
    },
  ],
  'reconstruct-itinerary': [
    {
      title: 'Way 3: Iterative Hierholzer Stack',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    adj = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):  # smallest lexical at list end
        adj[src].append(dst)
    stack, route = ["JFK"], []
    while stack:  # walk greedily until stuck, then record airport in reverse
        while adj[stack[-1]]:
            stack.append(adj[stack[-1]].pop())  # save current item into result/state list
        route.append(stack.pop())
    return route[::-1]`,
    },
  ],
  'min-cost-to-connect-all-points': [
    {
      title: 'Way 3: Prim Without Heap (Best O(V²) Dense Graph)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def minCostConnectPoints(points: list[list[int]]) -> int:
    n = len(points)
    min_dist = [float("inf")] * n  # cheapest edge to reach each point
    min_dist[0] = 0
    in_mst = [False] * n
    total = 0
    for _ in range(n):  # scan through each element one step at a time
        u = min((i for i in range(n) if not in_mst[i]), key=lambda i: min_dist[i])
        in_mst[u] = True
        total += min_dist[u]  # add chosen edge weight
        for v in range(n):
            if not in_mst[v]:
                d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                min_dist[v] = min(min_dist[v], d)
    return total`,
    },
  ],
  'network-delay-time': [
    {
      title: 'Way 3: Bellman-Ford Relaxation (Easiest Loop)',
      complexity: 'Time O(V · E) · Space O(V)',
      code: `def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    dist = [float("inf")] * (n + 1)
    dist[k] = 0  # source node has 0 delay
    for _ in range(n - 1):  # relax every edge up to n - 1 rounds
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    ans = max(dist[1:])  # slowest node determines total delay
    return -1 if ans == float("inf") else ans`,
    },
  ],
  'swim-in-rising-water': [
    {
      title: 'Way 3: Union-Find Cells Sorted by Elevation',
      complexity: 'Time O(N² log N) · Space O(N²)',
      code: `def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    parent = list(range(n * n))
    def find(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x  # return final computed answer

    cells = sorted((grid[r][c], r, c) for r in range(n) for c in range(n))
    seen = set()
    for t, r, c in cells:  # raise water level cell by cell in elevation order
        seen.add((r, c))
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if (nr, nc) in seen: parent[find(r*n + c)] = find(nr*n + nc)
        if find(0) == find(n * n - 1): return t  # start connected to end
    return 0  # no valid match found — return default value`,
    },
  ],
  'alien-dictionary': [
    {
      title: 'Way 3: Postorder DFS Topological Order',
      complexity: 'Time O(C) · Space O(1)',
      code: `def alienOrder(words: list[str]) -> str:
    adj = {c: set() for w in words for c in w}
    for w1, w2 in zip(words, words[1:]):
        if len(w1) > len(w2) and w1.startswith(w2): return ""  # invalid prefix
        for a, b in zip(w1, w2):
            if a != b: adj[a].add(b); break
    state, res = {}, []  # 1=visiting (cycle), 2=done

    def dfs(c: str) -> bool:
        if c in state: return state[c] == 2
        state[c] = 1
        if any(not dfs(nb) for nb in adj[c]): return False
        state[c] = 2; res.append(c)  # save current item into result/state list
        return True  # all checks passed — return true

    return "".join(reversed(res)) if all(dfs(c) for c in adj) else ""`,
    },
  ],
  'cheapest-flights-within-k-stops': [
    {
      title: 'Way 3: Min-Heap Dijkstra Tracking Stops',
      complexity: 'Time O(E · K log(E · K)) · Space O(V · K)',
      code: `import heapq

def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    adj = [[] for _ in range(n)]
    for u, v, w in flights: adj[u].append((v, w))
    best_stops = [float("inf")] * n  # min stops used to reach each city
    heap = [(0, src, 0)]             # (cost, city, stops_used)
    while heap:
        cost, u, stops = heapq.heappop(heap)
        if u == dst: return cost
        if stops > k or stops >= best_stops[u]: continue  # prune over-stop paths
        best_stops[u] = stops
        for v, w in adj[u]: heapq.heappush(heap, (cost + w, v, stops + 1))
    return -1`,
    },
  ],
};
