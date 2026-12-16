import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_2: Record<string, SolutionApproach[]> = {
  // ================= TREES (14) =================
  'invert-binary-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def invertTree(root):
    if not root:
        return None
    # Swap children then recursively invert subtrees
    root.left, root.right = root.right, root.left
    invertTree(root.left)
    invertTree(root.right)
    return root`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def invertTree(root):
    if not root:
        return None
    q = deque([root])
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left  # swap children
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    return root`,
    },
  ],

  'maximum-depth-of-binary-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def maxDepth(root) -> int:
    if not root:
        return 0
    # Depth = 1 (current node) + taller child depth
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    },
    {
      title: 'Way 2: Iterative Level-Order BFS',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def maxDepth(root) -> int:
    if not root:
        return 0
    q = deque([root])
    depth = 0
    while q:
        for _ in range(len(q)):  # finish one full level
            node = q.popleft()
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        depth += 1
    return depth`,
    },
  ],

  'diameter-of-binary-tree': [
    {
      title: 'Way 1: Single-Pass Height DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def diameterOfBinaryTree(root) -> int:
    best = 0

    def height(node) -> int:
        nonlocal best
        if not node:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)  # longest path through node
        return 1 + max(left, right)

    height(root)
    return best`,
    },
    {
      title: 'Way 2: Iterative Post-Order Stack (No Recursion)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def diameterOfBinaryTree(root) -> int:
    heights = {None: 0}
    stack = [(root, False)]
    best = 0
    while stack:
        node, visited = stack.pop()
        if not node:
            continue
        if visited:
            lh, rh = heights[node.left], heights[node.right]
            best = max(best, lh + rh)  # longest path through node
            heights[node] = 1 + max(lh, rh)
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return best`,
    },
  ],

  'balanced-binary-tree': [
    {
      title: 'Way 1: Bottom-Up DFS (Optimal One Pass)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isBalanced(root) -> bool:
    def dfs(node):
        if not node:
            return True, 0  # (is_balanced, height)
        ok_l, h_l = dfs(node.left)
        ok_r, h_r = dfs(node.right)
        balanced = ok_l and ok_r and abs(h_l - h_r) <= 1
        return balanced, 1 + max(h_l, h_r)

    return dfs(root)[0]`,
    },
    {
      title: 'Way 2: Sentinel -1 Height Return (Compact)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isBalanced(root) -> bool:
    def height(node) -> int:
        if not node:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        # Use -1 to bubble imbalance straight up
        if lh == -1 or rh == -1 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)

    return height(root) != -1`,
    },
  ],

  'same-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isSameTree(p, q) -> bool:
    if not p and not q:
        return True  # both null
    if not p or not q or p.val != q.val:
        return False
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
    },
    {
      title: 'Way 2: Iterative Queue Pair Check',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def isSameTree(p, q) -> bool:
    queue = deque([(p, q)])
    while queue:
        a, b = queue.popleft()
        if not a and not b:
            continue
        if not a or not b or a.val != b.val:  # structure or value mismatch
            return False
        queue.append((a.left, b.left))
        queue.append((a.right, b.right))
    return True`,
    },
  ],

  'subtree-of-another-tree': [
    {
      title: 'Way 1: Recursive Same-Tree Check (Simplest)',
      complexity: 'Time O(m · n) · Space O(h)',
      code: `def isSubtree(root, subRoot) -> bool:
    def same(a, b) -> bool:
        if not a and not b:
            return True
        if not a or not b or a.val != b.val:
            return False
        return same(a.left, b.left) and same(a.right, b.right)

    if not subRoot: return True
    if not root: return False
    if same(root, subRoot):  # check match starting at current node
        return True
    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)`,
    },
    {
      title: 'Way 2: Preorder String Serialization (Fast)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def isSubtree(root, subRoot) -> bool:
    def serialize(node) -> str:
        if not node:
            return ",#"  # explicit null marker prevents partial matches
        return f",{node.val}" + serialize(node.left) + serialize(node.right)

    return serialize(subRoot) in serialize(root)`,
    },
  ],

  'lowest-common-ancestor-of-a-bst': [
    {
      title: 'Way 1: Iterative BST Walk (Optimal O(1) Space)',
      complexity: 'Time O(h) · Space O(1)',
      code: `def lowestCommonAncestor(root, p, q):
    curr = root
    while curr:
        if p.val < curr.val and q.val < curr.val:
            curr = curr.left   # both in left subtree
        elif p.val > curr.val and q.val > curr.val:
            curr = curr.right  # both in right subtree
        else:
            return curr        # split point is the LCA`,
    },
    {
      title: 'Way 2: Recursive BST Walk',
      complexity: 'Time O(h) · Space O(h)',
      code: `def lowestCommonAncestor(root, p, q):
    if p.val < root.val and q.val < root.val:
        return lowestCommonAncestor(root.left, p, q)
    if p.val > root.val and q.val > root.val:
        return lowestCommonAncestor(root.right, p, q)
    return root  # split point between p and q is LCA`,
    },
  ],

  'binary-tree-level-order-traversal': [
    {
      title: 'Way 1: BFS Queue per Level (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def levelOrder(root) -> list[list[int]]:
    if not root:
        return []
    q = deque([root])
    res = []
    while q:
        level = []
        for _ in range(len(q)):  # process all nodes on current level
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
    },
    {
      title: 'Way 2: DFS with Depth Index',
      complexity: 'Time O(n) · Space O(n)',
      code: `def levelOrder(root) -> list[list[int]]:
    res = []

    def dfs(node, depth: int) -> None:
        if not node:
            return
        if depth == len(res):
            res.append([])  # start a new level bucket
        res[depth].append(node.val)
        dfs(node.left, depth + 1)
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return res`,
    },
  ],

  'binary-tree-right-side-view': [
    {
      title: 'Way 1: Level-Order BFS Taking Last Node (Simplest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def rightSideView(root) -> list[int]:
    if not root:
        return []
    q = deque([root])
    res = []
    while q:
        right_val = 0
        for _ in range(len(q)):
            node = q.popleft()
            right_val = node.val  # last node on level = rightmost visible
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(right_val)
    return res`,
    },
    {
      title: 'Way 2: Right-First DFS',
      complexity: 'Time O(n) · Space O(h)',
      code: `def rightSideView(root) -> list[int]:
    res = []

    def dfs(node, depth: int) -> None:
        if not node:
            return
        if depth == len(res):  # first visit at this depth is rightmost
            res.append(node.val)
        dfs(node.right, depth + 1)
        dfs(node.left, depth + 1)

    dfs(root, 0)
    return res`,
    },
  ],

  'count-good-nodes-in-binary-tree': [
    {
      title: 'Way 1: Recursive DFS Passing Max So Far (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def goodNodes(root) -> int:
    def dfs(node, max_val: int) -> int:
        if not node:
            return 0
        good = 1 if node.val >= max_val else 0  # no ancestor was larger
        new_max = max(max_val, node.val)
        return good + dfs(node.left, new_max) + dfs(node.right, new_max)

    return dfs(root, root.val)`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def goodNodes(root) -> int:
    q = deque([(root, root.val)])
    count = 0
    while q:
        node, max_val = q.popleft()
        if node.val >= max_val:  # no larger value seen on path
            count += 1
        nxt_max = max(max_val, node.val)
        if node.left: q.append((node.left, nxt_max))
        if node.right: q.append((node.right, nxt_max))
    return count`,
    },
  ],

  'validate-binary-search-tree': [
    {
      title: 'Way 1: Min/Max Bounds DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isValidBST(root) -> bool:
    def valid(node, low: float, high: float) -> bool:
        if not node:
            return True
        if not (low < node.val < high):  # must satisfy strict BST bounds
            return False
        return valid(node.left, low, node.val) and valid(node.right, node.val, high)

    return valid(root, float("-inf"), float("inf"))`,
    },
    {
      title: 'Way 2: Inorder Traversal Sorted Check (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isValidBST(root) -> bool:
    vals = []

    def inorder(node) -> None:
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)  # valid BST inorder is strictly increasing
        inorder(node.right)

    inorder(root)
    return all(vals[i] < vals[i + 1] for i in range(len(vals) - 1))`,
    },
  ],

  'kth-smallest-element-in-a-bst': [
    {
      title: 'Way 1: Iterative Inorder Stack (Optimal Early Stop)',
      complexity: 'Time O(h + k) · Space O(h)',
      code: `def kthSmallest(root, k: int) -> int:
    stack = []
    curr = root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()  # visit nodes in ascending BST order
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right`,
    },
    {
      title: 'Way 2: Collect Inorder List (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def kthSmallest(root, k: int) -> int:
    vals = []

    def inorder(node) -> None:
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)  # inorder yields sorted BST values
        inorder(node.right)

    inorder(root)
    return vals[k - 1]`,
    },
  ],

  'construct-binary-tree-from-preorder-and-inorder-traversal': [
    {
      title: 'Way 1: Index Map + Slice Bounds (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    idx_map = {val: i for i, val in enumerate(inorder)}
    pre_i = 0

    def build(l: int, r: int):
        nonlocal pre_i
        if l > r:
            return None
        val = preorder[pre_i]  # next root from preorder
        pre_i += 1
        root = TreeNode(val)
        mid = idx_map[val]     # split left & right subtrees in inorder
        root.left = build(l, mid - 1)
        root.right = build(mid + 1, r)
        return root

    return build(0, len(inorder) - 1)`,
    },
    {
      title: 'Way 2: List Slicing Recursion (Easiest to Read)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    if not preorder or not inorder:
        return None
    root = TreeNode(preorder[0])
    mid = inorder.index(preorder[0])  # size of left subtree = mid
    root.left = buildTree(preorder[1 : mid + 1], inorder[:mid])
    root.right = buildTree(preorder[mid + 1 :], inorder[mid + 1 :])
    return root`,
    },
  ],

  'binary-tree-maximum-path-sum': [
    {
      title: 'Way 1: Post-Order Gain DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def maxPathSum(root) -> int:
    best = root.val

    def dfs(node) -> int:
        nonlocal best
        if not node:
            return 0
        left = max(dfs(node.left), 0)   # drop negative child sums
        right = max(dfs(node.right), 0)
        best = max(best, node.val + left + right)  # arch path through node
        return node.val + max(left, right)         # max single branch up

    dfs(root)
    return best`,
    },
    {
      title: 'Way 2: Iterative Post-Order Stack',
      complexity: 'Time O(n) · Space O(n)',
      code: `def maxPathSum(root) -> int:
    gain = {None: 0}
    stack = [(root, False)]
    best = root.val
    while stack:
        node, visited = stack.pop()
        if not node: continue
        if visited:
            l = max(gain[node.left], 0)
            r = max(gain[node.right], 0)
            best = max(best, node.val + l + r)  # arch path through node
            gain[node] = node.val + max(l, r)
        else:
            stack.extend([(node, True), (node.right, False), (node.left, False)])
    return best`,
    },
  ],

  // ================= TRIES (3) =================
  'implement-trie': [
    {
      title: 'Way 1: TrieNode Class (Clean OOP)',
      complexity: 'Time O(L) per op · Space O(total chars)',
      code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        curr = self.root
        for ch in word:
            curr = curr.children.setdefault(ch, TrieNode())  # create branch if missing
        curr.end = True

    def search(self, word: str) -> bool:
        curr = self.root
        for ch in word:
            if ch not in curr.children: return False
            curr = curr.children[ch]
        return curr.end

    def startsWith(self, prefix: str) -> bool:
        curr = self.root
        for ch in prefix:
            if ch not in curr.children: return False
            curr = curr.children[ch]
        return True`,
    },
    {
      title: 'Way 2: Nested Dictionaries (Shortest Python)',
      complexity: 'Time O(L) per op · Space O(total chars)',
      code: `class Trie:
    def __init__(self):
        self.root = {}  # nested dicts with "#" as end marker

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True

    def search(self, word: str) -> bool:
        node = self.root
        for ch in word:
            if ch not in node: return False
            node = node[ch]
        return "#" in node

    def startsWith(self, prefix: str) -> bool:
        node = self.root
        for ch in prefix:
            if ch not in node: return False
            node = node[ch]
        return True`,
    },
  ],

  'design-add-and-search-words-data-structure': [
    {
      title: 'Way 1: Trie + Wildcard DFS (Optimal)',
      complexity: 'Time O(L) insert · Space O(total chars)',
      code: `class WordDictionary:
    def __init__(self):
        self.root = {}

    def addWord(self, word: str) -> None:
        curr = self.root
        for ch in word:
            curr = curr.setdefault(ch, {})
        curr["$"] = True  # marks word end

    def search(self, word: str) -> bool:
        def dfs(i: int, node: dict) -> bool:
            if i == len(word):
                return "$" in node
            ch = word[i]
            if ch == ".":  # wildcard matches any branch
                return any(dfs(i + 1, child) for k, child in node.items() if k != "$")
            return ch in node and dfs(i + 1, node[ch])

        return dfs(0, self.root)`,
    },
    {
      title: 'Way 2: Length-Bucketed Words (Easiest Without Trie)',
      complexity: 'Time O(1) add · O(N · L) search',
      code: `from collections import defaultdict

class WordDictionary:
    def __init__(self):
        self.by_len = defaultdict(list)  # group words by exact length

    def addWord(self, word: str) -> None:
        self.by_len[len(word)].append(word)

    def search(self, word: str) -> bool:
        for cand in self.by_len[len(word)]:
            if all(w == "." or w == c for w, c in zip(word, cand)):
                return True
        return False`,
    },
  ],

  'word-search-ii': [
    {
      title: 'Way 1: Trie + Pruned Board DFS (Optimal)',
      complexity: 'Time O(M·N·4^L) · Space O(total word chars)',
      code: `def findWords(board: list[list[str]], words: list[str]) -> list[str]:
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["$"] = w

    rows, cols = len(board), len(board[0])
    res = []

    def dfs(r: int, c: int, parent: dict) -> None:
        ch = board[r][c]
        node = parent[ch]
        if "$" in node:
            res.append(node.pop("$"))  # avoid duplicate matches
        board[r][c] = "#"
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:
                dfs(nr, nc, node)
        board[r][c] = ch
        if not node:
            parent.pop(ch)  # prune empty branches

    for r in range(rows):
        for c in range(cols):
            if board[r][c] in root:
                dfs(r, c, root)
    return res`,
    },
    {
      title: 'Way 2: Reuse Word Search Per Word (Easiest)',
      complexity: 'Time O(W·M·N·4^L) · Space O(L)',
      code: `def findWords(board: list[list[str]], words: list[str]) -> list[str]:
    rows, cols = len(board), len(board[0])

    def exists(word: str) -> bool:
        def dfs(r: int, c: int, k: int) -> bool:
            if k == len(word): return True
            if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[k]:
                return False
            tmp, board[r][c] = board[r][c], "#"  # mark visited cell temporarily
            ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
            board[r][c] = tmp
            return ok
        return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))

    return [w for w in words if exists(w)]`,
    },
  ],

  // ================= HEAP / PRIORITY QUEUE (7) =================
  'kth-largest-element-in-a-stream': [
    {
      title: 'Way 1: Size-k Min-Heap (Optimal)',
      complexity: 'Time O(log k) add · Space O(k)',
      code: `import heapq

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.heap = nums
        heapq.heapify(self.heap)
        while len(self.heap) > k:  # keep only k largest values
            heapq.heappop(self.heap)

    def add(self, val: int) -> int:
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]  # smallest of top k = kth largest`,
    },
    {
      title: 'Way 2: Sorted List + insort (Easiest)',
      complexity: 'Time O(n) add · Space O(n)',
      code: `import bisect

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.nums = sorted(nums)  # keep stream sorted ascending

    def add(self, val: int) -> int:
        bisect.insort(self.nums, val)
        return self.nums[-self.k]`,
    },
  ],

  'last-stone-weight': [
    {
      title: 'Way 1: Max-Heap via Negated Values (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def lastStoneWeight(stones: list[int]) -> int:
    heap = [-s for s in stones]  # negate to simulate max-heap
    heapq.heapify(heap)
    while len(heap) > 1:
        first = -heapq.heappop(heap)
        second = -heapq.heappop(heap)
        if first != second:
            heapq.heappush(heap, -(first - second))
    return -heap[0] if heap else 0`,
    },
    {
      title: 'Way 2: Sort Each Round (Easiest)',
      complexity: 'Time O(n² log n) · Space O(1)',
      code: `def lastStoneWeight(stones: list[int]) -> int:
    while len(stones) > 1:
        stones.sort()  # two heaviest stones are at the end
        y = stones.pop()
        x = stones.pop()
        if y != x:
            stones.append(y - x)
    return stones[0] if stones else 0`,
    },
  ],

  'k-closest-points-to-origin': [
    {
      title: 'Way 1: heapq.nsmallest (Simplest & Optimal)',
      complexity: 'Time O(n log k) · Space O(k)',
      code: `import heapq

def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    # Compare squared distance x^2 + y^2 (avoids square root)
    return heapq.nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])`,
    },
    {
      title: 'Way 2: Sort by Distance (Easiest One-Liner)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    # Sort all points by squared distance and take first k
    return sorted(points, key=lambda p: p[0] ** 2 + p[1] ** 2)[:k]`,
    },
  ],

  'kth-largest-element-in-an-array': [
    {
      title: 'Way 1: Size-k Min-Heap (Optimal Heap)',
      complexity: 'Time O(n log k) · Space O(k)',
      code: `import heapq

def findKthLargest(nums: list[int], k: int) -> int:
    heap = nums[:k]
    heapq.heapify(heap)
    for n in nums[k:]:
        if n > heap[0]:  # replace smallest of top k
            heapq.heapreplace(heap, n)
    return heap[0]`,
    },
    {
      title: 'Way 2: Sort Descending (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def findKthLargest(nums: list[int], k: int) -> int:
    # Sort ascending and index k from the end
    return sorted(nums)[-k]`,
    },
  ],

  'task-scheduler': [
    {
      title: 'Way 1: Math Formula (Simplest & O(n))',
      complexity: 'Time O(n) · Space O(1)',
      code: `from collections import Counter

def leastInterval(tasks: list[str], n: int) -> int:
    counts = list(Counter(tasks).values())
    max_freq = max(counts)
    ties = counts.count(max_freq)  # how many tasks share max frequency
    # Schedule max_freq blocks of size (n + 1), or len(tasks) if no idle needed
    return max(len(tasks), (max_freq - 1) * (n + 1) + ties)`,
    },
    {
      title: 'Way 2: Max-Heap + Cooldown Queue (Simulation)',
      complexity: 'Time O(time) · Space O(1)',
      code: `from collections import Counter, deque
import heapq

def leastInterval(tasks: list[str], n: int) -> int:
    heap = [-cnt for cnt in Counter(tasks).values()]
    heapq.heapify(heap)
    cooldown = deque()  # (neg_count, ready_time)
    time = 0
    while heap or cooldown:
        time += 1
        if heap:
            cnt = heapq.heappop(heap) + 1
            if cnt < 0: cooldown.append((cnt, time + n))
        if cooldown and cooldown[0][1] == time:
            heapq.heappush(heap, cooldown.popleft()[0])
    return time`,
    },
  ],

  'design-twitter': [
    {
      title: 'Way 1: Min-Heap K-Way Merge (Optimal)',
      complexity: 'Time O(F log F) newsFeed · Space O(tweets + follows)',
      code: `from collections import defaultdict
import heapq

class Twitter:
    def __init__(self):
        self.time = 0  # decrement so newest has smallest key
        self.tweets = defaultdict(list)
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.time -= 1
        self.tweets[userId].append((self.time, tweetId))

    def getNewsFeed(self, userId: int) -> list[int]:
        heap = []
        for uid in self.following[userId] | {userId}:
            if self.tweets[uid]:
                idx = len(self.tweets[uid]) - 1
                t, tid = self.tweets[uid][idx]
                heapq.heappush(heap, (t, tid, uid, idx))
        feed = []
        while heap and len(feed) < 10:
            _, tid, uid, idx = heapq.heappop(heap)
            feed.append(tid)
            if idx > 0:
                nt, ntid = self.tweets[uid][idx - 1]
                heapq.heappush(heap, (nt, ntid, uid, idx - 1))
        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].discard(followeeId)`,
    },
    {
      title: 'Way 2: Global Tweet Log Scan (Easiest)',
      complexity: 'Time O(total tweets) newsFeed · Space O(tweets)',
      code: `from collections import defaultdict

class Twitter:
    def __init__(self):
        self.posts = []  # (userId, tweetId) in chronological order
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.posts.append((userId, tweetId))

    def getNewsFeed(self, userId: int) -> list[int]:
        allowed = self.following[userId] | {userId}
        feed = []
        for uid, tid in reversed(self.posts):  # walk newest to oldest
            if uid in allowed:
                feed.append(tid)
                if len(feed) == 10: break
        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].discard(followeeId)`,
    },
  ],

  'find-median-from-data-stream': [
    {
      title: 'Way 1: Two Heaps (Optimal)',
      complexity: 'Time O(log n) add · O(1) median',
      code: `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap (negated) for lower half
        self.large = []  # min-heap for upper half

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2`,
    },
    {
      title: 'Way 2: Sorted List + insort (Easiest)',
      complexity: 'Time O(n) add · O(1) median',
      code: `import bisect

class MedianFinder:
    def __init__(self):
        self.nums = []

    def addNum(self, num: int) -> None:
        bisect.insort(self.nums, num)  # maintain sorted list

    def findMedian(self) -> float:
        n = len(self.nums)
        mid = n // 2
        if n % 2 == 1:
            return float(self.nums[mid])
        return (self.nums[mid - 1] + self.nums[mid]) / 2`,
    },
  ],

  // ================= BACKTRACKING (9) =================
  'subsets': [
    {
      title: 'Way 1: Iterative Cascading (Easiest)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `def subsets(nums: list[int]) -> list[list[int]]:
    res = [[]]
    for n in nums:
        # Clone every existing subset and append n
        res += [curr + [n] for curr in res]
    return res`,
    },
    {
      title: 'Way 2: Backtracking Include / Exclude DFS',
      complexity: 'Time O(n · 2ⁿ) · Space O(n)',
      code: `def subsets(nums: list[int]) -> list[list[int]]:
    res, path = [], []

    def dfs(i: int) -> None:
        if i == len(nums):
            res.append(path.copy())
            return
        path.append(nums[i])  # include nums[i]
        dfs(i + 1)
        path.pop()            # exclude nums[i]
        dfs(i + 1)

    dfs(0)
    return res`,
    },
  ],

  'combination-sum': [
    {
      title: 'Way 1: Include / Skip Backtracking (Optimal)',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    res = []

    def dfs(i: int, path: list[int], total: int) -> None:
        if total == target:
            res.append(path.copy())
            return
        if i == len(candidates) or total > target:
            return
        path.append(candidates[i])
        dfs(i, path, total + candidates[i])  # reuse same index
        path.pop()
        dfs(i + 1, path, total)              # move to next candidate

    dfs(0, [], 0)
    return res`,
    },
    {
      title: 'Way 2: For-Loop Backtracking',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
    res = []

    def dfs(start: int, path: list[int], remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            if candidates[i] <= remain:
                path.append(candidates[i])
                dfs(i, path, remain - candidates[i])  # allow reusing index i
                path.pop()

    dfs(0, [], target)
    return res`,
    },
  ],

  'permutations': [
    {
      title: 'Way 1: Backtracking with Used Set (Optimal)',
      complexity: 'Time O(n · n!) · Space O(n)',
      code: `def permute(nums: list[int]) -> list[list[int]]:
    res = []

    def dfs(path: list[int], used: set[int]) -> None:
        if len(path) == len(nums):
            res.append(path.copy())
            return
        for n in nums:
            if n not in used:  # pick any unused element next
                used.add(n); path.append(n)
                dfs(path, used)
                path.pop(); used.remove(n)

    dfs([], set())
    return res`,
    },
    {
      title: 'Way 2: itertools.permutations (Simplest Python)',
      complexity: 'Time O(n · n!) · Space O(n!)',
      code: `import itertools

def permute(nums: list[int]) -> list[list[int]]:
    # Built-in C-level permutation generator
    return [list(p) for p in itertools.permutations(nums)]`,
    },
  ],

  'subsets-ii': [
    {
      title: 'Way 1: Sort + Skip Duplicates DFS (Optimal)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n)',
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()  # group identical values together
    res = []

    def dfs(i: int, path: list[int]) -> None:
        if i == len(nums):
            res.append(path.copy())
            return
        path.append(nums[i])
        dfs(i + 1, path)
        path.pop()
        while i + 1 < len(nums) and nums[i] == nums[i + 1]:
            i += 1  # skip duplicate values when excluding
        dfs(i + 1, path)

    dfs(0, [])
    return res`,
    },
    {
      title: 'Way 2: Iterative Set Deduplication (Easiest)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = {()}  # tuple set automatically removes duplicate subsets
    for n in nums:
        res |= {curr + (n,) for curr in res}
    return [list(s) for s in res]`,
    },
  ],

  'combination-sum-ii': [
    {
      title: 'Way 1: Sort + Level-Skip Backtracking (Optimal)',
      complexity: 'Time O(2ⁿ) · Space O(n)',
      code: `def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    res = []

    def dfs(start: int, path: list[int], remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue  # avoid duplicate combinations at this depth
            if candidates[i] > remain:
                break
            path.append(candidates[i])
            dfs(i + 1, path, remain - candidates[i])
            path.pop()

    dfs(0, [], target)
    return res`,
    },
    {
      title: 'Way 2: Frequency Counter Backtracking',
      complexity: 'Time O(2ⁿ) · Space O(n)',
      code: `from collections import Counter

def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    items = list(Counter(candidates).items())  # (value, max_count)
    res = []

    def dfs(idx: int, path: list[int], remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        if idx == len(items) or remain < 0:
            return
        val, max_cnt = items[idx]
        for cnt in range(max_cnt + 1):  # pick 0..max_cnt copies of val
            dfs(idx + 1, path + [val] * cnt, remain - val * cnt)

    dfs(0, [], target)
    return res`,
    },
  ],

  'word-search': [
    {
      title: 'Way 1: In-Place Grid Backtracking (Optimal)',
      complexity: 'Time O(M·N·4^L) · Space O(L)',
      code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, k: int) -> bool:
        if k == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[k]:
            return False
        tmp, board[r][c] = board[r][c], "#"  # mark cell visited
        found = (
            dfs(r + 1, c, k + 1) or dfs(r - 1, c, k + 1)
            or dfs(r, c + 1, k + 1) or dfs(r, c - 1, k + 1)
        )
        board[r][c] = tmp  # restore cell
        return found

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))`,
    },
    {
      title: 'Way 2: Visited Set Backtracking (No Grid Mutation)',
      complexity: 'Time O(M·N·4^L) · Space O(L)',
      code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    path = set()

    def dfs(r: int, c: int, k: int) -> bool:
        if k == len(word): return True
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in path or board[r][c] != word[k]:
            return False
        path.add((r, c))  # mark cell in current recursion path
        ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        path.remove((r, c))
        return ok

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))`,
    },
  ],

  'palindrome-partitioning': [
    {
      title: 'Way 1: Slice Palindrome Check + Backtracking (Simplest)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n)',
      code: `def partition(s: str) -> list[list[str]]:
    res = []

    def dfs(start: int, path: list[str]) -> None:
        if start == len(s):
            res.append(path.copy())
            return
        for end in range(start, len(s)):
            sub = s[start : end + 1]
            if sub == sub[::-1]:  # only cut if piece is a palindrome
                path.append(sub)
                dfs(end + 1, path)
                path.pop()

    dfs(0, [])
    return res`,
    },
    {
      title: 'Way 2: Memoized Partitioning (@cache)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `from functools import cache

def partition(s: str) -> list[list[str]]:
    @cache
    def solve(start: int) -> list[list[str]]:
        if start == len(s):
            return [[]]
        res = []
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:  # cut only on palindrome prefix
                for rest in solve(end):
                    res.append([piece] + rest)
        return res

    return solve(0)`,
    },
  ],

  'letter-combinations-of-a-phone-number': [
    {
      title: 'Way 1: Iterative Expansion (Simplest)',
      complexity: 'Time O(4ⁿ · n) · Space O(4ⁿ)',
      code: `def letterCombinations(digits: str) -> list[str]:
    if not digits:
        return []
    phone = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }
    res = [""]
    for d in digits:
        # Append each letter for digit d onto existing strings
        res = [prefix + ch for prefix in res for ch in phone[d]]
    return res`,
    },
    {
      title: 'Way 2: Recursive Backtracking',
      complexity: 'Time O(4ⁿ · n) · Space O(n)',
      code: `def letterCombinations(digits: str) -> list[str]:
    if not digits: return []
    phone = {"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}
    res = []

    def dfs(i: int, cur: str) -> None:
        if i == len(digits):
            res.append(cur)
            return
        for ch in phone[digits[i]]:  # branch for each mapped letter
            dfs(i + 1, cur + ch)

    dfs(0, "")
    return res`,
    },
  ],

  'n-queens': [
    {
      title: 'Way 1: Row-by-Row Backtracking + Sets (Optimal)',
      complexity: 'Time O(n!) · Space O(n²)',
      code: `def solveNQueens(n: int) -> list[list[str]]:
    cols, pos_diag, neg_diag = set(), set(), set()
    board = [["."] * n for _ in range(n)]
    res = []

    def dfs(r: int) -> None:
        if r == n:
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r + c) in pos_diag or (r - c) in neg_diag:
                continue  # attacked column or diagonal
            cols.add(c); pos_diag.add(r + c); neg_diag.add(r - c)
            board[r][c] = "Q"
            dfs(r + 1)
            board[r][c] = "."
            cols.remove(c); pos_diag.remove(r + c); neg_diag.remove(r - c)

    dfs(0)
    return res`,
    },
    {
      title: 'Way 2: Compact Column-Index List (Easiest)',
      complexity: 'Time O(n!) · Space O(n)',
      code: `def solveNQueens(n: int) -> list[list[str]]:
    res = []

    def dfs(queens: list[int], diag1: set[int], diag2: set[int]) -> None:
        r = len(queens)
        if r == n:
            res.append(["." * c + "Q" + "." * (n - c - 1) for c in queens])
            return
        for c in range(n):
            if c not in queens and (r + c) not in diag1 and (r - c) not in diag2:  # safe square
                dfs(queens + [c], diag1 | {r + c}, diag2 | {r - c})

    dfs([], set(), set())
    return res`,
    },
  ],

  // ================= GRAPHS (13) =================
  'number-of-islands': [
    {
      title: 'Way 1: Recursive Flood-Fill DFS (Simplest)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def sink(r: int, c: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":
            return
        grid[r][c] = "0"  # mark land visited by sinking it
        sink(r + 1, c); sink(r - 1, c)
        sink(r, c + 1); sink(r, c - 1)

    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                sink(r, c)
    return islands`,
    },
    {
      title: 'Way 2: Iterative Queue BFS',
      complexity: 'Time O(M · N) · Space O(min(M, N))',
      code: `from collections import deque

def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                grid[r][c] = "0"  # sink island start before BFS
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                            grid[nr][nc] = "0"
                            q.append((nr, nc))
    return islands`,
    },
  ],

  'max-area-of-island': [
    {
      title: 'Way 1: Recursive Area DFS (Simplest)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def area(r: int, c: int) -> int:
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == 0:
            return 0
        grid[r][c] = 0  # sink cell so it isn't recounted
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)

    return max((area(r, c) for r in range(rows) for c in range(cols)), default=0)`,
    },
    {
      title: 'Way 2: Iterative Stack DFS',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                grid[r][c] = 0  # sink cell to avoid recounting
                stack, cur = [(r, c)], 0
                while stack:
                    cr, cc = stack.pop()
                    cur += 1
                    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                            grid[nr][nc] = 0
                            stack.append((nr, nc))
                best = max(best, cur)
    return best`,
    },
  ],

  'clone-graph': [
    {
      title: 'Way 1: Hash Map + Recursive DFS (Simplest)',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `def cloneGraph(node):
    if not node:
        return None
    clones = {}  # original node -> cloned node

    def dfs(curr):
        if curr in clones:
            return clones[curr]
        copy = clones[curr] = Node(curr.val)  # save before recursing
        for nei in curr.neighbors:
            copy.neighbors.append(dfs(nei))
        return copy

    return dfs(node)`,
    },
    {
      title: 'Way 2: Hash Map + BFS Queue',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `from collections import deque

def cloneGraph(node):
    if not node:
        return None
    clones = {node: Node(node.val)}
    q = deque([node])
    while q:
        curr = q.popleft()
        for nei in curr.neighbors:
            if nei not in clones:
                clones[nei] = Node(nei.val)  # clone neighbor on first discovery
                q.append(nei)
            clones[curr].neighbors.append(clones[nei])
    return clones[node]`,
    },
  ],

  'walls-and-gates': [
    {
      title: 'Way 1: Multi-Source BFS From All Gates (Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque

def wallsAndGates(rooms: list[list[int]]) -> None:
    rows, cols = len(rooms), len(rooms[0])
    INF = 2147483647
    # Enqueue all gates (0) simultaneously
    q = deque((r, c) for r in range(rows) for c in range(cols) if rooms[r][c] == 0)

    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1
                q.append((nr, nc))`,
    },
    {
      title: 'Way 2: DFS From Each Gate',
      complexity: 'Time O(G · M · N) · Space O(M · N)',
      code: `def wallsAndGates(rooms: list[list[int]]) -> None:
    rows, cols = len(rooms), len(rooms[0])

    def dfs(r: int, c: int, dist: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or rooms[r][c] < dist:
            return  # hit wall (-1) or already shorter path
        rooms[r][c] = dist
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, dist + 1)

    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:
                dfs(r, c, 0)`,
    },
  ],

  'rotting-oranges': [
    {
      title: 'Way 1: Multi-Source Level BFS (Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque

def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2: q.append((r, c))
            elif grid[r][c] == 1: fresh += 1

    minutes = 0
    while q and fresh > 0:
        for _ in range(len(q)):  # 1 minute wave
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1`,
    },
    {
      title: 'Way 2: Store (r, c, minute) in Queue',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque

def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque((r, c, 0) for r in range(rows) for c in range(cols) if grid[r][c] == 2)  # initial rotten sources
    fresh = sum(cell == 1 for row in grid for cell in row)
    elapsed = 0
    while q:
        r, c, t = q.popleft()
        elapsed = t
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                q.append((nr, nc, t + 1))
    return elapsed if fresh == 0 else -1`,
    },
  ],

  'pacific-atlantic-water-flow': [
    {
      title: 'Way 1: Uphill DFS From Ocean Borders (Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])
    pac, atl = set(), set()

    def dfs(r: int, c: int, visited: set, prev_h: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in visited or heights[r][c] < prev_h:
            return
        visited.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, visited, heights[r][c])

    for c in range(cols):
        dfs(0, c, pac, heights[0][c])
        dfs(rows - 1, c, atl, heights[rows - 1][c])
    for r in range(rows):
        dfs(r, 0, pac, heights[r][0])
        dfs(r, cols - 1, atl, heights[r][cols - 1])

    return [[r, c] for r, c in pac & atl]  # intersection reaches both oceans`,
    },
    {
      title: 'Way 2: Uphill BFS From Ocean Borders',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque

def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])

    def bfs(starts: list[tuple[int, int]]) -> set[tuple[int, int]]:
        seen = set(starts)
        q = deque(starts)
        while q:
            r, c = q.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and heights[nr][nc] >= heights[r][c]:  # flow uphill
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return seen

    pac = bfs([(0, c) for c in range(cols)] + [(r, 0) for r in range(rows)])
    atl = bfs([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows)])
    return [[r, c] for r, c in pac & atl]`,
    },
  ],

  'surrounded-regions': [
    {
      title: 'Way 1: Border-Escape DFS (Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])

    def mark_safe(r: int, c: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != "O":
            return
        board[r][c] = "T"  # temporarily mark border-connected "O"
        mark_safe(r + 1, c); mark_safe(r - 1, c)
        mark_safe(r, c + 1); mark_safe(r, c - 1)

    for r in range(rows):
        mark_safe(r, 0); mark_safe(r, cols - 1)
    for c in range(cols):
        mark_safe(0, c); mark_safe(rows - 1, c)

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O": board[r][c] = "X"
            elif board[r][c] == "T": board[r][c] = "O"`,
    },
    {
      title: 'Way 2: Border-Escape BFS Queue',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque

def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])
    q = deque()
    for r in range(rows):
        for c in range(cols):
            if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O":
                board[r][c] = "T"  # safe border-connected O
                q.append((r, c))
    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == "O":
                board[nr][nc] = "T"
                q.append((nr, nc))
    for r in range(rows):
        for c in range(cols):
            board[r][c] = "O" if board[r][c] == "T" else "X"`,
    },
  ],

  'course-schedule': [
    {
      title: 'Way 1: Kahn BFS Topological Sort (Simplest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque

def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    adj = defaultdict(list)
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1

    q = deque(i for i in range(numCourses) if indeg[i] == 0)  # courses with no prereqs
    taken = 0
    while q:
        cur = q.popleft()
        taken += 1
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return taken == numCourses`,
    },
    {
      title: 'Way 2: DFS 3-Color Cycle Check',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict

def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    adj = defaultdict(list)
    for course, pre in prerequisites:
        adj[pre].append(course)
    state = [0] * numCourses  # 0=unvisited, 1=visiting, 2=safe

    def has_cycle(u: int) -> bool:
        if state[u] == 1: return True   # back-edge -> cycle
        if state[u] == 2: return False
        state[u] = 1
        if any(has_cycle(v) for v in adj[u]): return True
        state[u] = 2
        return False

    return not any(has_cycle(i) for i in range(numCourses))`,
    },
  ],

  'course-schedule-ii': [
    {
      title: 'Way 1: Kahn BFS Topological Order (Simplest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    adj = defaultdict(list)
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1

    q = deque(i for i in range(numCourses) if indeg[i] == 0)
    order = []
    while q:
        cur = q.popleft()
        order.append(cur)  # ready course with 0 remaining prereqs
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return order if len(order) == numCourses else []`,
    },
    {
      title: 'Way 2: Post-Order DFS',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    prereq = defaultdict(list)
    for course, pre in prerequisites:
        prereq[course].append(pre)
    state, order = [0] * numCourses, []

    def dfs(c: int) -> bool:
        if state[c] == 1: return False
        if state[c] == 2: return True
        state[c] = 1
        if not all(dfs(p) for p in prereq[c]): return False
        state[c] = 2
        order.append(c)  # append after all prerequisites finish
        return True

    return order if all(dfs(i) for i in range(numCourses)) else []`,
    },
  ],

  'graph-valid-tree': [
    {
      title: 'Way 1: Union-Find Cycle Check (Optimal)',
      complexity: 'Time O(V + E·α(V)) · Space O(V)',
      code: `def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:  # trees must have exactly n - 1 edges
        return False
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv: return False  # cycle found
        parent[ru] = rv
    return True`,
    },
    {
      title: 'Way 2: BFS Connectivity Check (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque

def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    seen = {0}
    q = deque([0])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return len(seen) == n  # n-1 edges + all nodes reached = valid tree`,
    },
  ],

  'number-of-connected-components-in-an-undirected-graph': [
    {
      title: 'Way 1: Union-Find Component Counter (Optimal)',
      complexity: 'Time O(V + E·α(V)) · Space O(V)',
      code: `def countComponents(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))
    components = n

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            components -= 1  # each merge combines two components
    return components`,
    },
    {
      title: 'Way 2: DFS Over Adjacency List (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict

def countComponents(n: int, edges: list[list[int]]) -> int:
    adj = defaultdict(list)
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    seen = set()

    def dfs(u: int) -> None:
        seen.add(u)
        for v in adj[u]:
            if v not in seen: dfs(v)

    count = 0
    for i in range(n):
        if i not in seen:
            count += 1  # found a new unvisited component
            dfs(i)
    return count`,
    },
  ],

  'redundant-connection': [
    {
      title: 'Way 1: Union-Find Cycle Edge (Optimal)',
      complexity: 'Time O(n · α(n)) · Space O(n)',
      code: `def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    parent = list(range(len(edges) + 1))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:  # already connected -> this edge creates the cycle
            return [u, v]
        parent[ru] = rv`,
    },
    {
      title: 'Way 2: DFS Reachability Before Adding Edge',
      complexity: 'Time O(n²) · Space O(n)',
      code: `from collections import defaultdict

def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    adj = defaultdict(list)

    def can_reach(u: int, target: int, seen: set[int]) -> bool:
        if u == target: return True
        seen.add(u)
        return any(can_reach(v, target, seen) for v in adj[u] if v not in seen)

    for u, v in edges:
        if u in adj and v in adj and can_reach(u, v, set()):
            return [u, v]  # already reachable without this edge
        adj[u].append(v); adj[v].append(u)`,
    },
  ],

  'word-ladder': [
    {
      title: 'Way 1: Wildcard Bucket BFS (Optimal)',
      complexity: 'Time O(M² · N) · Space O(M² · N)',
      code: `from collections import defaultdict, deque

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    if endWord not in wordList:
        return 0
    buckets = defaultdict(list)
    for word in wordList + [beginWord]:
        for i in range(len(word)):
            buckets[word[:i] + "*" + word[i + 1 :]].append(word)  # wildcard pattern group

    visited = {beginWord}
    q = deque([(beginWord, 1)])
    while q:
        word, dist = q.popleft()
        if word == endWord: return dist
        for i in range(len(word)):
            for nxt in buckets[word[:i] + "*" + word[i + 1 :]]:
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, dist + 1))
    return 0`,
    },
    {
      title: 'Way 2: Direct a..z Single-Letter Substitution BFS (Easiest)',
      complexity: 'Time O(26 · M² · N) · Space O(N)',
      code: `from collections import deque

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    words = set(wordList)
    if endWord not in words:
        return 0
    q = deque([(beginWord, 1)])
    while q:
        word, dist = q.popleft()
        if word == endWord: return dist
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                nxt = word[:i] + ch + word[i + 1 :]
                if nxt in words:
                    words.remove(nxt)  # mark visited by removing from set
                    q.append((nxt, dist + 1))
    return 0`,
    },
  ],

  // ================= ADVANCED GRAPHS (6) =================
  'reconstruct-itinerary': [
    {
      title: 'Way 1: Hierholzer Recursive Post-Order (Optimal)',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    adj = defaultdict(list)
    # Reverse-sort so pop() visits smallest destination first
    for src, dst in sorted(tickets, reverse=True):
        adj[src].append(dst)

    route = []
    def dfs(airport: str) -> None:
        while adj[airport]:
            dfs(adj[airport].pop())
        route.append(airport)

    dfs("JFK")
    return route[::-1]`,
    },
    {
      title: 'Way 2: Hierholzer Iterative Stack',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    adj = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):
        adj[src].append(dst)
    stack, route = ["JFK"], []
    while stack:
        while adj[stack[-1]]:
            stack.append(adj[stack[-1]].pop())
        route.append(stack.pop())  # dead-end added in reverse order
    return route[::-1]`,
    },
  ],

  'min-cost-to-connect-all-points': [
    {
      title: 'Way 1: Prim MST Min-Heap (Optimal)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `import heapq

def minCostConnectPoints(points: list[list[int]]) -> int:
    n = len(points)
    visited = set()
    heap = [(0, 0)]  # (edge_cost, point_index)
    total = 0

    while len(visited) < n:
        cost, u = heapq.heappop(heap)
        if u in visited: continue
        visited.add(u)
        total += cost
        x1, y1 = points[u]
        for v in range(n):
            if v not in visited:
                x2, y2 = points[v]
                heapq.heappush(heap, (abs(x1 - x2) + abs(y1 - y2), v))
    return total`,
    },
    {
      title: 'Way 2: Kruskal MST (Sort Edges + Union-Find)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `def minCostConnectPoints(points: list[list[int]]) -> int:
    n = len(points)
    edges = [
        (abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1]), i, j)
        for i in range(n) for j in range(i + 1, n)
    ]
    edges.sort()  # process shortest Manhattan edges first
    parent = list(range(n))
    def find(x):
        while parent[x] != x: x = parent[x]
        return x
    total = used = 0
    for cost, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += cost
            used += 1
            if used == n - 1: break
    return total`,
    },
  ],

  'network-delay-time': [
    {
      title: 'Way 1: Dijkstra Min-Heap (Optimal)',
      complexity: 'Time O(E log V) · Space O(V + E)',
      code: `from collections import defaultdict
import heapq

def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    adj = defaultdict(list)
    for u, v, w in times:
        adj[u].append((v, w))

    heap = [(0, k)]  # (elapsed_time, node)
    visited = set()
    max_time = 0
    while heap:
        t, u = heapq.heappop(heap)
        if u in visited: continue
        visited.add(u)
        max_time = max(max_time, t)
        for v, w in adj[u]:
            if v not in visited:
                heapq.heappush(heap, (t + w, v))
    return max_time if len(visited) == n else -1`,
    },
    {
      title: 'Way 2: Bellman-Ford Edge Relaxation (Easiest)',
      complexity: 'Time O(V · E) · Space O(V)',
      code: `def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    dist = [float("inf")] * (n + 1)
    dist[k] = 0
    for _ in range(n - 1):  # relax all edges V-1 times
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    ans = max(dist[1:])
    return -1 if ans == float("inf") else ans`,
    },
  ],

  'swim-in-rising-water': [
    {
      title: 'Way 1: Dijkstra Min-Max Elevation Heap (Optimal)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `import heapq

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    visited = {(0, 0)}
    heap = [(grid[0][0], 0, 0)]  # (max_height_so_far, r, c)

    while heap:
        elev, r, c = heapq.heappop(heap)
        if r == n - 1 and c == n - 1:
            return elev
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited:
                visited.add((nr, nc))
                heapq.heappush(heap, (max(elev, grid[nr][nc]), nr, nc))`,
    },
    {
      title: 'Way 2: Binary Search on Time t + BFS',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `from collections import deque

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    def can_reach(t: int) -> bool:
        if grid[0][0] > t: return False
        seen = {(0, 0)}
        q = deque([(0, 0)])
        while q:
            r, c = q.popleft()
            if r == n - 1 and c == n - 1: return True
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= t:  # cell submerged by time t
                    seen.add((nr, nc)); q.append((nr, nc))
        return False

    l, r = grid[0][0], n * n - 1
    while l < r:
        mid = (l + r) // 2
        if can_reach(mid): r = mid
        else: l = mid + 1
    return l`,
    },
  ],

  'alien-dictionary': [
    {
      title: 'Way 1: Kahn BFS Topological Sort (Optimal)',
      complexity: 'Time O(total chars) · Space O(1)',
      code: `from collections import deque

def alienOrder(words: list[str]) -> str:
    adj = {ch: set() for w in words for ch in w}
    indeg = {ch: 0 for ch in adj}

    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i + 1]
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""  # invalid prefix order
        for a, b in zip(w1, w2):
            if a != b:
                if b not in adj[a]:
                    adj[a].add(b); indeg[b] += 1
                break

    q = deque(ch for ch, deg in indeg.items() if deg == 0)
    res = []
    while q:
        ch = q.popleft()
        res.append(ch)
        for nxt in adj[ch]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0: q.append(nxt)
    return "".join(res) if len(res) == len(adj) else ""`,
    },
    {
      title: 'Way 2: Post-Order DFS Cycle Check',
      complexity: 'Time O(total chars) · Space O(1)',
      code: `def alienOrder(words: list[str]) -> str:
    adj = {ch: set() for w in words for ch in w}
    for w1, w2 in zip(words, words[1:]):
        if len(w1) > len(w2) and w1.startswith(w2): return ""
        for a, b in zip(w1, w2):
            if a != b: adj[a].add(b); break
    state, res = {}, []  # False=visiting, True=done
    def dfs(c: str) -> bool:
        if c in state: return state[c]
        state[c] = False
        if not all(dfs(nxt) for nxt in adj[c]): return False
        state[c] = True
        res.append(c)
        return True
    return "".join(reversed(res)) if all(dfs(c) for c in adj) else ""`,
    },
  ],

  'cheapest-flights-within-k-stops': [
    {
      title: 'Way 1: Bellman-Ford k+1 Rounds (Simplest & Optimal)',
      complexity: 'Time O(k · E) · Space O(n)',
      code: `def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    prices = [float("inf")] * n
    prices[src] = 0

    for _ in range(k + 1):
        nxt = prices[:]  # copy so one round only uses 1 more edge
        for u, v, w in flights:
            if prices[u] + w < nxt[v]:
                nxt[v] = prices[u] + w
        prices = nxt

    return -1 if prices[dst] == float("inf") else prices[dst]`,
    },
    {
      title: 'Way 2: Level-by-Level BFS (SPFA)',
      complexity: 'Time O(k · E) · Space O(V + E)',
      code: `from collections import defaultdict, deque

def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    adj = defaultdict(list)
    for u, v, w in flights: adj[u].append((v, w))
    best = [float("inf")] * n
    best[src] = 0
    q = deque([(src, 0)])
    stops = 0
    while q and stops <= k:
        for _ in range(len(q)):
            u, cost = q.popleft()
            for v, w in adj[u]:
                if cost + w < best[v]:  # relax only if cheaper than best known
                    best[v] = cost + w
                    q.append((v, best[v]))
        stops += 1
    return -1 if best[dst] == float("inf") else best[dst]`,
    },
  ],
};
