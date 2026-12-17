import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_2: Record<string, SolutionApproach[]> = {
  // ================= TREES (14) =================
  'invert-binary-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def invertTree(root):
    if not root:  # base case: empty subtree
        return None
    # Swap left and right children at this node
    root.left, root.right = root.right, root.left
    invertTree(root.left)   # invert swapped left subtree
    invertTree(root.right)  # invert swapped right subtree
    return root`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def invertTree(root):
    if not root:
        return None
    q = deque([root])  # queue nodes whose children need swapping
    while q:
        node = q.popleft()
        node.left, node.right = node.right, node.left  # swap children
        if node.left: q.append(node.left)    # enqueue non-null left child
        if node.right: q.append(node.right)  # enqueue non-null right child
    return root`,
    },
  ],

  'maximum-depth-of-binary-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def maxDepth(root) -> int:
    if not root:  # base case: null node adds 0 depth
        return 0
    # Total depth = 1 (current node) + taller subtree depth
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    },
    {
      title: 'Way 2: Iterative Level-Order BFS',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def maxDepth(root) -> int:
    if not root:
        return 0
    q = deque([root])  # queue holds nodes at current depth level
    depth = 0
    while q:
        for _ in range(len(q)):  # drain all nodes on current level
            node = q.popleft()
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        depth += 1               # finished one full depth level
    return depth`,
    },
  ],

  'diameter-of-binary-tree': [
    {
      title: 'Way 1: Single-Pass Height DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def diameterOfBinaryTree(root) -> int:
    best = 0  # longest edge path seen across all nodes

    def height(node) -> int:
        nonlocal best  # allow modifying outer variable inside dfs
        if not node:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)  # arch path through current node
        return 1 + max(left, right)     # return height of taller branch

    height(root)
    return best`,
    },
    {
      title: 'Way 2: Iterative Post-Order Stack (No Recursion)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def diameterOfBinaryTree(root) -> int:
    heights = {None: 0}  # node -> computed subtree height
    stack = [(root, False)]
    best = 0
    while stack:  # repeat step until stopping condition is met
        node, visited = stack.pop()
        if not node:
            continue
        if visited:  # both children heights are already in map
            lh, rh = heights[node.left], heights[node.right]
            best = max(best, lh + rh)
            heights[node] = 1 + max(lh, rh)
        else:        # push node again after its children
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
            return True, 0  # (is_balanced, subtree_height)
        ok_l, h_l = dfs(node.left)   # check left subtree
        ok_r, h_r = dfs(node.right)  # check right subtree
        # Balanced iff both subtrees balanced and heights differ by <= 1
        balanced = ok_l and ok_r and abs(h_l - h_r) <= 1
        return balanced, 1 + max(h_l, h_r)

    return dfs(root)[0]`,
    },
    {
      title: 'Way 2: Sentinel -1 Height Return (Compact)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isBalanced(root) -> bool:
    def height(node) -> int:
        if not node:  # empty child has height 0
            return 0
        lh = height(node.left)
        rh = height(node.right)
        # Propagate -1 upward immediately if any subtree is unbalanced
        if lh == -1 or rh == -1 or abs(lh - rh) > 1:
            return -1
        return 1 + max(lh, rh)  # valid subtree height

    return height(root) != -1`,
    },
  ],

  'same-tree': [
    {
      title: 'Way 1: Recursive DFS (Simplest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `def isSameTree(p, q) -> bool:
    if not p and not q:  # both nodes are null -> equal
        return True
    if not p or not q or p.val != q.val:  # shape or value mismatch
        return False
    # Both left and right subtrees must also match identically
    return isSameTree(p.left, q.left) and isSameTree(p.right, q.right)`,
    },
    {
      title: 'Way 2: Iterative Queue Pair Check',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def isSameTree(p, q) -> bool:
    queue = deque([(p, q)])  # compare nodes in matching pairs
    while queue:
        a, b = queue.popleft()
        if not a and not b:
            continue         # both null, nothing more to enqueue
        if not a or not b or a.val != b.val:
            return False     # mismatch found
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

    if not subRoot: return True   # empty tree is subtree of any tree
    if not root: return False
    if same(root, subRoot):       # check full match anchored at root
        return True
    # Otherwise search inside left or right subtree
    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)`,
    },
    {
      title: 'Way 2: Preorder String Serialization (Fast)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def isSubtree(root, subRoot) -> bool:
    def serialize(node) -> str:
        if not node:
            return ",#"  # explicit null sentinel prevents false substring hits
        # Leading comma separates multi-digit values like 12 vs 2
        return f",{node.val}" + serialize(node.left) + serialize(node.right)

    return serialize(subRoot) in serialize(root)  # substring == subtree match`,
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
            curr = curr.left   # both targets lie strictly in left subtree
        elif p.val > curr.val and q.val > curr.val:
            curr = curr.right  # both targets lie strictly in right subtree
        else:
            return curr        # split point (or one equals curr) is LCA`,
    },
    {
      title: 'Way 2: Recursive BST Walk',
      complexity: 'Time O(h) · Space O(h)',
      code: `def lowestCommonAncestor(root, p, q):
    if p.val < root.val and q.val < root.val:
        return lowestCommonAncestor(root.left, p, q)   # go left
    if p.val > root.val and q.val > root.val:
        return lowestCommonAncestor(root.right, p, q)  # go right
    return root  # p and q split sides here -> lowest common ancestor`,
    },
  ],

  'binary-tree-level-order-traversal': [
    {
      title: 'Way 1: BFS Queue per Level (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def levelOrder(root) -> list[list[int]]:
    if not root:
        return []
    q = deque([root])
    res = []
    while q:
        level = []
        for _ in range(len(q)):  # snapshot current level length
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)    # queue next level left
            if node.right: q.append(node.right)  # queue next level right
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
            res.append([])  # create bucket on first visit to this depth
        res[depth].append(node.val)  # record node at its level
        dfs(node.left, depth + 1)    # visit left child before right
        dfs(node.right, depth + 1)

    dfs(root, 0)
    return res`,
    },
  ],

  'binary-tree-right-side-view': [
    {
      title: 'Way 1: Level-Order BFS Taking Last Node (Simplest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def rightSideView(root) -> list[int]:
    if not root:
        return []
    q = deque([root])
    res = []
    while q:
        right_val = 0
        for _ in range(len(q)):  # process level left-to-right
            node = q.popleft()
            right_val = node.val  # overwritten until rightmost node of level
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(right_val)     # keep only rightmost value on this level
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
        if depth == len(res):  # first node visited at this depth is rightmost
            res.append(node.val)
        dfs(node.right, depth + 1)  # explore right branch first
        dfs(node.left, depth + 1)   # fallback to left if right is shorter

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
        if not node:  # empty branch contributes 0 good nodes
            return 0
        good = 1 if node.val >= max_val else 0  # node >= every ancestor
        new_max = max(max_val, node.val)        # update path max for children
        return good + dfs(node.left, new_max) + dfs(node.right, new_max)

    return dfs(root, root.val)`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def goodNodes(root) -> int:
    q = deque([(root, root.val)])  # (node, max_value_on_path_from_root)
    count = 0
    while q:
        node, max_val = q.popleft()
        if node.val >= max_val:  # no strictly larger ancestor exists
            count += 1
        nxt_max = max(max_val, node.val)  # propagate path max downward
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
        if not node:  # null leaf is trivially valid
            return True
        if not (low < node.val < high):  # must lie strictly inside (low, high)
            return False
        # Left must stay < node.val; right must stay > node.val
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
        inorder(node.left)     # left subtree values come first
        vals.append(node.val)  # BST inorder must produce ascending values
        inorder(node.right)

    inorder(root)
    # Check strictly increasing (<) since BST rejects duplicate values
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
        while curr:             # go as far left as possible
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()      # next smallest node in BST
        k -= 1
        if k == 0:              # stop immediately on kth visited node
            return curr.val
        curr = curr.right       # explore right subtree next`,
    },
    {
      title: 'Way 2: Collect Inorder List (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def kthSmallest(root, k: int) -> int:
    vals = []

    def inorder(node) -> None:
        if not node:  # stop at null child
            return
        inorder(node.left)
        vals.append(node.val)  # collect nodes in sorted ascending order
        inorder(node.right)

    inorder(root)
    return vals[k - 1]  # convert 1-indexed k to 0-indexed list lookup`,
    },
  ],

  'construct-binary-tree-from-preorder-and-inorder-traversal': [
    {
      title: 'Way 1: Index Map + Slice Bounds (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    idx_map = {val: i for i, val in enumerate(inorder)}  # O(1) root split lookup
    pre_i = 0

    def build(l: int, r: int):
        nonlocal pre_i
        if l > r:  # empty inorder range -> no subtree
            return None
        val = preorder[pre_i]  # preorder always gives current subtree root first
        pre_i += 1
        root = TreeNode(val)
        mid = idx_map[val]     # elements left of mid belong to left subtree
        root.left = build(l, mid - 1)
        root.right = build(mid + 1, r)
        return root

    return build(0, len(inorder) - 1)`,
    },
    {
      title: 'Way 2: List Slicing Recursion (Easiest to Read)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def buildTree(preorder: list[int], inorder: list[int]):
    if not preorder or not inorder:  # base case: empty subtree
        return None
    root = TreeNode(preorder[0])     # first preorder item is subtree root
    mid = inorder.index(preorder[0]) # mid equals number of nodes in left subtree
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
        left = max(dfs(node.left), 0)   # ignore negative left paths
        right = max(dfs(node.right), 0) # ignore negative right paths
        best = max(best, node.val + left + right)  # arch path split at node
        return node.val + max(left, right)         # single best branch to parent

    dfs(root)
    return best`,
    },
    {
      title: 'Way 2: Iterative Post-Order Stack',
      complexity: 'Time O(n) · Space O(n)',
      code: `def maxPathSum(root) -> int:
    gain = {None: 0}  # node -> max single downward branch sum
    stack = [(root, False)]
    best = root.val
    while stack:
        node, visited = stack.pop()
        if not node: continue
        if visited:  # compute arch & upward gain after children finish
            l = max(gain[node.left], 0)
            r = max(gain[node.right], 0)
            best = max(best, node.val + l + r)  # arch path through node
            gain[node] = node.val + max(l, r)   # best single upward branch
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
        self.children = {}  # char -> child TrieNode
        self.end = False    # True if a complete word ends here

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        curr = self.root
        for ch in word:
            curr = curr.children.setdefault(ch, TrieNode())  # create if missing
        curr.end = True

    def search(self, word: str) -> bool:
        curr = self.root
        for ch in word:
            if ch not in curr.children: return False
            curr = curr.children[ch]
        return curr.end  # must end at a complete word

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
        self.root = {}  # nested dicts using "#" key as end-of-word flag

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})  # descend or create child dict
        node["#"] = True                    # mark word termination

    def search(self, word: str) -> bool:
        node = self.root
        for ch in word:
            if ch not in node: return False
            node = node[ch]
        return "#" in node  # prefix exists AND full word ends here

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
            curr = curr.setdefault(ch, {})  # walk or create letter branch
        curr["$"] = True  # marks word boundary

    def search(self, word: str) -> bool:
        def dfs(i: int, node: dict) -> bool:
            if i == len(word):  # consumed all chars -> check word-end flag
                return "$" in node
            ch = word[i]
            if ch == ".":       # wildcard branches into all letter children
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
        self.by_len = defaultdict(list)  # length -> words of that exact length

    def addWord(self, word: str) -> None:
        self.by_len[len(word)].append(word)  # append word to its length bucket

    def search(self, word: str) -> bool:
        # Compare only against words that share the same length
        for cand in self.by_len[len(word)]:
            if all(w == "." or w == c for w, c in zip(word, cand)):  # "." matches any char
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
    for w in words:  # build trie of all target words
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
            res.append(node.pop("$"))  # pop prevents duplicate matches
        board[r][c] = "#"              # mark cell visited along current path
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] in node:
                dfs(nr, nc, node)
        board[r][c] = ch               # restore board cell
        if not node:
            parent.pop(ch)             # prune exhausted leaf branch for speed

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
            if k == len(word):  # matched every character of word
                return True  # all checks passed — return true
            if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[k]:
                return False
            tmp, board[r][c] = board[r][c], "#"  # mark cell used in path
            ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
            board[r][c] = tmp                    # restore cell on backtrack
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
        heapq.heapify(self.heap)    # build min-heap in O(n)
        while len(self.heap) > k:   # evict smaller elements, keep top k
            heapq.heappop(self.heap)

    def add(self, val: int) -> int:
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:  # keep heap capped at size k
            heapq.heappop(self.heap)
        return self.heap[0]  # smallest of top k elements == kth largest`,
    },
    {
      title: 'Way 2: Sorted List + insort (Easiest)',
      complexity: 'Time O(n) add · Space O(n)',
      code: `import bisect

class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.nums = sorted(nums)  # store numbers in ascending sorted order

    def add(self, val: int) -> int:
        bisect.insort(self.nums, val)  # insert val in sorted position
        return self.nums[-self.k]      # index k from the end`,
    },
  ],

  'last-stone-weight': [
    {
      title: 'Way 1: Max-Heap via Negated Values (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def lastStoneWeight(stones: list[int]) -> int:
    heap = [-s for s in stones]  # negate weights since heapq is a min-heap
    heapq.heapify(heap)
    while len(heap) > 1:
        first = -heapq.heappop(heap)   # heaviest stone
        second = -heapq.heappop(heap)  # second heaviest stone
        if first != second:
            heapq.heappush(heap, -(first - second))  # push leftover weight
    return -heap[0] if heap else 0`,
    },
    {
      title: 'Way 2: Sort Each Round (Easiest)',
      complexity: 'Time O(n² log n) · Space O(1)',
      code: `def lastStoneWeight(stones: list[int]) -> int:
    while len(stones) > 1:
        stones.sort()  # put the two heaviest stones at the end
        y = stones.pop()  # heaviest stone
        x = stones.pop()  # second heaviest stone
        if y != x:     # push remaining difference if they didn't cancel out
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
    # Rank by squared Euclidean distance (x^2 + y^2); sqrt is unnecessary
    # heapq.nsmallest keeps a size-k heap internally in O(n log k)
    return heapq.nsmallest(k, points, key=lambda p: p[0] * p[0] + p[1] * p[1])`,
    },
    {
      title: 'Way 2: Sort by Distance (Easiest One-Liner)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def kClosest(points: list[list[int]], k: int) -> list[list[int]]:
    # Sort all points by distance squared from (0, 0)
    # Slice the first k closest points
    return sorted(points, key=lambda p: p[0] ** 2 + p[1] ** 2)[:k]`,
    },
  ],

  'kth-largest-element-in-an-array': [
    {
      title: 'Way 1: Size-k Min-Heap (Optimal Heap)',
      complexity: 'Time O(n log k) · Space O(k)',
      code: `import heapq

def findKthLargest(nums: list[int], k: int) -> int:
    heap = nums[:k]         # start min-heap with first k elements
    heapq.heapify(heap)
    for n in nums[k:]:
        if n > heap[0]:     # only replace root if n beats smallest of top k
            heapq.heapreplace(heap, n)
    return heap[0]          # root holds the kth largest value`,
    },
    {
      title: 'Way 2: Sort Descending (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def findKthLargest(nums: list[int], k: int) -> int:
    # Sort numbers in ascending order
    # Index -k picks the kth element from the largest end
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
    max_freq = max(counts)          # frequency of bottleneck task(s)
    ties = counts.count(max_freq)   # how many tasks appear max_freq times
    # Build (max_freq - 1) full frames of length (n + 1), plus final tied tasks
    return max(len(tasks), (max_freq - 1) * (n + 1) + ties)`,
    },
    {
      title: 'Way 2: Max-Heap + Cooldown Queue (Simulation)',
      complexity: 'Time O(time) · Space O(1)',
      code: `from collections import Counter, deque
import heapq

def leastInterval(tasks: list[str], n: int) -> int:
    heap = [-cnt for cnt in Counter(tasks).values()]  # max-heap via negation
    heapq.heapify(heap)
    cooldown = deque()  # (remaining_neg_count, ready_time)
    time = 0
    while heap or cooldown:
        time += 1
        if heap:        # run highest-frequency available task
            cnt = heapq.heappop(heap) + 1
            if cnt < 0: cooldown.append((cnt, time + n))
        if cooldown and cooldown[0][1] == time:  # task finished cooling down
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
        self.time = 0  # decrement timestamp so newest tweets pop first from min-heap
        self.tweets = defaultdict(list)
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.time -= 1
        self.tweets[userId].append((self.time, tweetId))

    def getNewsFeed(self, userId: int) -> list[int]:
        heap = []
        for uid in self.following[userId] | {userId}:  # self + followed users
            if self.tweets[uid]:
                idx = len(self.tweets[uid]) - 1       # newest tweet of uid
                t, tid = self.tweets[uid][idx]
                heapq.heappush(heap, (t, tid, uid, idx))
        feed = []
        while heap and len(feed) < 10:  # merge top 10 most recent tweets
            _, tid, uid, idx = heapq.heappop(heap)
            feed.append(tid)
            if idx > 0:                 # push next older tweet from same user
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
        self.posts = []  # global list of (userId, tweetId) in post order
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.posts.append((userId, tweetId))  # save current item into result/state list

    def getNewsFeed(self, userId: int) -> list[int]:
        allowed = self.following[userId] | {userId}  # set union includes self
        feed = []
        for uid, tid in reversed(self.posts):        # scan newest -> oldest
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
        self.small = []  # max-heap (negated) for smaller half
        self.large = []  # min-heap for larger half

    def addNum(self, num: int) -> None:
        heapq.heappush(self.small, -num)
        # Ensure every element in small <= every element in large
        heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):  # keep small >= large in size
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self) -> float:
        if len(self.small) > len(self.large):  # odd count -> middle is small[0]
            return float(-self.small[0])
        return (-self.small[0] + self.large[0]) / 2`,
    },
    {
      title: 'Way 2: Sorted List + insort (Easiest)',
      complexity: 'Time O(n) add · O(1) median',
      code: `import bisect

class MedianFinder:
    def __init__(self):
        self.nums = []  # keep all seen numbers sorted

    def addNum(self, num: int) -> None:
        bisect.insort(self.nums, num)  # binary-search position and insert

    def findMedian(self) -> float:
        n = len(self.nums)
        mid = n // 2
        if n % 2 == 1:  # odd count -> exact middle item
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
    res = [[]]  # start with the empty subset
    for n in nums:
        # Double subsets: keep existing ones + copies with n appended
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
            res.append(path.copy())  # copy path so future pops don't clear it
            return
        path.append(nums[i])  # decision 1: include nums[i]
        dfs(i + 1)
        path.pop()            # decision 2: exclude nums[i]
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
            res.append(path.copy())  # valid combination found
            return
        if i == len(candidates) or total > target:  # exceeded target or out of choices
            return
        path.append(candidates[i])
        dfs(i, path, total + candidates[i])  # stay on index i to allow reuse
        path.pop()                           # undo before skipping candidate i
        dfs(i + 1, path, total)              # advance to next candidate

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
            res.append(path.copy())  # snapshot completed combination
            return
        for i in range(start, len(candidates)):
            if candidates[i] <= remain:  # prune numbers larger than remaining sum
                path.append(candidates[i])
                dfs(i, path, remain - candidates[i])  # pass i (not i+1) for unlimited reuse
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
        if len(path) == len(nums):  # all numbers placed
            res.append(path.copy())
            return
        for n in nums:
            if n not in used:       # choose any unused value next
                used.add(n); path.append(n)
                dfs(path, used)
                path.pop(); used.remove(n)  # backtrack both path and used set

    dfs([], set())
    return res`,
    },
    {
      title: 'Way 2: itertools.permutations (Simplest Python)',
      complexity: 'Time O(n · n!) · Space O(n!)',
      code: `import itertools

def permute(nums: list[int]) -> list[list[int]]:
    # itertools.permutations yields tuples in C speed
    # Convert each tuple back to a Python list
    return [list(p) for p in itertools.permutations(nums)]`,
    },
  ],

  'subsets-ii': [
    {
      title: 'Way 1: Sort + Skip Duplicates DFS (Optimal)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n)',
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()  # group equal numbers adjacent so duplicates can be skipped
    res = []

    def dfs(i: int, path: list[int]) -> None:
        if i == len(nums):
            res.append(path.copy())  # save current item into result/state list
            return
        path.append(nums[i])     # branch 1: include nums[i]
        dfs(i + 1, path)
        path.pop()
        while i + 1 < len(nums) and nums[i] == nums[i + 1]:
            i += 1               # branch 2: skip all copies of nums[i]
        dfs(i + 1, path)

    dfs(0, [])
    return res`,
    },
    {
      title: 'Way 2: Iterative Set Deduplication (Easiest)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `def subsetsWithDup(nums: list[int]) -> list[list[int]]:
    nums.sort()  # ensure identical subsets appear in the same tuple order
    res = {()}   # set of tuples deduplicates automatically
    for n in nums:
        res |= {curr + (n,) for curr in res}  # union with n appended
    return [list(s) for s in res]`,
    },
  ],

  'combination-sum-ii': [
    {
      title: 'Way 1: Sort + Level-Skip Backtracking (Optimal)',
      complexity: 'Time O(2ⁿ) · Space O(n)',
      code: `def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()  # sort to group duplicates and enable early break
    res = []

    def dfs(start: int, path: list[int], remain: int) -> None:
        if remain == 0:
            res.append(path.copy())
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue  # skip duplicate choice at the same recursion level
            if candidates[i] > remain:
                break     # sorted: remaining numbers are all too large
            path.append(candidates[i])
            dfs(i + 1, path, remain - candidates[i])  # i+1: each index used once
            path.pop()

    dfs(0, [], target)
    return res`,
    },
    {
      title: 'Way 2: Frequency Counter Backtracking',
      complexity: 'Time O(2ⁿ) · Space O(n)',
      code: `from collections import Counter

def combinationSum2(candidates: list[int], target: int) -> list[list[int]]:
    items = list(Counter(candidates).items())  # unique (value, available_count)
    res = []

    def dfs(idx: int, path: list[int], remain: int) -> None:
        if remain == 0:  # valid combination sums exactly to target
            res.append(path.copy())
            return
        if idx == len(items) or remain < 0:
            return  # exhausted unique values or overshot target
        val, max_cnt = items[idx]
        # Decide how many copies (0..max_cnt) of val to include
        for cnt in range(max_cnt + 1):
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
        if k == len(word):  # all characters matched
            return True  # all checks passed — return true
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[k]:
            return False
        tmp, board[r][c] = board[r][c], "#"  # mark cell visited temporarily
        found = (
            dfs(r + 1, c, k + 1) or dfs(r - 1, c, k + 1)
            or dfs(r, c + 1, k + 1) or dfs(r, c - 1, k + 1)
        )
        board[r][c] = tmp  # restore original letter on backtrack
        return found

    return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))`,
    },
    {
      title: 'Way 2: Visited Set Backtracking (No Grid Mutation)',
      complexity: 'Time O(M·N·4^L) · Space O(L)',
      code: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])
    path = set()  # coordinates active in current recursion stack

    def dfs(r: int, c: int, k: int) -> bool:
        if k == len(word): return True
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in path or board[r][c] != word[k]:
            return False
        path.add((r, c))     # mark cell visited
        ok = any(dfs(r + dr, c + dc, k + 1) for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)))
        path.remove((r, c))  # unmark cell before trying another branch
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
        if start == len(s):  # partitioned entire string cleanly
            res.append(path.copy())
            return
        for end in range(start, len(s)):  # scan through each element one step at a time
            sub = s[start : end + 1]
            if sub == sub[::-1]:  # only branch when substring is a palindrome
                path.append(sub)
                dfs(end + 1, path)
                path.pop()        # backtrack before trying longer cut

    dfs(0, [])
    return res`,
    },
    {
      title: 'Way 2: Memoized Partitioning (@cache)',
      complexity: 'Time O(n · 2ⁿ) · Space O(n · 2ⁿ)',
      code: `from functools import cache

def partition(s: str) -> list[list[str]]:
    @cache  # cache all valid partitions starting at index start
    def solve(start: int) -> list[list[str]]:
        if start == len(s):  # reached end -> one empty suffix list
            return [[]]
        res = []
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:  # valid palindrome prefix
                for rest in solve(end):
                    res.append([piece] + rest)  # prepend piece to suffix partitions
        return res

    return solve(0)`,
    },
  ],

  'letter-combinations-of-a-phone-number': [
    {
      title: 'Way 1: Iterative Expansion (Simplest)',
      complexity: 'Time O(4ⁿ · n) · Space O(4ⁿ)',
      code: `def letterCombinations(digits: str) -> list[str]:
    if not digits:  # empty input produces empty list
        return []
    phone = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz",
    }
    res = [""]  # seed with empty prefix
    for d in digits:
        # Cartesian product: append each letter of digit d onto existing prefixes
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
        if i == len(digits):  # built one letter per digit
            res.append(cur)
            return
        for ch in phone[digits[i]]:  # try every letter mapped to digits[i]
            dfs(i + 1, cur + ch)     # advance to next digit with chosen letter

    dfs(0, "")
    return res`,
    },
  ],

  'n-queens': [
    {
      title: 'Way 1: Row-by-Row Backtracking + Sets (Optimal)',
      complexity: 'Time O(n!) · Space O(n²)',
      code: `def solveNQueens(n: int) -> list[list[str]]:
    cols, pos_diag, neg_diag = set(), set(), set()  # r+c and r-c identify diagonals
    board = [["."] * n for _ in range(n)]
    res = []

    def dfs(r: int) -> None:
        if r == n:  # placed one queen safely in all n rows
            res.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r + c) in pos_diag or (r - c) in neg_diag:
                continue  # square is under attack
            cols.add(c); pos_diag.add(r + c); neg_diag.add(r - c)
            board[r][c] = "Q"
            dfs(r + 1)
            board[r][c] = "."  # undo placement and attack sets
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
        r = len(queens)  # current row equals number of queens placed
        if r == n:       # render queen column indices into board strings
            res.append(["." * c + "Q" + "." * (n - c - 1) for c in queens])
            return
        for c in range(n):
            if c not in queens and (r + c) not in diag1 and (r - c) not in diag2:
                # Pass new sets/list down without needing manual undo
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
        grid[r][c] = "0"  # mark visited by turning land into water
        sink(r + 1, c); sink(r - 1, c)
        sink(r, c + 1); sink(r, c - 1)

    islands = 0
    for r in range(rows):  # loop through each row or index in sequence
        for c in range(cols):
            if grid[r][c] == "1":  # found an unvisited island
                islands += 1
                sink(r, c)         # flood-fill entire connected island
    return islands`,
    },
    {
      title: 'Way 2: Iterative Queue BFS',
      complexity: 'Time O(M · N) · Space O(min(M, N))',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def numIslands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1      # discovered a new island
                grid[r][c] = "0"  # mark start visited BEFORE pushing to queue
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == "1":
                            grid[nr][nc] = "0"  # sink immediately on enqueue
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
            return 0    # out of bounds or water adds 0 area
        grid[r][c] = 0  # sink cell so it is counted at most once
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)

    # default=0 handles grids containing all water (0s)
    return max((area(r, c) for r in range(rows) for c in range(cols)), default=0)`,
    },
    {
      title: 'Way 2: Iterative Stack DFS',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def maxAreaOfIsland(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):  # loop through each row or index in sequence
        for c in range(cols):
            if grid[r][c] == 1:
                grid[r][c] = 0  # mark visited before pushing
                stack, cur = [(r, c)], 0
                while stack:
                    cr, cc = stack.pop()
                    cur += 1    # count popped land cell
                    for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                            grid[nr][nc] = 0  # sink neighbor on push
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
        if curr in clones:       # already cloned -> break cycle and return copy
            return clones[curr]
        copy = clones[curr] = Node(curr.val)  # register copy before recursing
        for nei in curr.neighbors:
            copy.neighbors.append(dfs(nei))
        return copy

    return dfs(node)`,
    },
    {
      title: 'Way 2: Hash Map + BFS Queue',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def cloneGraph(node):
    if not node:
        return None
    clones = {node: Node(node.val)}  # seed clone for starting node
    q = deque([node])
    while q:
        curr = q.popleft()
        for nei in curr.neighbors:
            if nei not in clones:
                clones[nei] = Node(nei.val)  # clone unseen neighbor
                q.append(nei)
            # Wire cloned neighbor edge onto cloned curr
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
    # Enqueue all gates (0) simultaneously so BFS expands outward in waves
    q = deque((r, c) for r in range(rows) for c in range(cols) if rooms[r][c] == 0)

    while q:
        r, c = q.popleft()  # expand closest gate/room first
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == INF:
                rooms[nr][nc] = rooms[r][c] + 1  # first reach = shortest distance
                q.append((nr, nc))`,
    },
    {
      title: 'Way 2: DFS From Each Gate',
      complexity: 'Time O(G · M · N) · Space O(M · N)',
      code: `def wallsAndGates(rooms: list[list[int]]) -> None:
    rows, cols = len(rooms), len(rooms[0])

    def dfs(r: int, c: int, dist: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or rooms[r][c] < dist:
            return  # hit wall (-1) or a shorter path already reached here
        rooms[r][c] = dist  # update room with closer distance
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, dist + 1)

    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:  # start DFS from every gate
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
            if grid[r][c] == 2: q.append((r, c))  # seed all rotten oranges
            elif grid[r][c] == 1: fresh += 1      # count fresh oranges left

    minutes = 0
    while q and fresh > 0:       # stop as soon as no fresh oranges remain
        for _ in range(len(q)):  # process 1 full minute wave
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
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def orangesRotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    q = deque((r, c, 0) for r in range(rows) for c in range(cols) if grid[r][c] == 2)
    fresh = sum(cell == 1 for row in grid for cell in row)  # total fresh count
    elapsed = 0
    while q:
        r, c, t = q.popleft()
        elapsed = t  # tracks minute of last orange to rot
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                q.append((nr, nc, t + 1))  # neighbor rots 1 minute later
    return elapsed if fresh == 0 else -1`,
    },
  ],

  'pacific-atlantic-water-flow': [
    {
      title: 'Way 1: Uphill DFS From Ocean Borders (Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])
    pac, atl = set(), set()  # cells able to reach Pacific / Atlantic

    def dfs(r: int, c: int, visited: set, prev_h: int) -> None:
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in visited or heights[r][c] < prev_h:
            return  # flow uphill from ocean -> require height >= prev_h
        visited.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(r + dr, c + dc, visited, heights[r][c])

    for c in range(cols):  # top edge = Pacific, bottom edge = Atlantic
        dfs(0, c, pac, heights[0][c])
        dfs(rows - 1, c, atl, heights[rows - 1][c])
    for r in range(rows):  # left edge = Pacific, right edge = Atlantic
        dfs(r, 0, pac, heights[r][0])
        dfs(r, cols - 1, atl, heights[r][cols - 1])

    return [[r, c] for r, c in pac & atl]  # set intersection = reaches both`,
    },
    {
      title: 'Way 2: Uphill BFS From Ocean Borders',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def pacificAtlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])

    def bfs(starts: list[tuple[int, int]]) -> set[tuple[int, int]]:
        seen = set(starts)  # mark ocean border cells visited upfront
        q = deque(starts)
        while q:
            r, c = q.popleft()
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen and heights[nr][nc] >= heights[r][c]:
                    seen.add((nr, nc))  # neighbor can drain into (r, c)
                    q.append((nr, nc))
        return seen

    pac = bfs([(0, c) for c in range(cols)] + [(r, 0) for r in range(rows)])
    atl = bfs([(rows - 1, c) for c in range(cols)] + [(r, cols - 1) for r in range(rows)])
    return [[r, c] for r, c in pac & atl]  # cells reaching both oceans`,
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
        board[r][c] = "T"  # temporarily mark border-connected "O" as safe
        mark_safe(r + 1, c); mark_safe(r - 1, c)
        mark_safe(r, c + 1); mark_safe(r, c - 1)

    for r in range(rows):  # flood-fill from left & right borders
        mark_safe(r, 0); mark_safe(r, cols - 1)
    for c in range(cols):  # flood-fill from top & bottom borders
        mark_safe(0, c); mark_safe(rows - 1, c)

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O": board[r][c] = "X"    # trapped -> capture
            elif board[r][c] == "T": board[r][c] = "O"  # safe -> restore`,
    },
    {
      title: 'Way 2: Border-Escape BFS Queue',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])
    q = deque()
    for r in range(rows):  # enqueue every "O" sitting on the grid border
        for c in range(cols):
            if (r in (0, rows - 1) or c in (0, cols - 1)) and board[r][c] == "O":
                board[r][c] = "T"
                q.append((r, c))
    while q:  # spread safe marker "T" to connected interior "O"s
        r, c = q.popleft()
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] == "O":
                board[nr][nc] = "T"
                q.append((nr, nc))
    for r in range(rows):
        for c in range(cols):
            board[r][c] = "O" if board[r][c] == "T" else "X"  # restore T, capture O`,
    },
  ],

  'course-schedule': [
    {
      title: 'Way 1: Kahn BFS Topological Sort (Simplest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque  # FIFO queue for level-by-level / BFS traversal

def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    adj = defaultdict(list)  # prereq -> courses unlocked
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1

    q = deque(i for i in range(numCourses) if indeg[i] == 0)  # ready courses
    taken = 0
    while q:
        cur = q.popleft()
        taken += 1
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:  # all prerequisites for nxt satisfied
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
    state = [0] * numCourses  # 0=unvisited, 1=visiting (on path), 2=safe

    def has_cycle(u: int) -> bool:
        if state[u] == 1: return True   # back-edge to active path = cycle
        if state[u] == 2: return False  # already verified cycle-free
        state[u] = 1
        if any(has_cycle(v) for v in adj[u]): return True
        state[u] = 2                    # mark completely explored and safe
        return False

    return not any(has_cycle(i) for i in range(numCourses))`,
    },
  ],

  'course-schedule-ii': [
    {
      title: 'Way 1: Kahn BFS Topological Order (Simplest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque  # FIFO queue for level-by-level / BFS traversal

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    adj = defaultdict(list)
    indeg = [0] * numCourses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indeg[course] += 1

    q = deque(i for i in range(numCourses) if indeg[i] == 0)  # no prereqs left
    order = []
    while q:
        cur = q.popleft()
        order.append(cur)  # append course in valid topological order
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return order if len(order) == numCourses else []  # empty if cycle blocked`,
    },
    {
      title: 'Way 2: Post-Order DFS',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict

def findOrder(numCourses: int, prerequisites: list[list[int]]) -> list[int]:
    prereq = defaultdict(list)  # course -> its prerequisite courses
    for course, pre in prerequisites:
        prereq[course].append(pre)
    state, order = [0] * numCourses, []

    def dfs(c: int) -> bool:
        if state[c] == 1: return False  # cycle detected
        if state[c] == 2: return True   # already added to order
        state[c] = 1
        if not all(dfs(p) for p in prereq[c]): return False
        state[c] = 2
        order.append(c)  # append AFTER all prerequisites of c finish
        return True

    return order if all(dfs(i) for i in range(numCourses)) else []`,
    },
  ],

  'graph-valid-tree': [
    {
      title: 'Way 1: Union-Find Cycle Check (Optimal)',
      complexity: 'Time O(V + E·α(V)) · Space O(V)',
      code: `def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:  # valid tree on n nodes has exactly n - 1 edges
        return False  # condition failed — return false
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path halving
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv: return False  # connecting same component forms a cycle
        parent[ru] = rv
    return True`,
    },
    {
      title: 'Way 2: BFS Connectivity Check (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict, deque  # FIFO queue for level-by-level / BFS traversal

def validTree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:  # tree must have exact edge count n - 1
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
                seen.add(v)  # mark visited before enqueueing
                q.append(v)
    return len(seen) == n  # connected + n - 1 edges guarantees acyclic tree`,
    },
  ],

  'number-of-connected-components-in-an-undirected-graph': [
    {
      title: 'Way 1: Union-Find Component Counter (Optimal)',
      complexity: 'Time O(V + E·α(V)) · Space O(V)',
      code: `def countComponents(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))
    components = n  # start with n isolated components

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path compression
            x = parent[x]
        return x  # return final computed answer

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            components -= 1  # merging two roots reduces component count by 1
    return components`,
    },
    {
      title: 'Way 2: DFS Over Adjacency List (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `from collections import defaultdict

def countComponents(n: int, edges: list[list[int]]) -> int:
    adj = defaultdict(list)  # undirected graph adjacency list
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)  # save current item into result/state list
    seen = set()

    def dfs(u: int) -> None:
        seen.add(u)  # mark every node in this component visited
        for v in adj[u]:
            if v not in seen: dfs(v)

    count = 0
    for i in range(n):
        if i not in seen:
            count += 1  # unvisited node begins a brand new component
            dfs(i)
    return count`,
    },
  ],

  'redundant-connection': [
    {
      title: 'Way 1: Union-Find Cycle Edge (Optimal)',
      complexity: 'Time O(n · α(n)) · Space O(n)',
      code: `def findRedundantConnection(edges: list[list[int]]) -> list[int]:
    parent = list(range(len(edges) + 1))  # 1-indexed node parents

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path halving
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:  # already in same set -> adding (u, v) creates cycle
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
        if u == target: return True  # reached destination -> path exists
        seen.add(u)
        return any(can_reach(v, target, seen) for v in adj[u] if v not in seen)

    for u, v in edges:
        # If u can already reach v, this new edge completes the cycle
        if u in adj and v in adj and can_reach(u, v, set()):
            return [u, v]
        adj[u].append(v); adj[v].append(u)  # safe edge -> add to graph`,
    },
  ],

  'word-ladder': [
    {
      title: 'Way 1: Wildcard Bucket BFS (Optimal)',
      complexity: 'Time O(M² · N) · Space O(M² · N)',
      code: `from collections import defaultdict, deque  # FIFO queue for level-by-level / BFS traversal

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    if endWord not in wordList:
        return 0
    buckets = defaultdict(list)  # e.g. "h*t" -> ["hot", "hit", "hat"]
    for word in wordList + [beginWord]:
        for i in range(len(word)):
            buckets[word[:i] + "*" + word[i + 1 :]].append(word)

    visited = {beginWord}
    q = deque([(beginWord, 1)])  # (word, transformation_length)
    while q:
        word, dist = q.popleft()
        if word == endWord: return dist
        for i in range(len(word)):
            for nxt in buckets[word[:i] + "*" + word[i + 1 :]]:
                if nxt not in visited:
                    visited.add(nxt)  # mark visited on enqueue
                    q.append((nxt, dist + 1))
    return 0`,
    },
    {
      title: 'Way 2: Direct a..z Single-Letter Substitution BFS (Easiest)',
      complexity: 'Time O(26 · M² · N) · Space O(N)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def ladderLength(beginWord: str, endWord: str, wordList: list[str]) -> int:
    words = set(wordList)  # unvisited valid words remaining
    if endWord not in words:
        return 0
    q = deque([(beginWord, 1)])
    while q:
        word, dist = q.popleft()
        if word == endWord: return dist
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":  # try all 26 edits
                nxt = word[:i] + ch + word[i + 1 :]
                if nxt in words:
                    words.remove(nxt)  # remove acts as visited mark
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
    # Reverse-sort so pop() yields lexicographically smallest airport in O(1)
    for src, dst in sorted(tickets, reverse=True):
        adj[src].append(dst)

    route = []
    def dfs(airport: str) -> None:
        while adj[airport]:        # consume all outgoing flights greedily
            dfs(adj[airport].pop())
        route.append(airport)      # record airport in post-order (dead-end first)

    dfs("JFK")
    return route[::-1]             # reverse post-order = valid itinerary`,
    },
    {
      title: 'Way 2: Hierholzer Iterative Stack',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `from collections import defaultdict

def findItinerary(tickets: list[list[str]]) -> list[str]:
    adj = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):  # smallest airport at list end
        adj[src].append(dst)
    stack, route = ["JFK"], []
    while stack:
        while adj[stack[-1]]:  # walk forward while outgoing tickets exist
            stack.append(adj[stack[-1]].pop())
        route.append(stack.pop())  # dead-end gets placed at end of reversed route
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

    while len(visited) < n:  # stop as soon as all n points are in MST
        cost, u = heapq.heappop(heap)
        if u in visited: continue  # skip stale heap entry
        visited.add(u)
        total += cost
        x1, y1 = points[u]
        for v in range(n):         # push distances to all unvisited points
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
    edges = [  # build all pairwise (manhattan_dist, u, v) edges
        (abs(points[i][0] - points[j][0]) + abs(points[i][1] - points[j][1]), i, j)
        for i in range(n) for j in range(i + 1, n)
    ]
    edges.sort()  # process cheapest edges first
    parent = list(range(n))
    def find(x):
        while parent[x] != x: x = parent[x]  # repeat step until stopping condition is met
        return x
    total = used = 0
    for cost, u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:  # no cycle -> add edge to MST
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
import heapq  # priority queue (heap) to always grab min/max item fast

def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    adj = defaultdict(list)
    for u, v, w in times:
        adj[u].append((v, w))

    heap = [(0, k)]  # (elapsed_time, node)
    visited = set()
    max_time = 0
    while heap:
        t, u = heapq.heappop(heap)
        if u in visited: continue  # already finalized shorter time for u
        visited.add(u)
        max_time = max(max_time, t)
        for v, w in adj[u]:        # push neighbor times if not yet finalized
            if v not in visited:
                heapq.heappush(heap, (t + w, v))
    return max_time if len(visited) == n else -1`,
    },
    {
      title: 'Way 2: Bellman-Ford Edge Relaxation (Easiest)',
      complexity: 'Time O(V · E) · Space O(V)',
      code: `def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:
    dist = [float("inf")] * (n + 1)
    dist[k] = 0  # source starts at time 0
    for _ in range(n - 1):  # relax every edge V - 1 times
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
    ans = max(dist[1:])     # ignore unused index 0
    return -1 if ans == float("inf") else ans`,
    },
  ],

  'swim-in-rising-water': [
    {
      title: 'Way 1: Dijkstra Min-Max Elevation Heap (Optimal)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `import heapq  # priority queue (heap) to always grab min/max item fast

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    visited = {(0, 0)}
    heap = [(grid[0][0], 0, 0)]  # (max_elevation_along_path, r, c)

    while heap:
        elev, r, c = heapq.heappop(heap)
        if r == n - 1 and c == n - 1:  # popped goal at minimum possible peak
            return elev
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in visited:
                visited.add((nr, nc))
                # Path water level must cover tallest cell visited so far
                heapq.heappush(heap, (max(elev, grid[nr][nc]), nr, nc))`,
    },
    {
      title: 'Way 2: Binary Search on Time t + BFS',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `from collections import deque

def swimInWater(grid: list[list[int]]) -> int:
    n = len(grid)
    def can_reach(t: int) -> bool:
        if grid[0][0] > t: return False  # start cell still underwater? no, higher than water t
        seen = {(0, 0)}
        q = deque([(0, 0)])
        while q:
            r, c = q.popleft()
            if r == n - 1 and c == n - 1: return True  # reached destination at water level t
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] <= t:
                    seen.add((nr, nc)); q.append((nr, nc))  # neighbor reachable at time t
        return False

    l, r = grid[0][0], n * n - 1  # binary search lowest feasible water level t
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
    adj = {ch: set() for w in words for ch in w}  # every unique char in graph
    indeg = {ch: 0 for ch in adj}

    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i + 1]
        if len(w1) > len(w2) and w1.startswith(w2):
            return ""  # invalid: longer word cannot precede its own prefix
        for a, b in zip(w1, w2):
            if a != b: # first differing char reveals directed edge a -> b
                if b not in adj[a]:
                    adj[a].add(b); indeg[b] += 1
                break

    q = deque(ch for ch, deg in indeg.items() if deg == 0)  # zero-indegree starts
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
        if len(w1) > len(w2) and w1.startswith(w2): return ""  # prefix violation
        for a, b in zip(w1, w2):
            if a != b: adj[a].add(b); break  # add ordering edge a -> b
    state, res = {}, []  # False=visiting, True=finished
    def dfs(c: str) -> bool:
        if c in state: return state[c]  # False means cycle!
        state[c] = False
        if not all(dfs(nxt) for nxt in adj[c]): return False
        state[c] = True
        res.append(c)  # post-order appends sink characters first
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
    prices[src] = 0  # cost to reach source city is 0

    for _ in range(k + 1):  # k stops means up to k + 1 flight legs
        nxt = prices[:]     # snapshot prevents chaining >1 hop inside one round
        for u, v, w in flights:
            if prices[u] + w < nxt[v]:
                nxt[v] = prices[u] + w
        prices = nxt

    return -1 if prices[dst] == float("inf") else prices[dst]`,
    },
    {
      title: 'Way 2: Level-by-Level BFS (SPFA)',
      complexity: 'Time O(k · E) · Space O(V + E)',
      code: `from collections import defaultdict, deque  # FIFO queue for level-by-level / BFS traversal

def findCheapestPrice(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    adj = defaultdict(list)
    for u, v, w in flights: adj[u].append((v, w))
    best = [float("inf")] * n  # lowest cost found so far per city
    best[src] = 0
    q = deque([(src, 0)])
    stops = 0
    while q and stops <= k:  # expand at most k + 1 flight edges
        for _ in range(len(q)):
            u, cost = q.popleft()
            for v, w in adj[u]:
                if cost + w < best[v]:  # only enqueue strictly cheaper routes
                    best[v] = cost + w
                    q.append((v, best[v]))
        stops += 1
    return -1 if best[dst] == float("inf") else best[dst]`,
    },
  ],
};
