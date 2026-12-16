import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_1: Record<string, SolutionApproach[]> = {
  // ================= ARRAYS & HASHING (9) =================
  'contains-duplicate': [
    {
      title: 'Way 1: Hash Set (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    seen = set()  # track values seen so far
    for n in nums:
        if n in seen:
            return True  # found a duplicate
        seen.add(n)
    return False`,
    },
    {
      title: 'Way 2: Set Length (Easiest One-Liner)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    # A set drops duplicates, so shorter length means duplicate existed
    return len(set(nums)) < len(nums)`,
    },
    {
      title: 'Way 3: Sort & Check Neighbors',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    nums.sort()  # duplicates become adjacent
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            return True
    return False`,
    },
  ],

  'valid-anagram': [
    {
      title: 'Way 1: Counter Frequency Map (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `from collections import Counter

def isAnagram(s: str, t: str) -> bool:
    # Compare character frequency dictionaries directly
    return Counter(s) == Counter(t)`,
    },
    {
      title: 'Way 2: Sorting (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def isAnagram(s: str, t: str) -> bool:
    # Anagrams produce identical character lists when sorted
    return sorted(s) == sorted(t)`,
    },
  ],

  'two-sum': [
    {
      title: 'Way 1: Hash Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}  # value -> index
    for i, n in enumerate(nums):
        diff = target - n  # partner needed to reach target
        if diff in seen:
            return [seen[diff], i]
        seen[n] = i  # store after checking so we never reuse index i`,
    },
    {
      title: 'Way 2: Brute Force Loops (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Try every pair (i, j) with i < j
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]`,
    },
    {
      title: 'Way 3: Sort Pairs + Two Pointers',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Keep original indices alongside values before sorting
    pairs = sorted((n, i) for i, n in enumerate(nums))
    l, r = 0, len(pairs) - 1
    while l < r:
        total = pairs[l][0] + pairs[r][0]
        if total < target:
            l += 1
        elif total > target:
            r -= 1
        else:
            return [pairs[l][1], pairs[r][1]]`,
    },
  ],

  'group-anagrams': [
    {
      title: 'Way 1: Sorted Word Key (Easiest & Clean)',
      complexity: 'Time O(m · n log n) · Space O(m · n)',
      code: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)  # sorted tuple -> matching words
    for word in strs:
        key = tuple(sorted(word))  # anagrams sort to the same tuple
        groups[key].append(word)
    return list(groups.values())`,
    },
    {
      title: 'Way 2: 26-Letter Count Tuple (Optimal)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        counts = [0] * 26  # frequency of 'a'..'z'
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        groups[tuple(counts)].append(word)
    return list(groups.values())`,
    },
  ],

  'top-k-frequent-elements': [
    {
      title: 'Way 1: Counter.most_common (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)  # frequency of every number
    return [num for num, _ in counts.most_common(k)]`,
    },
    {
      title: 'Way 2: Bucket Sort by Frequency (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]  # freq -> numbers
    for num, freq in counts.items():
        buckets[freq].append(num)

    res = []
    for freq in range(len(buckets) - 1, 0, -1):  # walk highest freq down
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res
    return res`,
    },
  ],

  'product-of-array-except-self': [
    {
      title: 'Way 1: O(1) Extra Space Prefix/Suffix (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def productExceptSelf(nums: list[int]) -> list[int]:
    res = [1] * len(nums)
    prefix = 1  # product of elements strictly to the left
    for i in range(len(nums)):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1  # multiply by product strictly to the right
    for i in range(len(nums) - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res`,
    },
    {
      title: 'Way 2: Separate Left & Right Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    left = [1] * n
    right = [1] * n
    for i in range(1, n):
        left[i] = left[i - 1] * nums[i - 1]    # product before i
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] * nums[i + 1]  # product after i
    return [left[i] * right[i] for i in range(n)]`,
    },
  ],

  'valid-sudoku': [
    {
      title: 'Way 1: Row/Col/Box Sets (Simplest & Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `from collections import defaultdict

def isValidSudoku(board: list[list[str]]) -> bool:
    rows = defaultdict(set)
    cols = defaultdict(set)
    boxes = defaultdict(set)  # key = (r // 3, c // 3)

    for r in range(9):
        for c in range(9):
            val = board[r][c]
            if val == ".":
                continue
            box = (r // 3, c // 3)
            if val in rows[r] or val in cols[c] or val in boxes[box]:
                return False
            rows[r].add(val)
            cols[c].add(val)
            boxes[box].add(val)
    return True`,
    },
    {
      title: 'Way 2: Single Seen Set of Tuples',
      complexity: 'Time O(1) · Space O(1)',
      code: `def isValidSudoku(board: list[list[str]]) -> bool:
    seen = set()  # encode row, col, and 3x3 box checks as tuples
    for r in range(9):
        for c in range(9):
            val = board[r][c]
            if val == ".":
                continue
            tags = [("r", r, val), ("c", c, val), ("b", r // 3, c // 3, val)]
            if any(t in seen for t in tags):
                return False
            seen.update(tags)
    return True`,
    },
  ],

  'encode-and-decode-strings': [
    {
      title: 'Way 1: Length Prefix (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def encode(strs: list[str]) -> str:
    # Prefix every string with "<len>#" so "#" inside text never breaks decode
    return "".join(f"{len(s)}#{s}" for s in strs)

def decode(s: str) -> list[str]:
    res, i = [], 0
    while i < len(s):
        j = s.find("#", i)  # end of length digits
        length = int(s[i:j])
        res.append(s[j + 1 : j + 1 + length])
        i = j + 1 + length
    return res`,
    },
    {
      title: 'Way 2: Escaped Separator (Simple Alternative)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def encode(strs: list[str]) -> str:
    # Escape "/" as "//" and join strings with "/;"
    return "".join(s.replace("/", "//") + "/;" for s in strs)

def decode(s: str) -> list[str]:
    res, cur, i = [], [], 0
    while i < len(s):
        if s[i] == "/" and s[i + 1] == ";":
            res.append("".join(cur))
            cur = []
            i += 2
        elif s[i] == "/" and s[i + 1] == "/":
            cur.append("/")
            i += 2
        else:
            cur.append(s[i])
            i += 1
    return res`,
    },
  ],

  'longest-consecutive-sequence': [
    {
      title: 'Way 1: Hash Set Streak Starts (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def longestConsecutive(nums: list[int]) -> int:
    num_set = set(nums)
    best = 0
    for n in num_set:
        if n - 1 not in num_set:  # only start at the beginning of a streak
            length = 1
            while n + length in num_set:
                length += 1
            best = max(best, length)
    return best`,
    },
    {
      title: 'Way 2: Sort & Count Streaks (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def longestConsecutive(nums: list[int]) -> int:
    if not nums:
        return 0
    nums.sort()
    best = cur = 1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            continue  # skip duplicates
        if nums[i] == nums[i - 1] + 1:
            cur += 1
            best = max(best, cur)
        else:
            cur = 1  # reset streak
    return best`,
    },
  ],

  // ================= TWO POINTERS (5) =================
  'valid-palindrome': [
    {
      title: 'Way 1: Clean List & Reverse (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isPalindrome(s: str) -> bool:
    # Filter alphanumeric chars, lowercase, and compare with reverse
    clean = [ch.lower() for ch in s if ch.isalnum()]
    return clean == clean[::-1]`,
    },
    {
      title: 'Way 2: In-Place Two Pointers (Optimal Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def isPalindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1  # skip punctuation on left
        while l < r and not s[r].isalnum():
            r -= 1  # skip punctuation on right
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True`,
    },
  ],

  'two-sum-ii': [
    {
      title: 'Way 1: Converging Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def twoSum(numbers: list[int], target: int) -> list[int]:
    l, r = 0, len(numbers) - 1
    while l < r:
        total = numbers[l] + numbers[r]
        if total < target:
            l += 1  # need a larger sum
        elif total > target:
            r -= 1  # need a smaller sum
        else:
            return [l + 1, r + 1]  # 1-indexed result`,
    },
    {
      title: 'Way 2: Binary Search for Complement',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `import bisect

def twoSum(numbers: list[int], target: int) -> list[int]:
    for i, a in enumerate(numbers):
        need = target - a
        j = bisect.bisect_left(numbers, need, i + 1)  # binary search after i
        if j < len(numbers) and numbers[j] == need:
            return [i + 1, j + 1]`,
    },
  ],

  '3sum': [
    {
      title: 'Way 1: Sort + Two Pointers (Optimal)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = []
    for i, a in enumerate(nums):
        if a > 0:
            break  # sorted: no remaining sum can be 0
        if i > 0 and a == nums[i - 1]:
            continue  # skip duplicate first element
        l, r = i + 1, len(nums) - 1
        while l < r:
            total = a + nums[l] + nums[r]
            if total < 0:
                l += 1
            elif total > 0:
                r -= 1
            else:
                res.append([a, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1  # skip duplicate second element
    return res`,
    },
    {
      title: 'Way 2: Sort + Hash Set Pair Lookup',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = set()
    for i, a in enumerate(nums):
        if a > 0:
            break
        seen = set()
        for b in nums[i + 1 :]:
            c = -(a + b)
            if c in seen:  # found pair (c, b) summing to -a
                res.add((a, c, b))
            seen.add(b)
    return [list(triplet) for triplet in res]`,
    },
  ],

  'container-with-most-water': [
    {
      title: 'Way 1: Greedy Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxArea(height: list[int]) -> int:
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        area = (r - l) * min(height[l], height[r])
        best = max(best, area)
        # Only moving the shorter wall can increase water height
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    },
    {
      title: 'Way 2: Brute Force All Pairs (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def maxArea(height: list[int]) -> int:
    best = 0
    for l in range(len(height)):
        for r in range(l + 1, len(height)):
            best = max(best, (r - l) * min(height[l], height[r]))  # test every pair
    return best`,
    },
  ],

  'trapping-rain-water': [
    {
      title: 'Way 1: Prefix & Suffix Max Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def trap(height: list[int]) -> int:
    n = len(height)
    if n == 0:
        return 0
    left_max = [0] * n
    right_max = [0] * n
    left_max[0] = height[0]
    for i in range(1, n):
        left_max[i] = max(left_max[i - 1], height[i])
    right_max[-1] = height[-1]
    for i in range(n - 2, -1, -1):
        right_max[i] = max(right_max[i + 1], height[i])
    # Water above index i = min(left wall, right wall) - height[i]
    return sum(min(left_max[i], right_max[i]) - height[i] for i in range(n))`,
    },
    {
      title: 'Way 2: Two Pointers (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def trap(height: list[int]) -> int:
    if not height:
        return 0
    l, r = 0, len(height) - 1
    left_max, right_max = height[l], height[r]
    water = 0
    while l < r:
        if left_max < right_max:  # left wall is the bottleneck
            l += 1
            left_max = max(left_max, height[l])
            water += left_max - height[l]
        else:
            r -= 1
            right_max = max(right_max, height[r])
            water += right_max - height[r]
    return water`,
    },
  ],

  // ================= SLIDING WINDOW (6) =================
  'best-time-to-buy-and-sell-stock': [
    {
      title: 'Way 1: Track Min Price So Far (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProfit(prices: list[int]) -> int:
    min_buy = prices[0]  # cheapest price seen before today
    best = 0
    for price in prices:
        min_buy = min(min_buy, price)
        best = max(best, price - min_buy)
    return best`,
    },
    {
      title: 'Way 2: Two Pointers Buy/Sell',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProfit(prices: list[int]) -> int:
    buy = 0
    best = 0
    for sell in range(1, len(prices)):
        if prices[sell] < prices[buy]:
            buy = sell  # found a cheaper buying day
        else:
            best = max(best, prices[sell] - prices[buy])
    return best`,
    },
  ],

  'longest-substring-without-repeating-characters': [
    {
      title: 'Way 1: Sliding Window + Set (Easiest & Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    seen = set()  # characters inside current window [l..r]
    l = 0
    best = 0
    for r, ch in enumerate(s):
        while ch in seen:  # shrink from left until ch is unique
            seen.remove(s[l])
            l += 1
        seen.add(ch)
        best = max(best, r - l + 1)
    return best`,
    },
    {
      title: 'Way 2: Last-Seen Index Jump',
      complexity: 'Time O(n) · Space O(n)',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    last_pos = {}  # char -> most recent index
    l = 0
    best = 0
    for r, ch in enumerate(s):
        if ch in last_pos and last_pos[ch] >= l:
            l = last_pos[ch] + 1  # jump left directly past duplicate
        last_pos[ch] = r
        best = max(best, r - l + 1)
    return best`,
    },
  ],

  'longest-repeating-character-replacement': [
    {
      title: 'Way 1: Window + Max Char Frequency (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `from collections import defaultdict

def characterReplacement(s: str, k: int) -> int:
    count = defaultdict(int)
    l = 0
    max_freq = 0
    best = 0
    for r, ch in enumerate(s):
        count[ch] += 1
        max_freq = max(max_freq, count[ch])
        # Replacements needed = window length - most frequent char count
        while (r - l + 1) - max_freq > k:
            count[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    {
      title: 'Way 2: Recompute max(count.values()) (Simplest Logic)',
      complexity: 'Time O(26n) · Space O(1)',
      code: `from collections import Counter

def characterReplacement(s: str, k: int) -> int:
    count = Counter()
    l = 0
    best = 0
    for r, ch in enumerate(s):
        count[ch] += 1
        while (r - l + 1) - max(count.values()) > k:  # shrink if > k edits needed
            count[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
  ],

  'permutation-in-string': [
    {
      title: 'Way 1: Fixed-Size Counter Window (Simplest & Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `from collections import Counter

def checkInclusion(s1: str, s2: str) -> bool:
    k = len(s1)
    need = Counter(s1)
    window = Counter(s2[:k])
    if window == need:
        return True
    for i in range(k, len(s2)):
        window[s2[i]] += 1
        left_ch = s2[i - k]
        window[left_ch] -= 1
        if window[left_ch] == 0:
            del window[left_ch]  # clean zero counts before comparing
        if window == need:
            return True
    return False`,
    },
    {
      title: 'Way 2: Slice & Compare Counter (Easiest to Read)',
      complexity: 'Time O(n · k) · Space O(k)',
      code: `from collections import Counter

def checkInclusion(s1: str, s2: str) -> bool:
    need = Counter(s1)
    k = len(s1)
    for i in range(len(s2) - k + 1):
        if Counter(s2[i : i + k]) == need:  # compare k-length slice frequency
            return True
    return False`,
    },
  ],

  'minimum-window-substring': [
    {
      title: 'Way 1: Sliding Window with Match Counter (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import Counter, defaultdict

def minWindow(s: str, t: str) -> str:
    need = Counter(t)
    window = defaultdict(int)
    have, required = 0, len(need)
    best = (float("inf"), 0, 0)
    l = 0

    for r, ch in enumerate(s):
        window[ch] += 1
        if ch in need and window[ch] == need[ch]:
            have += 1
        while have == required:  # valid window -> shrink from left
            if r - l + 1 < best[0]:
                best = (r - l + 1, l, r)
            left_ch = s[l]
            window[left_ch] -= 1
            if left_ch in need and window[left_ch] < need[left_ch]:
                have -= 1
            l += 1

    return "" if best[0] == float("inf") else s[best[1] : best[2] + 1]`,
    },
    {
      title: 'Way 2: Direct Counter Inclusion Check (Easiest)',
      complexity: 'Time O(n · |t|) · Space O(|t|)',
      code: `from collections import Counter

def minWindow(s: str, t: str) -> str:
    need = Counter(t)
    window = Counter()
    best = ""
    l = 0
    for r, ch in enumerate(s):
        window[ch] += 1
        # window >= need checks all counts in Python 3.10+
        while all(window[c] >= need[c] for c in need):
            if not best or r - l + 1 < len(best):
                best = s[l : r + 1]
            window[s[l]] -= 1
            l += 1
    return best`,
    },
  ],

  'sliding-window-maximum': [
    {
      title: 'Way 1: Monotonic Decreasing Deque (Optimal)',
      complexity: 'Time O(n) · Space O(k)',
      code: `from collections import deque

def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    dq = deque()  # indices in decreasing value order; dq[0] is max
    res = []
    for r, n in enumerate(nums):
        while dq and nums[dq[-1]] <= n:
            dq.pop()  # smaller elements can never win
        dq.append(r)
        if dq[0] < r - k + 1:
            dq.popleft()  # drop index outside left edge
        if r >= k - 1:
            res.append(nums[dq[0]])
    return res`,
    },
    {
      title: 'Way 2: Max-Heap Lazy Deletion (Easy Alternative)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    heap = []  # (-value, index)
    res = []
    for r, n in enumerate(nums):
        heapq.heappush(heap, (-n, r))
        if r >= k - 1:
            while heap[0][1] < r - k + 1:
                heapq.heappop(heap)  # discard expired max
            res.append(-heap[0][0])
    return res`,
    },
  ],

  // ================= STACK (7) =================
  'valid-parentheses': [
    {
      title: 'Way 1: Stack + Closing Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isValid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False  # mismatch or empty stack
        else:
            stack.append(ch)
    return not stack`,
    },
    {
      title: 'Way 2: Repeated Pair Removal (Easiest to Picture)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def isValid(s: str) -> bool:
    # Remove matched innermost pairs until none remain
    while "()" in s or "[]" in s or "{}" in s:
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""`,
    },
  ],

  'min-stack': [
    {
      title: 'Way 1: Two Parallel Stacks (Simplest & Optimal)',
      complexity: 'Time O(1) · Space O(n)',
      code: `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []  # min value at each stack depth

    def push(self, val: int) -> None:
        self.stack.append(val)
        cur_min = min(val, self.min_stack[-1]) if self.min_stack else val
        self.min_stack.append(cur_min)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]`,
    },
    {
      title: 'Way 2: Single Stack of (val, min) Tuples',
      complexity: 'Time O(1) · Space O(n)',
      code: `class MinStack:
    def __init__(self):
        self.stack = []  # stores (value, min_so_far)

    def push(self, val: int) -> None:
        cur_min = min(val, self.stack[-1][1]) if self.stack else val
        self.stack.append((val, cur_min))

    def pop(self) -> None:
        self.stack.pop()

    def top(self) -> int:
        return self.stack[-1][0]

    def getMin(self) -> int:
        return self.stack[-1][1]`,
    },
  ],

  'evaluate-reverse-polish-notation': [
    {
      title: 'Way 1: Operand Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def evalRPN(tokens: list[str]) -> int:
    stack = []
    for tok in tokens:
        if tok in {"+", "-", "*", "/"}:
            b, a = stack.pop(), stack.pop()  # second popped is left operand
            if tok == "+": stack.append(a + b)
            elif tok == "-": stack.append(a - b)
            elif tok == "*": stack.append(a * b)
            else: stack.append(int(a / b))  # int() truncates toward zero
        else:
            stack.append(int(tok))
    return stack[0]`,
    },
    {
      title: 'Way 2: Operator Lambda Dictionary',
      complexity: 'Time O(n) · Space O(n)',
      code: `def evalRPN(tokens: list[str]) -> int:
    ops = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: int(a / b),  # truncate toward zero
    }
    stack = []
    for tok in tokens:
        if tok in ops:
            b, a = stack.pop(), stack.pop()
            stack.append(ops[tok](a, b))
        else:
            stack.append(int(tok))
    return stack[0]`,
    },
  ],

  'generate-parentheses': [
    {
      title: 'Way 1: Backtracking with Open/Close Counts (Optimal)',
      complexity: 'Time O(4ⁿ / √n) · Space O(n)',
      code: `def generateParenthesis(n: int) -> list[str]:
    res = []

    def dfs(open_cnt: int, close_cnt: int, path: list[str]) -> None:
        if len(path) == 2 * n:
            res.append("".join(path))
            return
        if open_cnt < n:  # can still add "("
            path.append("(")
            dfs(open_cnt + 1, close_cnt, path)
            path.pop()
        if close_cnt < open_cnt:  # only add ")" if unclosed "(" exists
            path.append(")")
            dfs(open_cnt, close_cnt + 1, path)
            path.pop()

    dfs(0, 0, [])
    return res`,
    },
    {
      title: 'Way 2: String-Passing Recursion (Easiest)',
      complexity: 'Time O(4ⁿ / √n) · Space O(n)',
      code: `def generateParenthesis(n: int) -> list[str]:
    res = []

    def dfs(s: str, open_cnt: int, close_cnt: int) -> None:
        if len(s) == 2 * n:
            res.append(s)
            return
        if open_cnt < n:
            dfs(s + "(", open_cnt + 1, close_cnt)
        if close_cnt < open_cnt:  # keep prefix valid
            dfs(s + ")", open_cnt, close_cnt + 1)

    dfs("", 0, 0)
    return res`,
    },
  ],

  'daily-temperatures': [
    {
      title: 'Way 1: Monotonic Decreasing Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    res = [0] * len(temperatures)
    stack = []  # indices waiting for a warmer day
    for i, t in enumerate(temperatures):
        while stack and t > temperatures[stack[-1]]:
            prev = stack.pop()
            res[prev] = i - prev
        stack.append(i)
    return res`,
    },
    {
      title: 'Way 2: Brute Force Scan (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    res = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if temperatures[j] > temperatures[i]:
                res[i] = j - i
                break  # stop at the first warmer day
    return res`,
    },
  ],

  'car-fleet': [
    {
      title: 'Way 1: Sort From Front + Arrival Time Stack (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def carFleet(target: int, position: list[int], speed: list[int]) -> int:
    # Process closest-to-target cars first
    cars = sorted(zip(position, speed), reverse=True)
    fleets = []  # arrival times of each fleet leader
    for pos, spd in cars:
        time = (target - pos) / spd
        if not fleets or time > fleets[-1]:
            fleets.append(time)  # slower car cannot catch leader ahead
    return len(fleets)`,
    },
    {
      title: 'Way 2: O(1) Variable Tracking (No Stack)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def carFleet(target: int, position: list[int], speed: list[int]) -> int:
    cars = sorted(zip(position, speed), reverse=True)
    fleets = 0
    slowest_time = 0.0
    for pos, spd in cars:
        time = (target - pos) / spd
        if time > slowest_time:  # new fleet forms behind earlier ones
            fleets += 1
            slowest_time = time
    return fleets`,
    },
  ],

  'largest-rectangle-in-histogram': [
    {
      title: 'Way 1: Monotonic Increasing Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def largestRectangleArea(heights: list[int]) -> int:
    best = 0
    stack = []  # (start_index, height)
    for i, h in enumerate(heights + [0]):  # trailing 0 flushes all bars
        start = i
        while stack and stack[-1][1] > h:
            idx, height = stack.pop()
            best = max(best, height * (i - idx))
            start = idx  # current bar extends left to popped start
        stack.append((start, h))
    return best`,
    },
    {
      title: 'Way 2: Expand Left & Right From Each Bar (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def largestRectangleArea(heights: list[int]) -> int:
    best = 0
    n = len(heights)
    for i, h in enumerate(heights):
        l = r = i
        while l > 0 and heights[l - 1] >= h:
            l -= 1  # expand left while bars are >= h
        while r < n - 1 and heights[r + 1] >= h:
            r += 1  # expand right while bars are >= h
        best = max(best, h * (r - l + 1))
    return best`,
    },
  ],

  // ================= BINARY SEARCH (7) =================
  'binary-search': [
    {
      title: 'Way 1: Standard Iterative Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2  # middle index
        if nums[mid] < target:
            l = mid + 1
        elif nums[mid] > target:
            r = mid - 1
        else:
            return mid
    return -1`,
    },
    {
      title: 'Way 2: Python bisect_left (Shortest)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `import bisect

def search(nums: list[int], target: int) -> int:
    idx = bisect.bisect_left(nums, target)
    # Verify idx is in bounds and actually equals target
    return idx if idx < len(nums) and nums[idx] == target else -1`,
    },
  ],

  'search-a-2d-matrix': [
    {
      title: 'Way 1: Flattened 1D Binary Search (Optimal)',
      complexity: 'Time O(log(m · n)) · Space O(1)',
      code: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    l, r = 0, rows * cols - 1
    while l <= r:
        mid = (l + r) // 2
        row, col = divmod(mid, cols)  # map 1D mid to 2D coordinates
        val = matrix[row][col]
        if val < target:
            l = mid + 1
        elif val > target:
            r = mid - 1
        else:
            return True
    return False`,
    },
    {
      title: 'Way 2: Staircase From Top-Right (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    r, c = 0, len(matrix[0]) - 1
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target:
            return True
        if matrix[r][c] > target:
            c -= 1  # eliminate this column
        else:
            r += 1  # eliminate this row
    return False`,
    },
  ],

  'koko-eating-bananas': [
    {
      title: 'Way 1: Binary Search on Speed k (Optimal)',
      complexity: 'Time O(n log max(piles)) · Space O(1)',
      code: `import math

def minEatingSpeed(piles: list[int], h: int) -> int:
    l, r = 1, max(piles)
    ans = r
    while l <= r:
        k = (l + r) // 2
        hours = sum(math.ceil(p / k) for p in piles)
        if hours <= h:  # fast enough -> try smaller speed
            ans = k
            r = k - 1
        else:
            l = k + 1
    return ans`,
    },
    {
      title: 'Way 2: Integer Ceiling Without math.ceil',
      complexity: 'Time O(n log max(piles)) · Space O(1)',
      code: `def minEatingSpeed(piles: list[int], h: int) -> int:
    l, r = 1, max(piles)
    while l < r:
        k = (l + r) // 2
        # (p + k - 1) // k computes ceil(p / k) with integer math
        hours = sum((p + k - 1) // k for p in piles)
        if hours <= h:
            r = k
        else:
            l = k + 1
    return l`,
    },
  ],

  'find-minimum-in-rotated-sorted-array': [
    {
      title: 'Way 1: Binary Search Comparing mid to right (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def findMin(nums: list[int]) -> int:
    l, r = 0, len(nums) - 1
    while l < r:
        mid = (l + r) // 2
        if nums[mid] > nums[r]:
            l = mid + 1  # drop happened in right half
        else:
            r = mid      # mid itself might be the minimum
    return nums[l]`,
    },
    {
      title: 'Way 2: Linear Scan for Drop (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def findMin(nums: list[int]) -> int:
    # Simply return the first element smaller than the one before it
    for i in range(1, len(nums)):
        if nums[i] < nums[i - 1]:
            return nums[i]
    return nums[0]`,
    },
  ],

  'search-in-rotated-sorted-array': [
    {
      title: 'Way 1: Sorted-Half Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        if nums[l] <= nums[mid]:  # left half is sorted
            if nums[l] <= target < nums[mid]:
                r = mid - 1
            else:
                l = mid + 1
        else:  # right half is sorted
            if nums[mid] < target <= nums[r]:
                l = mid + 1
            else:
                r = mid - 1
    return -1`,
    },
    {
      title: 'Way 2: Find Pivot + Binary Search (Easy Two-Step)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `import bisect

def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l < r:
        mid = (l + r) // 2
        if nums[mid] > nums[r]: l = mid + 1
        else: r = mid
    pivot = l
    # Pick whichever sorted segment can hold target
    lo, hi = (pivot, len(nums)) if nums[pivot] <= target <= nums[-1] else (0, pivot)
    idx = bisect.bisect_left(nums, target, lo, hi)
    return idx if idx < hi and nums[idx] == target else -1`,
    },
  ],

  'time-based-key-value-store': [
    {
      title: 'Way 1: Manual Upper-Bound Binary Search (Optimal)',
      complexity: 'Time O(log n) get · Space O(n)',
      code: `from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.store = defaultdict(list)  # key -> [(timestamp, value)]

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        items = self.store.get(key, [])
        l, r = 0, len(items) - 1
        res = ""
        while l <= r:
            mid = (l + r) // 2
            if items[mid][0] <= timestamp:
                res = items[mid][1]  # valid; try finding a later one
                l = mid + 1
            else:
                r = mid - 1
        return res`,
    },
    {
      title: 'Way 2: bisect_right with Parallel Lists (Simplest)',
      complexity: 'Time O(log n) get · Space O(n)',
      code: `from collections import defaultdict
import bisect

class TimeMap:
    def __init__(self):
        self.times = defaultdict(list)
        self.vals = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.times[key].append(timestamp)
        self.vals[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        idx = bisect.bisect_right(self.times[key], timestamp) - 1  # largest <= timestamp
        return self.vals[key][idx] if idx >= 0 else ""`,
    },
  ],

  'median-of-two-sorted-arrays': [
    {
      title: 'Way 1: Partition Binary Search (Optimal)',
      complexity: 'Time O(log min(m, n)) · Space O(1)',
      code: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
    A, B = nums1, nums2
    if len(A) > len(B):
        A, B = B, A  # always binary search the shorter array
    total = len(A) + len(B)
    half = total // 2

    l, r = 0, len(A) - 1
    while True:
        i = (l + r) // 2
        j = half - i - 2
        A_left = A[i] if i >= 0 else float("-inf")
        A_right = A[i + 1] if i + 1 < len(A) else float("inf")
        B_left = B[j] if j >= 0 else float("-inf")
        B_right = B[j + 1] if j + 1 < len(B) else float("inf")

        if A_left <= B_right and B_left <= A_right:
            if total % 2:
                return min(A_right, B_right)
            return (max(A_left, B_left) + min(A_right, B_right)) / 2
        if A_left > B_right: r = i - 1
        else: l = i + 1`,
    },
    {
      title: 'Way 2: Merge Two Sorted Lists (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
    merged = sorted(nums1 + nums2)  # simplest way to combine & sort
    n = len(merged)
    mid = n // 2
    if n % 2 == 1:
        return float(merged[mid])
    return (merged[mid - 1] + merged[mid]) / 2`,
    },
  ],

  // ================= LINKED LIST (11) =================
  'reverse-linked-list': [
    {
      title: 'Way 1: Iterative Three Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next   # save next node
        curr.next = prev  # reverse pointer
        prev = curr
        curr = nxt
    return prev`,
    },
    {
      title: 'Way 2: Recursive Flip',
      complexity: 'Time O(n) · Space O(n)',
      code: `def reverseList(head):
    if not head or not head.next:
        return head
    new_head = reverseList(head.next)
    head.next.next = head  # point next node back to current
    head.next = None
    return new_head`,
    },
  ],

  'merge-two-sorted-lists': [
    {
      title: 'Way 1: Iterative Dummy Tail (Optimal)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def mergeTwoLists(list1, list2):
    dummy = tail = ListNode()
    while list1 and list2:
        if list1.val < list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 or list2  # attach remaining nodes
    return dummy.next`,
    },
    {
      title: 'Way 2: Recursive Merge (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def mergeTwoLists(list1, list2):
    if not list1 or not list2:
        return list1 or list2
    if list1.val < list2.val:  # smaller head goes first
        list1.next = mergeTwoLists(list1.next, list2)
        return list1
    list2.next = mergeTwoLists(list1, list2.next)
    return list2`,
    },
  ],

  'reorder-list': [
    {
      title: 'Way 1: Middle + Reverse + Interleave (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def reorderList(head) -> None:
    slow, fast = head, head.next
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next

    # Reverse second half
    prev, curr = None, slow.next
    slow.next = None
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt

    # Interleave first and reversed second halves
    first, second = head, prev
    while second:
        tmp1, tmp2 = first.next, second.next
        first.next, second.next = second, tmp1
        first, second = tmp1, tmp2`,
    },
    {
      title: 'Way 2: Store Nodes in List + Two Pointers (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def reorderList(head) -> None:
    nodes = []
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    l, r = 0, len(nodes) - 1
    while l < r:
        nodes[l].next = nodes[r]
        l += 1
        if l == r: break
        nodes[r].next = nodes[l]
        r -= 1
    nodes[l].next = None  # terminate tail cleanly`,
    },
  ],

  'remove-nth-node-from-end-of-list': [
    {
      title: 'Way 1: Fast/Slow Gap of n (Optimal One Pass)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def removeNthFromEnd(head, n: int):
    dummy = ListNode(0, head)
    left = right = dummy
    for _ in range(n):  # advance right n steps ahead
        right = right.next
    while right.next:
        left, right = left.next, right.next
    left.next = left.next.next  # unlink nth node from end
    return dummy.next`,
    },
    {
      title: 'Way 2: Two-Pass Count Length (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def removeNthFromEnd(head, n: int):
    length = 0
    curr = head
    while curr:
        length += 1
        curr = curr.next
    dummy = prev = ListNode(0, head)
    for _ in range(length - n):  # stop just before target node
        prev = prev.next
    prev.next = prev.next.next
    return dummy.next`,
    },
  ],

  'copy-list-with-random-pointer': [
    {
      title: 'Way 1: Two-Pass Hash Map (Simplest & Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def copyRandomList(head):
    clones = {None: None}  # old node -> cloned node
    curr = head
    while curr:  # Pass 1: clone nodes
        clones[curr] = Node(curr.val)
        curr = curr.next

    curr = head
    while curr:  # Pass 2: connect next & random pointers
        clones[curr].next = clones[curr.next]
        clones[curr].random = clones[curr.random]
        curr = curr.next
    return clones[head]`,
    },
    {
      title: 'Way 2: Recursive Memoized Clone',
      complexity: 'Time O(n) · Space O(n)',
      code: `def copyRandomList(head):
    clones = {}

    def clone(node):
        if not node:
            return None
        if node in clones:
            return clones[node]
        copy = clones[node] = Node(node.val)  # register before recursing
        copy.next = clone(node.next)
        copy.random = clone(node.random)
        return copy

    return clone(head)`,
    },
  ],

  'add-two-numbers': [
    {
      title: 'Way 1: Elementary Carry Loop (Optimal)',
      complexity: 'Time O(max(m, n)) · Space O(max(m, n))',
      code: `def addTwoNumbers(l1, l2):
    dummy = tail = ListNode()
    carry = 0
    while l1 or l2 or carry:
        v1 = l1.val if l1 else 0
        v2 = l2.val if l2 else 0
        carry, digit = divmod(v1 + v2 + carry, 10)  # compute carry & digit
        tail.next = ListNode(digit)
        tail = tail.next
        l1 = l1.next if l1 else None
        l2 = l2.next if l2 else None
    return dummy.next`,
    },
    {
      title: 'Way 2: Recursive Digit Addition',
      complexity: 'Time O(max(m, n)) · Space O(max(m, n))',
      code: `def addTwoNumbers(l1, l2, carry=0):
    if not l1 and not l2 and not carry:
        return None
    total = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry  # digit sum
    node = ListNode(total % 10)
    node.next = addTwoNumbers(
        l1.next if l1 else None,
        l2.next if l2 else None,
        total // 10,
    )
    return node`,
    },
  ],

  'linked-list-cycle': [
    {
      title: 'Way 1: Fast & Slow Pointers (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def hasCycle(head) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:  # fast caught slow inside a cycle
            return True
    return False`,
    },
    {
      title: 'Way 2: Visited Set (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def hasCycle(head) -> bool:
    seen = set()
    curr = head
    while curr:
        if curr in seen:
            return True  # revisited node -> cycle
        seen.add(curr)
        curr = curr.next
    return False`,
    },
  ],

  'find-the-duplicate-number': [
    {
      title: 'Way 1: Floyd Cycle Detection (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def findDuplicate(nums: list[int]) -> int:
    # Phase 1: find meeting point inside cycle
    slow = fast = 0
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    # Phase 2: find cycle entrance = duplicate value
    slow2 = 0
    while slow != slow2:
        slow = nums[slow]
        slow2 = nums[slow2]
    return slow`,
    },
    {
      title: 'Way 2: Visited Set (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def findDuplicate(nums: list[int]) -> int:
    seen = set()
    for n in nums:
        if n in seen:
            return n  # duplicate found
        seen.add(n)`,
    },
  ],

  'lru-cache': [
    {
      title: 'Way 1: Python OrderedDict (Simplest & Optimal)',
      complexity: 'Time O(1) · Space O(capacity)',
      code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)  # mark most recently used
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)  # evict oldest`,
    },
    {
      title: 'Way 2: Dict Insertion-Order Trick (No Imports)',
      complexity: 'Time O(1) · Space O(capacity)',
      code: `class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = {}  # Python 3.7+ dicts preserve insertion order

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        val = self.cache.pop(key)  # delete & re-insert to move to end
        self.cache[key] = val
        return val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.pop(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            oldest = next(iter(self.cache))
            del self.cache[oldest]`,
    },
  ],

  'merge-k-sorted-lists': [
    {
      title: 'Way 1: Min-Heap K-Way Merge (Optimal)',
      complexity: 'Time O(N log k) · Space O(k)',
      code: `import heapq

def mergeKLists(lists):
    heap = []  # (node.val, list_idx, node)
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))

    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
    },
    {
      title: 'Way 2: Collect Values, Sort & Rebuild (Easiest)',
      complexity: 'Time O(N log N) · Space O(N)',
      code: `def mergeKLists(lists):
    vals = []
    for node in lists:
        while node:
            vals.append(node.val)
            node = node.next
    dummy = tail = ListNode()
    for v in sorted(vals):  # sort all values and link new nodes
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next`,
    },
  ],

  'reverse-nodes-in-k-group': [
    {
      title: 'Way 1: Iterative Group Reversal (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def reverseKGroup(head, k: int):
    dummy = group_prev = ListNode(0, head)
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if not kth:  # fewer than k nodes left -> keep order
                return dummy.next

        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr != group_next:
            nxt = curr.next
            curr.next = prev
            prev, curr = curr, nxt

        new_tail = group_prev.next
        group_prev.next = kth
        group_prev = new_tail`,
    },
    {
      title: 'Way 2: Recursive Group Flip (Cleanest to Read)',
      complexity: 'Time O(n) · Space O(n / k)',
      code: `def reverseKGroup(head, k: int):
    curr = head
    for _ in range(k):
        if not curr:
            return head  # fewer than k nodes remaining
        curr = curr.next

    prev, node = None, head
    for _ in range(k):
        nxt = node.next
        node.next = prev
        prev, node = node, nxt
    head.next = reverseKGroup(node, k)  # recurse on remainder
    return prev`,
    },
  ],
};
