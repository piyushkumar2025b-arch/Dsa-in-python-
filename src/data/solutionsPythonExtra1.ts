import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PYTHON_EXTRA_1: Record<string, SolutionApproach[]> = {
  'valid-anagram': [
    {
      title: 'Way 3: 26-Slot Count Array (Easiest Fixed Array)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t):  # different lengths cannot be anagrams
        return False
    counts = [0] * 26     # balance counter for 'a'..'z'
    for i in range(len(s)):
        counts[ord(s[i]) - ord("a")] += 1  # add letter from s
        counts[ord(t[i]) - ord("a")] -= 1  # cancel letter from t
    return all(c == 0 for c in counts)     # every letter must cancel to 0`,
    },
  ],
  'group-anagrams': [
    {
      title: 'Way 3: Plain Dict + String Key (Easiest Without Imports)',
      complexity: 'Time O(m · n log n) · Space O(m · n)',
      code: `def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = {}  # sorted string -> list of matching words
    for word in strs:
        key = "".join(sorted(word))  # e.g. "eat" -> "aet"
        if key not in groups:
            groups[key] = []         # create bucket on first sight
        groups[key].append(word)
    return list(groups.values())`,
    },
  ],
  'top-k-frequent-elements': [
    {
      title: 'Way 3: Min-Heap of Size k (Optimal Space)',
      complexity: 'Time O(n log k) · Space O(n)',
      code: `import heapq  # priority queue (heap) to always grab min/max item fast
from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    heap = []  # min-heap keeps only top k (freq, num) pairs
    for num, freq in counts.items():
        heapq.heappush(heap, (freq, num))
        if len(heap) > k:       # evict smallest frequency when size exceeds k
            heapq.heappop(heap)
    return [num for _, num in heap]`,
    },
  ],
  'product-of-array-except-self': [
    {
      title: 'Way 3: Count Zeros + Total Product (Easiest Math Idea)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def productExceptSelf(nums: list[int]) -> list[int]:
    zeros = nums.count(0)  # count how many zeros appear in nums
    if zeros > 1:          # two+ zeros make every product 0
        return [0] * len(nums)
    total = 1
    for n in nums:
        if n != 0: total *= n  # product of all non-zero numbers
    res = []
    for n in nums:
        if zeros == 1: res.append(total if n == 0 else 0)
        else: res.append(total // n)  # safe integer division when no zeros
    return res`,
    },
  ],
  'valid-sudoku': [
    {
      title: 'Way 3: Simple Helper Checks (Easiest Step-by-Step)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def isValidSudoku(board: list[list[str]]) -> bool:
    def has_dup(cells: list[str]) -> bool:
        digits = [x for x in cells if x != "."]  # ignore blank squares
        return len(digits) != len(set(digits))

    for i in range(9):
        if has_dup(board[i]): return False                    # check row i
        if has_dup([board[r][i] for r in range(9)]): return False  # check col i
    for br in range(0, 9, 3):
        for bc in range(0, 9, 3):
            box = [board[br + r][bc + c] for r in range(3) for c in range(3)]
            if has_dup(box): return False  # check 3x3 sub-box
    return True`,
    },
  ],
  'encode-and-decode-strings': [
    {
      title: 'Way 3: Non-ASCII Join Separator (Easiest Pythonic)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def encode(strs: list[str]) -> str:
    # Use a character outside standard ASCII (chr(257)) as a safe boundary
    if not strs:
        return ""
    return chr(257).join(strs)  # join all words with sentinel char

def decode(s: str) -> list[str]:
    if s == "":
        return []
    return s.split(chr(257))    # split back on the exact sentinel char`,
    },
  ],
  'longest-consecutive-sequence': [
    {
      title: 'Way 3: Sequence Length Map (DP Boundaries)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def longestConsecutive(nums: list[int]) -> int:
    lengths = {}  # boundary value -> length of its consecutive streak
    best = 0
    for n in nums:
        if n in lengths: continue  # skip duplicates
        left = lengths.get(n - 1, 0)
        right = lengths.get(n + 1, 0)
        total = left + 1 + right   # merge left and right streaks
        lengths[n] = total
        lengths[n - left] = total  # update leftmost boundary
        lengths[n + right] = total # update rightmost boundary
        best = max(best, total)
    return best`,
    },
  ],
  'valid-palindrome': [
    {
      title: 'Way 3: Simple Loop Filter + Compare',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isPalindrome(s: str) -> bool:
    letters = ""  # build clean lowercase alphanumeric string
    for ch in s:
        if ch.isalnum():
            letters += ch.lower()
    # Compare characters from front and back using index i
    n = len(letters)
    for i in range(n // 2):  # scan through each element one step at a time
        if letters[i] != letters[n - 1 - i]:
            return False
    return True`,
    },
  ],
  'two-sum-ii': [
    {
      title: 'Way 3: Hash Map Lookup (Easiest Same Idea as Two Sum)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def twoSum(numbers: list[int], target: int) -> list[int]:
    seen = {}  # value -> 1-based index
    for i, n in enumerate(numbers, start=1):  # start=1 handles 1-indexing
        need = target - n
        if need in seen:
            return [seen[need], i]  # found earlier complement
        seen[n] = i
    return []`,
    },
  ],
  '3sum': [
    {
      title: 'Way 3: Brute Force Triple Loop + Set (Easiest Logic)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()  # sorting ensures each valid triplet is naturally ordered
    seen = set()
    n = len(nums)
    for i in range(n):  # scan through each element one step at a time
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if nums[i] + nums[j] + nums[k] == 0:
                    seen.add((nums[i], nums[j], nums[k]))  # deduplicate with set
    return [list(t) for t in seen]`,
    },
  ],
  'container-with-most-water': [
    {
      title: 'Way 3: Shrink Both Ends While Skipping Shorter Heights',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxArea(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        h = min(height[l], height[r])  # limiting wall height
        best = max(best, (r - l) * h)
        while l < r and height[l] <= h: l += 1  # skip walls <= h on left
        while l < r and height[r] <= h: r -= 1  # skip walls <= h on right
    return best`,
    },
  ],
  'trapping-rain-water': [
    {
      title: 'Way 3: Brute Force Left/Right Scan per Bar (Easiest to Picture)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def trap(height: list[int]) -> int:
    water = 0
    n = len(height)
    for i in range(n):
        left_tallest = max(height[: i + 1])   # tallest bar at or left of i
        right_tallest = max(height[i:])       # tallest bar at or right of i
        water += min(left_tallest, right_tallest) - height[i]  # water above i
    return water`,
    },
  ],
  'best-time-to-buy-and-sell-stock': [
    {
      title: 'Way 3: Brute Force All Buy/Sell Pairs (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def maxProfit(prices: list[int]) -> int:
    best = 0  # default 0 profit if prices only drop
    for buy in range(len(prices)):
        for sell in range(buy + 1, len(prices)):
            profit = prices[sell] - prices[buy]  # sell after buy day
            best = max(best, profit)
    return best`,
    },
  ],
  'longest-substring-without-repeating-characters': [
    {
      title: 'Way 3: Check Every Starting Index (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    best = 0
    for start in range(len(s)):
        seen = set()  # unique chars starting from index start
        for end in range(start, len(s)):
            if s[end] in seen:  # repeat hit -> stop extending this start
                break
            seen.add(s[end])
        best = max(best, len(seen))  # update longest unique run
    return best`,
    },
  ],
  'longest-repeating-character-replacement': [
    {
      title: 'Way 3: Test Each Target Letter A–Z (Easiest Window Idea)',
      complexity: 'Time O(26n) · Space O(1)',
      code: `def characterReplacement(s: str, k: int) -> int:
    best = 0
    for target in set(s):  # try turning every window into this letter
        l = diffs = 0
        for r, ch in enumerate(s):
            if ch != target: diffs += 1  # need 1 replacement for non-target char
            while diffs > k:             # too many edits -> shrink from left
                if s[l] != target: diffs -= 1
                l += 1
            best = max(best, r - l + 1)
    return best`,
    },
  ],
  'permutation-in-string': [
    {
      title: 'Way 3: Fixed 26-Letter Array Window (No Dict Deletions)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def checkInclusion(s1: str, s2: str) -> bool:
    if len(s1) > len(s2): return False
    need, win = [0] * 26, [0] * 26
    for i in range(len(s1)):  # fill initial window counts
        need[ord(s1[i]) - ord("a")] += 1
        win[ord(s2[i]) - ord("a")] += 1
    if need == win: return True
    for r in range(len(s1), len(s2)):
        win[ord(s2[r]) - ord("a")] += 1            # add entering char
        win[ord(s2[r - len(s1)]) - ord("a")] -= 1  # drop leaving char
        if need == win: return True
    return False`,
    },
  ],
  'minimum-window-substring': [
    {
      title: 'Way 3: Check All Substrings (Easiest Brute Force)',
      complexity: 'Time O(n² · |t|) · Space O(n)',
      code: `from collections import Counter

def minWindow(s: str, t: str) -> str:
    need = Counter(t)
    best = ""
    for l in range(len(s)):  # scan through each element one step at a time
        win = Counter()
        for r in range(l, len(s)):
            win[s[r]] += 1
            if all(win[c] >= need[c] for c in need):  # valid window found
                if not best or r - l + 1 < len(best):
                    best = s[l : r + 1]
                break  # extending r further can only make it longer
    return best`,
    },
  ],
  'sliding-window-maximum': [
    {
      title: 'Way 3: Slice max() Per Window (Easiest One-Loop)',
      complexity: 'Time O(n · k) · Space O(1)',
      code: `def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    res = []  # store maximum of each k-sized window
    for i in range(len(nums) - k + 1):
        window = nums[i : i + k]  # slice current window of length k
        res.append(max(window))   # append highest element in window
    return res`,
    },
  ],
  'valid-parentheses': [
    {
      title: 'Way 3: Push Expected Closer onto Stack (Super Clean)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isValid(s: str) -> bool:
    stack = []  # push the closing bracket we expect to see later
    for ch in s:
        if ch == "(": stack.append(")")  # save current item into result/state list
        elif ch == "[": stack.append("]")
        elif ch == "{": stack.append("}")
        elif not stack or stack.pop() != ch:  # closer must match stack top
            return False
    return len(stack) == 0`,
    },
  ],
  'min-stack': [
    {
      title: 'Way 3: Simple List + Scan for Min (Easiest to Understand)',
      complexity: 'Time O(1) push/pop, O(n) getMin · Space O(n)',
      code: `class MinStack:
    def __init__(self):
        self.items = []  # plain Python list holds stack values

    def push(self, val: int) -> None:
        self.items.append(val)  # push to top

    def pop(self) -> None:
        self.items.pop()        # remove top element

    def top(self) -> int:
        return self.items[-1]   # peek last element

    def getMin(self) -> int:
        return min(self.items)  # scan list for smallest element`,
    },
  ],
  'evaluate-reverse-polish-notation': [
    {
      title: 'Way 3: Clean Helper Function (Easiest to Read)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def evalRPN(tokens: list[str]) -> int:
    def apply_op(a: int, b: int, op: str) -> int:
        if op == "+": return a + b
        if op == "-": return a - b
        if op == "*": return a * b
        return int(a / b)  # truncate division toward zero

    stack = []
    for tok in tokens:  # scan through each element one step at a time
        if tok in ("+", "-", "*", "/"):
            b, a = stack.pop(), stack.pop()  # pop right then left
            stack.append(apply_op(a, b, tok))
        else:
            stack.append(int(tok))
    return stack[0]`,
    },
  ],
  'generate-parentheses': [
    {
      title: 'Way 3: Iterative BFS Queue (No Recursion)',
      complexity: 'Time O(4ⁿ / √n) · Space O(4ⁿ / √n)',
      code: `from collections import deque

def generateParenthesis(n: int) -> list[str]:
    res = []
    q = deque([("", 0, 0)])  # (current_string, open_count, close_count)
    while q:
        s, o, c = q.popleft()
        if len(s) == 2 * n:  # complete balanced string
            res.append(s)
            continue
        if o < n: q.append((s + "(", o + 1, c))      # add "("
        if c < o: q.append((s + ")", o, c + 1))      # add ")"
    return res`,
    },
  ],
  'daily-temperatures': [
    {
      title: 'Way 3: Walk Backward Jumping Over Colder Days (O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    res = [0] * n
    hottest = 0  # warmest temperature seen to the right
    for i in range(n - 1, -1, -1):
        if temperatures[i] >= hottest:
            hottest = temperatures[i]  # no warmer day exists to the right
            continue
        days = 1
        while temperatures[i + days] <= temperatures[i]:
            days += res[i + days]  # jump directly to next warmer day
        res[i] = days
    return res`,
    },
  ],
  'car-fleet': [
    {
      title: 'Way 3: Precompute Time Array Sorted by Position (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def carFleet(target: int, position: list[int], speed: list[int]) -> int:
    # Pair each car's position with the hours it needs to reach target
    times = [(pos, (target - pos) / spd) for pos, spd in zip(position, speed)]
    times.sort(reverse=True)  # process from closest to target -> farthest
    fleets = 0
    lead_time = 0.0
    for _, t in times:
        if t > lead_time:     # strictly slower car starts a new fleet
            fleets += 1
            lead_time = t
    return fleets`,
    },
  ],
  'largest-rectangle-in-histogram': [
    {
      title: 'Way 3: Precompute Next/Prev Smaller Index Arrays',
      complexity: 'Time O(n) · Space O(n)',
      code: `def largestRectangleArea(heights: list[int]) -> int:
    n = len(heights)
    left, right, stack = [-1] * n, [n] * n, []
    for i in range(n):  # find nearest shorter bar on the left
        while stack and heights[stack[-1]] >= heights[i]:
            stack.pop()
        left[i] = stack[-1] if stack else -1
        stack.append(i)  # save current item into result/state list
    stack.clear()
    for i in range(n - 1, -1, -1):  # find nearest shorter bar on the right
        while stack and heights[stack[-1]] >= heights[i]:
            stack.pop()
        right[i] = stack[-1] if stack else n
        stack.append(i)
    return max(heights[i] * (right[i] - left[i] - 1) for i in range(n))`,
    },
  ],
  'binary-search': [
    {
      title: 'Way 3: Recursive Binary Search (Clean Divide & Conquer)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `def search(nums: list[int], target: int) -> int:
    def helper(l: int, r: int) -> int:
        if l > r: return -1  # empty range -> target not present
        mid = (l + r) // 2
        if nums[mid] == target: return mid
        if nums[mid] < target: return helper(mid + 1, r)  # search right half
        return helper(l, mid - 1)                         # search left half

    return helper(0, len(nums) - 1)`,
    },
  ],
  'search-a-2d-matrix': [
    {
      title: 'Way 3: Binary Search Row, Then Column (Two Easy Searches)',
      complexity: 'Time O(log m + log n) · Space O(1)',
      code: `import bisect

def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    # Step 1: find candidate row whose first element <= target
    top, bot = 0, len(matrix) - 1
    while top <= bot:  # repeat step until stopping condition is met
        mid = (top + bot) // 2
        if matrix[mid][0] <= target <= matrix[mid][-1]:
            idx = bisect.bisect_left(matrix[mid], target)  # Step 2: search row
            return idx < len(matrix[mid]) and matrix[mid][idx] == target
        if target < matrix[mid][0]: bot = mid - 1
        else: top = mid + 1
    return False`,
    },
  ],
  'koko-eating-bananas': [
    {
      title: 'Way 3: Simple Helper + Linear Speed Check (Easiest)',
      complexity: 'Time O(n · max(piles)) · Space O(1)',
      code: `def minEatingSpeed(piles: list[int], h: int) -> int:
    def can_finish(speed: int) -> bool:
        hours = 0
        for p in piles:
            hours += (p + speed - 1) // speed  # round up p / speed
        return hours <= h

    # Test speeds starting from slowest (1) up to max(piles)
    for k in range(1, max(piles) + 1):
        if can_finish(k):  # first speed that finishes within h hours is minimum
            return k
    return max(piles)`,
    },
  ],
  'find-minimum-in-rotated-sorted-array': [
    {
      title: 'Way 3: Built-in min() / Binary Search with min_val',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def findMin(nums: list[int]) -> int:
    l, r = 0, len(nums) - 1
    best = nums[0]  # track smallest value seen in any sorted half
    while l <= r:
        if nums[l] < nums[r]:  # whole range [l..r] is already sorted
            best = min(best, nums[l])
            break
        mid = (l + r) // 2
        best = min(best, nums[mid])
        if nums[mid] >= nums[l]: l = mid + 1  # left sorted -> search right
        else: r = mid - 1                     # right sorted -> search left
    return best`,
    },
  ],
  'search-in-rotated-sorted-array': [
    {
      title: 'Way 3: Simple Linear Scan (Easiest Baseline)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def search(nums: list[int], target: int) -> int:
    # Check every index from left to right until target is found
    for i, val in enumerate(nums):
        if val == target:
            return i  # return index immediately on match
    return -1         # target does not exist in nums`,
    },
  ],
  'time-based-key-value-store': [
    {
      title: 'Way 3: Reverse Scan From Latest Entry (Easiest)',
      complexity: 'Time O(n) worst-case get · Space O(n)',
      code: `from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.store = defaultdict(list)  # key -> [(timestamp, value)]

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        # Timestamps are inserted in increasing order, so scan from newest back
        for t, val in reversed(self.store.get(key, [])):
            if t <= timestamp:
                return val  # first one <= timestamp is the latest valid value
        return ""`,
    },
  ],
  'median-of-two-sorted-arrays': [
    {
      title: 'Way 3: Two-Pointer Linear Merge up to Middle',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
    total = len(nums1) + len(nums2)
    i = j = 0
    prev = curr = 0  # only track last two merged values up to total // 2
    for _ in range(total // 2 + 1):  # scan through each element one step at a time
        prev = curr
        if i < len(nums1) and (j >= len(nums2) or nums1[i] <= nums2[j]):
            curr = nums1[i]; i += 1
        else:
            curr = nums2[j]; j += 1
    return float(curr) if total % 2 else (prev + curr) / 2  # return final computed answer`,
    },
  ],
  'reverse-linked-list': [
    {
      title: 'Way 3: Stack / List of Values (Easiest Beginner Way)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def reverseList(head):
    stack = []  # collect nodes in forward order
    curr = head
    while curr:
        stack.append(curr)
        curr = curr.next
    dummy = tail = ListNode()
    while stack:  # pop nodes in reverse order to rebuild links
        tail.next = stack.pop()
        tail = tail.next
    tail.next = None  # terminate last node cleanly
    return dummy.next`,
    },
  ],
  'merge-two-sorted-lists': [
    {
      title: 'Way 3: Collect Values, Sort & Build List (Easiest)',
      complexity: 'Time O((m+n) log(m+n)) · Space O(m + n)',
      code: `def mergeTwoLists(list1, list2):
    vals = []  # gather values from both lists
    for node in (list1, list2):
        while node:  # repeat step until stopping condition is met
            vals.append(node.val)
            node = node.next
    dummy = tail = ListNode()
    for v in sorted(vals):  # build clean sorted linked list
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
    },
  ],
  'reorder-list': [
    {
      title: 'Way 3: Deque Pop Left & Right (Super Clean)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import deque

def reorderList(head) -> None:
    dq = deque()
    curr = head.next  # head stays first; queue the remaining nodes
    while curr:
        dq.append(curr)
        curr = curr.next
    tail = head
    while dq:
        tail.next = dq.pop()      # attach rightmost node
        tail = tail.next
        if dq:
            tail.next = dq.popleft()  # attach leftmost node
            tail = tail.next
    tail.next = None              # end list cleanly`,
    },
  ],
  'remove-nth-node-from-end-of-list': [
    {
      title: 'Way 3: Store Nodes in Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def removeNthFromEnd(head, n: int):
    nodes = []  # store pointers to every node in order
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    if n == len(nodes): return head.next  # removing first node
    prev = nodes[len(nodes) - n - 1]     # node directly before target
    prev.next = prev.next.next           # bypass target node
    return head`,
    },
  ],
  'copy-list-with-random-pointer': [
    {
      title: 'Way 3: Interleaved O(1) Extra Space Copy',
      complexity: 'Time O(n) · Space O(1)',
      code: `def copyRandomList(head):
    if not head: return None
    curr = head
    while curr:  # 1. Insert cloned node directly after each original node
        nxt = curr.next
        curr.next = Node(curr.val, nxt)
        curr = nxt
    curr = head
    while curr:  # 2. Wire cloned random pointers
        if curr.random: curr.next.random = curr.random.next
        curr = curr.next.next
    copy_head = head.next
    curr = head
    while curr:  # 3. Unweave original and cloned lists
        clone = curr.next
        curr.next = clone.next
        clone.next = clone.next.next if clone.next else None
        curr = curr.next
    return copy_head  # return final computed answer`,
    },
  ],
  'add-two-numbers': [
    {
      title: 'Way 3: Convert to Python Big Ints & Back (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def addTwoNumbers(l1, l2):
    def to_int(node) -> int:
        num, mult = 0, 1
        while node:  # digits are stored in reverse order (1s, 10s, 100s...)
            num += node.val * mult
            mult *= 10
            node = node.next
        return num  # return final computed answer

    total = to_int(l1) + to_int(l2)
    dummy = tail = ListNode()
    for ch in reversed(str(total)):  # write digits back least-significant first
        tail.next = ListNode(int(ch))
        tail = tail.next
    return dummy.next`,
    },
  ],
  'linked-list-cycle': [
    {
      title: 'Way 3: Node Tagging / Sentinel Next Pointer',
      complexity: 'Time O(n) · Space O(1)',
      code: `def hasCycle(head) -> bool:
    seen_val = object()  # unique marker object not equal to any node val
    curr = head
    while curr:
        if curr.val is seen_val:  # visited this node earlier -> cycle
            return True
        curr.val = seen_val       # mark node as visited in-place
        curr = curr.next
    return False`,
    },
  ],
  'find-the-duplicate-number': [
    {
      title: 'Way 3: Sort & Check Adjacent Numbers (Simple O(1) Space)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def findDuplicate(nums: list[int]) -> int:
    # Sorting places identical values right next to each other
    nums_sorted = sorted(nums)
    for i in range(1, len(nums_sorted)):
        if nums_sorted[i] == nums_sorted[i - 1]:  # found duplicate pair
            return nums_sorted[i]
    return -1`,
    },
  ],
  'lru-cache': [
    {
      title: 'Way 3: Doubly Linked List + Hash Map (Classic Interview)',
      complexity: 'Time O(1) · Space O(capacity)',
      code: `class Node:
    def __init__(self, k=0, v=0):
        self.k, self.v = k, v
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.cap, self.map = capacity, {}
        self.head, self.tail = Node(), Node()  # dummy sentinels: head=LRU, tail=MRU
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_mru(self, node):
        prev = self.tail.prev
        prev.next = self.tail.prev = node
        node.prev, node.next = prev, self.tail

    def get(self, key: int) -> int:
        if key not in self.map: return -1
        node = self.map[key]
        self._remove(node); self._add_mru(node)  # refresh recency
        return node.v  # return final computed answer

    def put(self, key: int, value: int) -> None:
        if key in self.map: self._remove(self.map[key])
        node = self.map[key] = Node(key, value)
        self._add_mru(node)
        if len(self.map) > self.cap:
            lru = self.head.next                 # evict oldest node at head.next
            self._remove(lru); del self.map[lru.k]`,
    },
  ],
  'merge-k-sorted-lists': [
    {
      title: 'Way 3: Divide and Conquer Pairwise Merge',
      complexity: 'Time O(N log k) · Space O(log k)',
      code: `def mergeKLists(lists):
    def merge_two(a, b):
        dummy = tail = ListNode()
        while a and b:  # repeat step until stopping condition is met
            if a.val < b.val: tail.next = a; a = a.next
            else: tail.next = b; b = b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next  # return final computed answer

    if not lists: return None
    while len(lists) > 1:  # halve the number of lists each round
        merged = [merge_two(lists[i], lists[i + 1] if i + 1 < len(lists) else None)
                  for i in range(0, len(lists), 2)]
        lists = merged
    return lists[0]  # return final computed answer`,
    },
  ],
  'reverse-nodes-in-k-group': [
    {
      title: 'Way 3: Collect Values, Reverse Chunks of k (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def reverseKGroup(head, k: int):
    vals = []  # extract all node values into a plain list
    curr = head
    while curr:
        vals.append(curr.val)
        curr = curr.next
    for i in range(0, len(vals) - len(vals) % k, k):  # reverse full k-chunks
        vals[i : i + k] = vals[i : i + k][::-1]
    dummy = tail = ListNode()
    for v in vals:  # build resulting linked list
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
    },
  ],
};
