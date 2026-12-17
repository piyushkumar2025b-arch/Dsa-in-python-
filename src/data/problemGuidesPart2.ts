import type { ProblemGuide } from './problemGuidesPart1';

export const PROBLEM_GUIDES_PART_2: Record<string, ProblemGuide> = {
  // ================= TREES (14) =================
  'invert-binary-tree': {
    simpleDescription:
      'Flip a binary tree left-to-right like a mirror image: every left child becomes the right child, and every right child becomes the left child.',
    easySteps: [
      'If the current node is None, stop and return None.',
      'Swap node.left and node.right right here.',
      'Recursively invert the left subtree and the right subtree.',
      'Return the root node.',
    ],
  },
  'maximum-depth-of-binary-tree': {
    simpleDescription:
      'Find the height of a binary tree — the maximum number of nodes along any path from the root down to the farthest leaf.',
    easySteps: [
      'If the current node is None, its depth is 0.',
      'Ask for the max depth of the left child and the max depth of the right child.',
      'Take the larger of those two depths and add 1 for the current node.',
      'Return that total up the recursion.',
    ],
  },
  'diameter-of-binary-tree': {
    simpleDescription:
      'Find the longest path (counted in edges) between any two nodes in a binary tree. That path does not have to pass through the root.',
    easySteps: [
      'Keep a variable best = 0 outside the recursion to track the longest bridge seen anywhere.',
      'Write a DFS function that returns the height of a subtree.',
      'At each node, the longest path passing through this node is leftHeight + rightHeight — update best.',
      'Return 1 + max(leftHeight, rightHeight) to the parent so it can build taller paths.',
    ],
  },
  'balanced-binary-tree': {
    simpleDescription:
      'Check if a binary tree is height-balanced — meaning at every single node, the left and right subtree heights differ by at most 1.',
    easySteps: [
      'Write a bottom-up DFS helper that returns both (isBalanced, height) — or -1 when unbalanced.',
      'Recursively check the left child and right child first.',
      'If either child failed or abs(leftHeight - rightHeight) > 1, return False / -1 right away.',
      'Otherwise return 1 + max(leftHeight, rightHeight).',
    ],
  },
  'same-tree': {
    simpleDescription:
      'You are given two binary trees p and q. Check if they have the exact same shape and identical numbers at every position.',
    easySteps: [
      'If both p and q are None, they match — return True.',
      'If only one is None or p.val != q.val, they differ — return False.',
      'Recursively check that p.left matches q.left AND p.right matches q.right.',
      'Return True only when both sides match.',
    ],
  },
  'subtree-of-another-tree': {
    simpleDescription:
      'You are given a big tree root and a small tree subRoot. Check if subRoot appears anywhere inside root with the exact same structure and values.',
    easySteps: [
      'Handle base cases: an empty subRoot is always a subtree; if root is empty while subRoot is not, return False.',
      'At the current root node, call isSameTree(root, subRoot) — if True, return True.',
      'Otherwise recursively check if subRoot matches inside root.left OR root.right.',
      'Return the combined OR result.',
    ],
  },
  'lowest-common-ancestor-of-a-bst': {
    simpleDescription:
      'Given a Binary Search Tree (left < root < right) and two nodes p and q, find the lowest (deepest) shared ancestor node above both p and q.',
    easySteps: [
      'Start a pointer curr at the root of the BST.',
      'If both p and q are smaller than curr, the split must be in the left subtree (curr = curr.left).',
      'If both p and q are larger than curr, the split must be in the right subtree (curr = curr.right).',
      'As soon as p and q lie on opposite sides (or one equals curr), curr is their Lowest Common Ancestor.',
    ],
  },
  'binary-tree-level-order-traversal': {
    simpleDescription:
      'Walk through a binary tree row by row from top to bottom and return each horizontal level as its own list. Example: [[3], [9, 20], [15, 7]].',
    easySteps: [
      'Put the root node into a queue (if root exists).',
      'While the queue is non-empty, measure levelSize = len(queue) before popping.',
      'Pop exactly levelSize nodes for this floor, saving their values and pushing any left/right children for the next floor.',
      'Append this level\'s list of values to the final answer.',
    ],
  },
  'binary-tree-right-side-view': {
    simpleDescription:
      'Imagine standing to the right of a binary tree and looking left. Return the value of the rightmost node visible on each floor from top to bottom.',
    easySteps: [
      'Run a level-order BFS using a queue, processing one full level at a time.',
      'Inside each level loop from i = 0 to levelSize - 1, pop nodes left to right.',
      'Push each node\'s left and right children into the queue for the next level.',
      'Record the value of the very last node (i == levelSize - 1) on each floor.',
    ],
  },
  'count-good-nodes-in-binary-tree': {
    simpleDescription:
      'A node X in a tree is called "good" if no node on the path from the root down to X has a bigger value than X. Count all good nodes.',
    easySteps: [
      'Walk down from the root with DFS while passing maxSoFar along the path.',
      'At each node, if node.val >= maxSoFar, add 1 to your count and update maxSoFar = node.val.',
      'Pass the updated maxSoFar into both left and right recursive calls.',
      'Sum the counts from current node + left subtree + right subtree.',
    ],
  },
  'validate-binary-search-tree': {
    simpleDescription:
      'Check if a binary tree obeys strict Binary Search Tree rules everywhere: every node on the left must be strictly smaller, and every node on the right strictly larger.',
    easySteps: [
      'Pass a valid (low, high) interval down from the root, starting at (-inf, +inf).',
      'At any node, verify low < node.val < high — if not, return False immediately.',
      'For the left child, tighten the upper ceiling to node.val: validate(left, low, node.val).',
      'For the right child, tighten the lower floor to node.val: validate(right, node.val, high).',
    ],
  },
  'kth-smallest-element-in-a-bst': {
    simpleDescription:
      'Find the k-th smallest number inside a Binary Search Tree (1-indexed). Example: k = 1 returns the smallest value in the tree.',
    easySteps: [
      'Remember that an in-order walk (Left -> Node -> Right) visits a BST in sorted ascending order.',
      'Walk down the left branch pushing nodes onto a stack (or use recursion).',
      'Pop the next node, count down k by 1, and if k == 0 return that node\'s value.',
      'Move to that node\'s right child and repeat.',
    ],
  },
  'construct-binary-tree-from-preorder-and-inorder-traversal': {
    simpleDescription:
      'Rebuild the original binary tree when given two arrays: its preorder list (Root first) and its inorder list (Left, Root, Right).',
    easySteps: [
      'Build a quick dictionary mapping each value -> its index in the inorder array.',
      'The very first unread value in preorder is always the root of the current subtree.',
      'Look up that root value in inorder: everything to its left belongs to the left subtree, everything right belongs to the right.',
      'Recursively build the left subtree first, then the right subtree.',
    ],
  },
  'binary-tree-maximum-path-sum': {
    simpleDescription:
      'Find the largest possible sum along any simple path between two nodes in a binary tree (node values can be negative, so you can skip weak branches).',
    easySteps: [
      'Keep a global best = root.val and write a DFS helper returning the best single downward branch sum.',
      'At each node, get leftGain = max(dfs(left), 0) and rightGain = max(dfs(right), 0) — ignore negative branches.',
      'Update best = max(best, node.val + leftGain + rightGain) in case the winning path arches across this node.',
      'Return node.val + max(leftGain, rightGain) so the parent can continue at most one branch.',
    ],
  },

  // ================= TRIES (3) =================
  'implement-trie': {
    simpleDescription:
      'Build a prefix tree (Trie) with insert(word), search(word), and startsWith(prefix) so word lookups and autocomplete run in O(word length) time.',
    easySteps: [
      'Create a TrieNode with a children dictionary/array and an isEnd boolean flag.',
      'For insert(word), walk letter by letter from root, creating missing child nodes, then mark the final node isEnd = True.',
      'For search(word), walk the letters; return True only if you don\'t hit a dead end AND the last node has isEnd == True.',
      'For startsWith(prefix), walk the letters; return True as long as every character path exists.',
    ],
  },
  'design-add-and-search-words-data-structure': {
    simpleDescription:
      'Build a dictionary supporting addWord(word) and search(word), where "." can act as a wildcard matching any single letter (e.g. "b.d" matches "bad").',
    easySteps: [
      'Store inserted words inside a normal Trie tree.',
      'For search(word), write a DFS helper(index, node).',
      'If the current character is a regular letter, follow that single child (or return False if missing).',
      'If the current character is ".", try ALL children at that node and return True if any branch reaches the end.',
    ],
  },
  'word-search-ii': {
    simpleDescription:
      'You are given a grid of letters and a list of target words. Find all words from the list that can be traced along adjacent cells without reusing a cell in the same word.',
    easySteps: [
      'Put all target words into a Trie so you can search for every word in one shared board scan.',
      'Start DFS from every cell (r, c) whose letter exists at the root of the Trie.',
      'Mark the current cell as visited (e.g. "#"), record any completed word at that Trie node, and mark it found so it isn\'t duplicated.',
      'Explore all 4 neighbors matching child letters in the Trie, then restore the cell before backtracking.',
    ],
  },

  // ================= HEAP / PRIORITY QUEUE (7) =================
  'kth-largest-element-in-a-stream': {
    simpleDescription:
      'Maintain a stream of test scores where new scores keep arriving via add(val). After every addition, return the k-th highest score so far.',
    easySteps: [
      'Keep a min-heap holding ONLY the top k largest numbers seen so far.',
      'Push each incoming score onto the min-heap.',
      'Whenever the heap grows bigger than k, pop the smallest number so only the top k stay.',
      'The root of this size-k min-heap (heap[0]) is automatically the k-th largest score.',
    ],
  },
  'last-stone-weight': {
    simpleDescription:
      'Each turn, grab the two heaviest stones and smash them together. If they weigh the same, both vanish; otherwise the leftover weight (y - x) goes back in. Return the last stone left (or 0).',
    easySteps: [
      'Put all stone weights into a max-heap (in Python, push negative weights into heapq).',
      'While at least two stones remain, pop the heaviest (y) and second heaviest (x).',
      'If y != x, push the leftover stone (y - x) back into the heap.',
      'When 0 or 1 stone remains, return its weight (or 0 if empty).',
    ],
  },
  'k-closest-points-to-origin': {
    simpleDescription:
      'You are given (x, y) coordinates on a map and a number k. Return the k points closest to (0, 0).',
    easySteps: [
      'Measure closeness using squared distance x*x + y*y (no need for slow square roots).',
      'Keep a max-heap of size k (or sort points by distance if simple).',
      'Push each point with its distance; if the heap exceeds size k, pop the farthest point.',
      'Return the k points remaining in the heap.',
    ],
  },
  'kth-largest-element-in-an-array': {
    simpleDescription:
      'Find the k-th largest value in an unsorted list (as if sorted from largest to smallest). Example: [3, 2, 1, 5, 6, 4], k = 2 -> 5.',
    easySteps: [
      'Option A (easiest): Keep a min-heap of size k, push each number, pop whenever size > k, then return heap[0].',
      'Option B (Quickselect): Pick a pivot and partition smaller numbers left, larger numbers right.',
      'Check which side holds the target index (n - k) and only recurse on that half.',
      'Stop as soon as the pivot lands right at index (n - k).',
    ],
  },
  'task-scheduler': {
    simpleDescription:
      'You have CPU tasks labeled A–Z and a cooldown time n between identical tasks. Each interval runs 1 task or sits idle. Find the shortest total time to finish every task.',
    easySteps: [
      'Count how many times each task letter appears.',
      'Notice the most frequent task sets the spacing skeleton: (maxFreq - 1) full blocks of length (n + 1).',
      'Count how many tasks tie for maxFreq and add them to the final block.',
      'Return max(len(tasks), formula) because if plenty of other tasks exist, no idle slots are needed at all.',
    ],
  },
  'design-twitter': {
    simpleDescription:
      'Design a mini Twitter with postTweet, follow, unfollow, and getNewsFeed(userId) which returns the 10 newest tweets from the user and everyone they follow.',
    easySteps: [
      'Assign an increasing global timestamp to every new tweet and append (time, tweetId) to that user\'s tweet list.',
      'Store a set of followed IDs for each user (always include the user themselves when reading the feed).',
      'To build getNewsFeed, push each followed user\'s latest tweet onto a max-heap ordered by time.',
      'Pop up to 10 times; after popping a tweet from someone, push their next older tweet onto the heap.',
    ],
  },
  'find-median-from-data-stream': {
    simpleDescription:
      'Numbers arrive one by one into a live data stream. Support addNum(num) and findMedian() to return the middle value (or average of two middle values) anytime.',
    easySteps: [
      'Split numbers into two balanced heaps: a max-heap for the smaller half and a min-heap for the larger half.',
      'Push each new number into the small max-heap, then move its biggest value to the large min-heap if sizes or order become unbalanced.',
      'Keep both heaps within 1 item in size of each other.',
      'For findMedian(), either read the top of the slightly larger heap or average both tops if sizes are equal.',
    ],
  },

  // ================= BACKTRACKING (9) =================
  'subsets': {
    simpleDescription:
      'You are given a list of unique numbers. Return every possible subset (power set), including the empty set []. Example: [1, 2] -> [[], [1], [2], [1, 2]].',
    easySteps: [
      'Walk through each index i from 0 to len(nums) with a current path list.',
      'At every step, record a copy of path if at the end (or record path at every call).',
      'For index i, make two choices: pick nums[i] (append and recurse i + 1), then undo it (pop) and skip nums[i] (recurse i + 1).',
      'Return all collected subsets.',
    ],
  },
  'combination-sum': {
    simpleDescription:
      'You are given distinct candidate numbers and a target. Find all unique combinations that add up to target, where you can reuse the same number as many times as you like.',
    easySteps: [
      'Track your current index i, chosen list path, and remaining total.',
      'If total == 0, save a copy of path; if total < 0 or i >= len(candidates), stop this branch.',
      'Branch 1 (reuse): include candidates[i], stay at index i, and subtract candidates[i] from remaining total.',
      'Branch 2 (skip): pop candidates[i] and advance to i + 1 so combinations don\'t repeat in a different order.',
    ],
  },
  'permutations': {
    simpleDescription:
      'You are given distinct numbers. Return all possible orderings (arrangements) of them. Example: [1, 2, 3] has 6 orderings.',
    easySteps: [
      'Build one arrangement at a time while remembering which numbers are already used.',
      'When your current arrangement reaches len(nums), save a copy of it.',
      'Otherwise loop over every unused number, add it to path, recurse, then pop it back off (backtrack).',
      'Return all saved permutations.',
    ],
  },
  'subsets-ii': {
    simpleDescription:
      'Like Subsets, except the input list can contain duplicate numbers. Return all unique subsets with zero duplicate sets.',
    easySteps: [
      'Sort nums first so equal numbers stand right next to each other.',
      'At index i, first recurse including nums[i].',
      'When choosing the skip branch, advance i past all duplicate copies (while nums[i] == nums[i + 1]).',
      'This guarantees identical subsets are never built twice.',
    ],
  },
  'combination-sum-ii': {
    simpleDescription:
      'Find all unique combinations of candidates that add up to target, where each number in the array can be used at most once and duplicates may exist in the input.',
    easySteps: [
      'Sort candidates first so duplicates sit side by side.',
      'Loop j from start index forward; if j > start and candidates[j] == candidates[j - 1], skip it to avoid duplicate combinations.',
      'If candidates[j] > remaining target, break early since sorted numbers only grow bigger.',
      'Pick candidates[j], recurse from j + 1 with remaining - candidates[j], then pop to try the next choice.',
    ],
  },
  'word-search': {
    simpleDescription:
      'You are given a 2D board of letters and a word. Check if you can spell the word by walking up/down/left/right through adjacent cells without reusing any cell.',
    easySteps: [
      'Loop through every cell (r, c) on the grid as a potential starting letter.',
      'In DFS(r, c, idx): return True when idx == len(word); return False if out of bounds or cell != word[idx].',
      'Temporarily mark board[r][c] as visited (like "#") so this path cannot step back onto it.',
      'Try all 4 directions for idx + 1; restore board[r][c] before returning.',
    ],
  },
  'palindrome-partitioning': {
    simpleDescription:
      'Split a string into pieces so that every piece is a palindrome (reads the same forwards and backwards). Return all possible ways to slice it. Example: "aab" -> [["a","a","b"], ["aa","b"]].',
    easySteps: [
      'Start slicing from index i = 0.',
      'Try every end index j from i to len(s) - 1.',
      'If the slice s[i : j + 1] is a palindrome, append it to path and recurse from j + 1.',
      'When i reaches len(s), save a copy of path, then pop and try longer slices.',
    ],
  },
  'letter-combinations-of-a-phone-number': {
    simpleDescription:
      'Given phone digits like "23" (where 2 maps to "abc" and 3 maps to "def"), return all letter strings the digits can represent.',
    easySteps: [
      'If the digits string is empty, return [] immediately.',
      'Store a lookup map from each digit ("2".."9") to its letters.',
      'At position idx, loop through every letter mapped to digits[idx].',
      'Append that letter, recurse on idx + 1, and save the string once idx == len(digits).',
    ],
  },
  'n-queens': {
    simpleDescription:
      'Place n chess queens on an n × n board so no two queens can attack each other (no shared row, column, or diagonal). Return every valid board layout.',
    easySteps: [
      'Place exactly one queen per row, working top to bottom (row 0 to n - 1).',
      'Keep 3 fast sets to remember blocked columns, (r - c) main diagonals, and (r + c) anti-diagonals.',
      'In row r, test every column c; if c, r - c, and r + c are all free, place "Q" there and mark all 3 sets.',
      'Recurse to row r + 1; save the board when r == n, then unmark sets and remove "Q" on backtrack.',
    ],
  },

  // ================= GRAPHS (13) =================
  'number-of-islands': {
    simpleDescription:
      'You are given a grid of "1" (land) and "0" (water). Count how many separate islands exist, where land cells connect horizontally or vertically.',
    easySteps: [
      'Scan every cell (r, c) in the grid.',
      'Whenever you step on unvisited land ("1"), increment your island counter by 1.',
      'Launch DFS/BFS from (r, c) to turn every connected "1" into "0" (sink the whole island so it is never counted twice).',
      'Finish scanning the grid and return the island count.',
    ],
  },
  'max-area-of-island': {
    simpleDescription:
      'Given a grid of 1s (land) and 0s (water), find the size (cell count) of the biggest single island.',
    easySteps: [
      'Loop over every cell (r, c) in the grid.',
      'Whenever you find a 1, call a DFS helper that returns the area of that connected island.',
      'Inside DFS, turn visited 1s into 0s and return 1 + sum of DFS on all 4 neighbors.',
      'Track and return the maximum area found across the whole grid.',
    ],
  },
  'clone-graph': {
    simpleDescription:
      'Make a deep copy of an undirected graph so every node and neighbor connection is duplicated without sharing any old node objects.',
    easySteps: [
      'Keep a dictionary mapping originalNode -> clonedNode so cycles don\'t cause infinite loops.',
      'Write a DFS(node) helper: if node is already in the dictionary, immediately return its clone.',
      'Otherwise create a new copy node, save it in the dictionary BEFORE visiting neighbors.',
      'Loop through node.neighbors and append dfs(neighbor) to clone.neighbors.',
    ],
  },
  'walls-and-gates': {
    simpleDescription:
      'You are given a grid containing walls (-1), gates (0), and empty rooms (INF). Fill every empty room with its shortest distance to the nearest gate.',
    easySteps: [
      'Put ALL gate coordinates (cells equal to 0) into a BFS queue at the very beginning.',
      'Run multi-source BFS outward 1 step at a time.',
      'Whenever a neighbor is still INF (an unvisited empty room), set its distance to currentDist + 1 and push it into the queue.',
      'Because BFS explores shortest steps first, the first gate wave to reach a room is guaranteed to be closest.',
    ],
  },
  'rotting-oranges': {
    simpleDescription:
      'In a grid of fresh (1) and rotten (2) oranges, every minute a rotten orange spoils its 4 adjacent fresh neighbors. Find how many minutes until no fresh oranges remain (or -1 if impossible).',
    easySteps: [
      'Count all fresh oranges and push all initially rotten orange coordinates into a BFS queue.',
      'While the queue is non-empty and freshCount > 0, process one full minute (one BFS layer) at a time.',
      'Turn adjacent fresh oranges rotten, decrease freshCount, and push them for the next minute.',
      'After BFS finishes, return minutes if freshCount == 0, else -1.',
    ],
  },
  'pacific-atlantic-water-flow': {
    simpleDescription:
      'Rain falls on an island grid where water flows to equal or lower cells. The Pacific Ocean touches the top/left edges and the Atlantic touches the bottom/right edges. Find all cells that can drain to BOTH oceans.',
    easySteps: [
      'Instead of flowing downhill from every cell, flow UPHILL backwards from each ocean edge.',
      'Run DFS/BFS from the top and left borders (to >= height neighbors) to mark all Pacific-reachable cells.',
      'Run DFS/BFS from the bottom and right borders (to >= height neighbors) to mark all Atlantic-reachable cells.',
      'Return every cell that belongs to both sets.',
    ],
  },
  'surrounded-regions': {
    simpleDescription:
      'You are given a grid of "X" and "O". Flip every "O" region completely surrounded by "X" into "X" — any "O" touching the border (or connected to a border "O") stays safe.',
    easySteps: [
      'Walk around the 4 outer edges of the grid and find every "O".',
      'Run DFS/BFS from those border "O"s to temporarily mark them as safe (e.g. "T").',
      'Scan the entire grid: flip every remaining trapped "O" into "X".',
      'Restore every temporary "T" back into "O".',
    ],
  },
  'course-schedule': {
    simpleDescription:
      'You have numCourses courses and prerequisite pairs [a, b] meaning you must take b before a. Check whether it is possible to finish all courses (meaning no circular dependency cycle).',
    easySteps: [
      'Build an adjacency list graph b -> [courses unlocked by b] and count each course\'s indegree (number of prerequisites).',
      'Put every course with indegree 0 (no prerequisites left) into a queue.',
      'Pop courses one by one, count them as completed, and reduce the indegree of each course they unlock.',
      'Whenever a neighbor\'s indegree hits 0, push it into the queue. Return True if completed == numCourses.',
    ],
  },
  'course-schedule-ii': {
    simpleDescription:
      'Same prerequisite setup as Course Schedule, except return an actual valid order to take all courses — or [] if a cycle makes finishing impossible.',
    easySteps: [
      'Build the prerequisite graph and an indegree array counting required prerequisites per course.',
      'Start a queue with all courses having indegree 0.',
      'Pop a course, append it to your order list, and decrement indegree for all its dependents (pushing newly 0 ones).',
      'If len(order) == numCourses, return order; otherwise a cycle exists, so return [].',
    ],
  },
  'graph-valid-tree': {
    simpleDescription:
      'You are given n nodes and undirected edges. Check if those edges connect all nodes into one single valid tree (fully connected and zero cycles).',
    easySteps: [
      'A valid tree with n nodes MUST have exactly n - 1 edges — return False immediately if len(edges) != n - 1.',
      'Run DFS/BFS from node 0 (or Union-Find) across all edges.',
      'Track visited nodes without treating the immediate parent edge as a cycle.',
      'Return True if zero cycles exist AND all n nodes were visited.',
    ],
  },
  'number-of-connected-components-in-an-undirected-graph': {
    simpleDescription:
      'You are given n nodes labeled 0 to n - 1 and a list of undirected edges. Count how many separate connected islands (groups) exist.',
    easySteps: [
      'Start with components = n (each node starts as its own isolated island) using Union-Find (or DFS).',
      'For each edge [u, v], find the group leaders of u and v.',
      'If they belong to different groups, merge them together and subtract 1 from components.',
      'After processing every edge, return components.',
    ],
  },
  'redundant-connection': {
    simpleDescription:
      'You have a tree that got one extra edge added, creating a loop. Find that extra edge (if multiple, return the one appearing last in the input) whose removal restores a valid tree.',
    easySteps: [
      'Initialize a Union-Find structure with parent[i] = i.',
      'Process the edges one by one in the exact order given.',
      'For edge [u, v], check if u and v already share the same root leader.',
      'If they already connect, this edge completes a loop — return [u, v] immediately; otherwise union them.',
    ],
  },
  'word-ladder': {
    simpleDescription:
      'Change beginWord into endWord one letter at a time, where every intermediate word must be in wordList. Find the fewest words in the transformation chain (or 0 if impossible).',
    easySteps: [
      'Put wordList into a set — if endWord is not inside, return 0 right away.',
      'Build wildcard pattern buckets like "h*t" -> ["hot", "hit"] (or try changing each letter a–z).',
      'Run BFS starting from (beginWord, steps = 1) using a visited set.',
      'The first time BFS pops endWord, return steps immediately.',
    ],
  },

  // ================= ADVANCED GRAPHS (6) =================
  'reconstruct-itinerary': {
    simpleDescription:
      'You are given airline tickets [from, to]. Use every single ticket once starting from "JFK" to build the full route, picking alphabetical order whenever multiple choices exist.',
    easySteps: [
      'Group outgoing flights per airport and sort each airport\'s destination list in reverse order (so .pop() grabs the smallest alphabetically).',
      'Run DFS starting at "JFK".',
      'While the current airport still has unused outgoing tickets, pop the next alphabetical destination and recurse.',
      'Append the airport to route AFTER its outgoing flights run out, then reverse route at the end.',
    ],
  },
  'min-cost-to-connect-all-points': {
    simpleDescription:
      'You are given points on a 2D map. Connect all points with wires where wire cost is |x1 - x2| + |y1 - y2|. Find the minimum total wire cost (Minimum Spanning Tree).',
    easySteps: [
      'Pick any point (like point 0) to start Prim\'s algorithm with a min-heap of (cost, pointIndex).',
      'Pop the cheapest edge leading to an unvisited point.',
      'Mark that point visited, add its edge cost to totalCost, and push distances from it to all still-unvisited points.',
      'Stop as soon as all n points are connected.',
    ],
  },
  'network-delay-time': {
    simpleDescription:
      'Send a signal from node k across directed weighted cables (u -> v taking w time). Return how long until EVERY node receives the signal (or -1 if some node is unreachable).',
    easySteps: [
      'Build an adjacency list mapping u -> (v, weight).',
      'Run Dijkstra\'s algorithm with a min-heap starting at (0, k).',
      'When popping the shortest unvisited node, save its arrival time and push neighbors with (time + weight).',
      'Once done, return the slowest arrival time if all n nodes were reached, else -1.',
    ],
  },
  'swim-in-rising-water': {
    simpleDescription:
      'Each grid cell has an elevation. Water rises to level t at time t, letting you swim through cells with elevation <= t. Find the minimum time t to swim from top-left (0, 0) to bottom-right (n-1, n-1).',
    easySteps: [
      'Think of this as finding a path from (0, 0) to (n-1, n-1) that minimizes the tallest cell stepped on.',
      'Push (grid[0][0], 0, 0) into a min-heap and track visited cells.',
      'Always pop the cell with the smallest maxElevationSeen so far; if it is (n-1, n-1), return that elevation.',
      'Push unvisited 4-neighbors with max(currentMax, grid[nr][nc]).',
    ],
  },
  'alien-dictionary': {
    simpleDescription:
      'You are given a sorted list of words from an alien alphabet. Deduce a valid letter order for that alphabet (or "" if the word list contradicts itself).',
    easySteps: [
      'Compare each neighboring pair of words w1 and w2 to find the very first index where their letters differ.',
      'If w1 is longer than w2 and starts with w2 (e.g. "abc", "ab"), that is impossible — return "".',
      'Add a directed rule (w1[j] comes before w2[j]) into a graph and track each letter\'s indegree.',
      'Run Kahn\'s topological BFS from 0-indegree letters; return the order if all unique letters were used, else "".',
    ],
  },
  'cheapest-flights-within-k-stops': {
    simpleDescription:
      'Find the cheapest flight price from src to dst using at most k layover stops (which means at most k + 1 flight edges). Return -1 if no valid route exists.',
    easySteps: [
      'Create a dist array initialized to infinity, with dist[src] = 0.',
      'Repeat Bellman-Ford relaxation k + 1 times (one pass per flight leg).',
      'Copy dist into tempDist before each pass so you don\'t chain extra flights inside the same stop round.',
      'After k + 1 rounds, return dist[dst] if finite, otherwise -1.',
    ],
  },
};
