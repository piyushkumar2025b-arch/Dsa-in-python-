import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_1: Record<string, SolutionApproach[]> = {
  // ================= ARRAYS & HASHING (9) =================
  'contains-duplicate': [
    {
      title: 'Way 1: Hash Set (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    seen = set()  # store values already visited in O(1) lookup set
    for n in nums:
        if n in seen:  # duplicate found immediately
            return True
        seen.add(n)    # record n for future checks
    return False       # all elements were distinct`,
    },
    {
      title: 'Way 2: Set Length (Easiest One-Liner)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    # Converting to a set removes all duplicate values
    # Shorter set length proves at least one value repeated
    return len(set(nums)) < len(nums)`,
    },
    {
      title: 'Way 3: Sort & Check Neighbors',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def containsDuplicate(nums: list[int]) -> bool:
    nums.sort()  # sorting places equal numbers side-by-side
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:  # adjacent match means duplicate
            return True
    return False  # no adjacent duplicates found`,
    },
  ],

  'valid-anagram': [
    {
      title: 'Way 1: Counter Frequency Map (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `from collections import Counter

def isAnagram(s: str, t: str) -> bool:
    # Count frequency of every letter in both strings
    # Two dicts are equal iff all keys and counts match
    return Counter(s) == Counter(t)`,
    },
    {
      title: 'Way 2: Sorting (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def isAnagram(s: str, t: str) -> bool:
    # sorted(str) returns characters in ascending alphabetical order
    # Anagrams always sort to the exact same character list
    return sorted(s) == sorted(t)`,
    },
  ],

  'two-sum': [
    {
      title: 'Way 1: Hash Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}  # maps value -> its index in nums
    for i, n in enumerate(nums):
        diff = target - n          # partner value needed to reach target
        if diff in seen:           # O(1) lookup for earlier complement
            return [seen[diff], i]
        seen[n] = i                # store after check so index i is never reused`,
    },
    {
      title: 'Way 2: Brute Force Loops (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Check every pair (i, j) with i < j to avoid using same index twice
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:  # found valid target pair
                return [i, j]`,
    },
    {
      title: 'Way 3: Sort Pairs + Two Pointers',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Attach original indices before sorting so answer indices stay accurate
    pairs = sorted((n, i) for i, n in enumerate(nums))
    l, r = 0, len(pairs) - 1  # start at smallest and largest values
    while l < r:
        total = pairs[l][0] + pairs[r][0]
        if total < target:
            l += 1  # sum too small -> move left pointer right
        elif total > target:
            r -= 1  # sum too large -> move right pointer left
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
    groups = defaultdict(list)  # signature tuple -> list of matching words
    for word in strs:
        key = tuple(sorted(word))  # lists aren't hashable, so convert to tuple
        groups[key].append(word)   # append word to its anagram bucket
    return list(groups.values())`,
    },
    {
      title: 'Way 2: 26-Letter Count Tuple (Optimal)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from collections import defaultdict

def groupAnagrams(strs: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strs:
        counts = [0] * 26  # frequency array for 'a'..'z'
        for ch in word:
            counts[ord(ch) - ord("a")] += 1  # map 'a'->0 .. 'z'->25
        groups[tuple(counts)].append(word)   # tuple(counts) is hashable key
    return list(groups.values())`,
    },
  ],

  'top-k-frequent-elements': [
    {
      title: 'Way 1: Counter.most_common (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)  # build {num: frequency} dictionary
    # most_common(k) returns top k (num, count) pairs sorted descending
    return [num for num, _ in counts.most_common(k)]`,
    },
    {
      title: 'Way 2: Bucket Sort by Frequency (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from collections import Counter

def topKFrequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]  # index = frequency count
    for num, freq in counts.items():
        buckets[freq].append(num)  # place each number into its frequency bucket

    res = []
    for freq in range(len(buckets) - 1, 0, -1):  # iterate highest frequency -> 1
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:  # stop once k elements are collected
                return res
    return res`,
    },
  ],

  'product-of-array-except-self': [
    {
      title: 'Way 1: O(1) Extra Space Prefix/Suffix (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def productExceptSelf(nums: list[int]) -> list[int]:
    res = [1] * len(nums)  # output array does not count as extra space
    prefix = 1  # running product of elements strictly left of i
    for i in range(len(nums)):
        res[i] = prefix
        prefix *= nums[i]
    suffix = 1  # running product of elements strictly right of i
    for i in range(len(nums) - 1, -1, -1):
        res[i] *= suffix  # combine left product * right product
        suffix *= nums[i]
    return res`,
    },
    {
      title: 'Way 2: Separate Left & Right Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def productExceptSelf(nums: list[int]) -> list[int]:
    n = len(nums)
    left = [1] * n   # left[i] = product of nums[0..i-1]
    right = [1] * n  # right[i] = product of nums[i+1..n-1]
    for i in range(1, n):
        left[i] = left[i - 1] * nums[i - 1]    # multiply all values left of i
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] * nums[i + 1]  # multiply all values right of i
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
    boxes = defaultdict(set)  # key = (r // 3, c // 3) for each 3x3 sub-box

    for r in range(9):  # scan through each element one step at a time
        for c in range(9):
            val = board[r][c]
            if val == ".":  # ignore empty cells
                continue
            box = (r // 3, c // 3)
            if val in rows[r] or val in cols[c] or val in boxes[box]:
                return False  # duplicate digit in row, col, or 3x3 box
            rows[r].add(val)
            cols[c].add(val)
            boxes[box].add(val)
    return True`,
    },
    {
      title: 'Way 2: Single Seen Set of Tuples',
      complexity: 'Time O(1) · Space O(1)',
      code: `def isValidSudoku(board: list[list[str]]) -> bool:
    seen = set()  # encode row, col, and 3x3 box uniqueness tags as tuples
    for r in range(9):
        for c in range(9):
            val = board[r][c]
            if val == ".":  # skip blank squares
                continue
            tags = [("r", r, val), ("c", c, val), ("b", r // 3, c // 3, val)]
            if any(t in seen for t in tags):  # collision means invalid board
                return False
            seen.update(tags)  # add all 3 constraint tags at once
    return True`,
    },
  ],

  'encode-and-decode-strings': [
    {
      title: 'Way 1: Length Prefix (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def encode(strs: list[str]) -> str:
    # Prefix each string with "<length>#" so "#" inside text never breaks decoding
    return "".join(f"{len(s)}#{s}" for s in strs)

def decode(s: str) -> list[str]:
    res, i = [], 0
    while i < len(s):
        j = s.find("#", i)            # locate delimiter after length digits
        length = int(s[i:j])          # parse exact character count
        res.append(s[j + 1 : j + 1 + length])  # slice exact payload
        i = j + 1 + length            # jump to start of next header
    return res`,
    },
    {
      title: 'Way 2: Escaped Separator (Simple Alternative)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def encode(strs: list[str]) -> str:
    # Escape "/" as "//" first, then mark word end with "/;"
    return "".join(s.replace("/", "//") + "/;" for s in strs)

def decode(s: str) -> list[str]:
    res, cur, i = [], [], 0
    while i < len(s):
        if s[i] == "/" and s[i + 1] == ";":    # reached end of current string
            res.append("".join(cur))
            cur = []
            i += 2
        elif s[i] == "/" and s[i + 1] == "/":  # unescape literal "/"
            cur.append("/")
            i += 2
        else:
            cur.append(s[i])  # normal character
            i += 1
    return res`,
    },
  ],

  'longest-consecutive-sequence': [
    {
      title: 'Way 1: Hash Set Streak Starts (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def longestConsecutive(nums: list[int]) -> int:
    num_set = set(nums)  # O(1) membership checks
    best = 0
    for n in num_set:
        if n - 1 not in num_set:  # only start counting at sequence start
            length = 1
            while n + length in num_set:  # extend consecutive streak
                length += 1
            best = max(best, length)
    return best`,
    },
    {
      title: 'Way 2: Sort & Count Streaks (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def longestConsecutive(nums: list[int]) -> int:
    if not nums:  # empty list has streak 0
        return 0
    nums.sort()
    best = cur = 1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            continue  # ignore duplicate values without breaking streak
        if nums[i] == nums[i - 1] + 1:
            cur += 1  # extends consecutive sequence
            best = max(best, cur)
        else:
            cur = 1   # gap found -> reset current streak
    return best`,
    },
  ],

  // ================= TWO POINTERS (5) =================
  'valid-palindrome': [
    {
      title: 'Way 1: Clean List & Reverse (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isPalindrome(s: str) -> bool:
    # Keep only letters and digits, normalized to lowercase
    clean = [ch.lower() for ch in s if ch.isalnum()]
    # Compare cleaned list against its reverse copy
    return clean == clean[::-1]`,
    },
    {
      title: 'Way 2: In-Place Two Pointers (Optimal Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def isPalindrome(s: str) -> bool:
    l, r = 0, len(s) - 1  # pointers at opposite ends
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1  # skip non-alphanumeric chars on left
        while l < r and not s[r].isalnum():
            r -= 1  # skip non-alphanumeric chars on right
        if s[l].lower() != s[r].lower():  # mismatch found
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
    l, r = 0, len(numbers) - 1  # array is already sorted ascending
    while l < r:
        total = numbers[l] + numbers[r]
        if total < target:
            l += 1  # sum too small -> increase left value
        elif total > target:
            r -= 1  # sum too large -> decrease right value
        else:
            return [l + 1, r + 1]  # problem expects 1-indexed positions`,
    },
    {
      title: 'Way 2: Binary Search for Complement',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `import bisect

def twoSum(numbers: list[int], target: int) -> list[int]:
    for i, a in enumerate(numbers):
        need = target - a  # complement required for numbers[i]
        # Search only to the right of i so we never reuse index i
        j = bisect.bisect_left(numbers, need, i + 1)
        if j < len(numbers) and numbers[j] == need:  # exact complement found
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
    for i, a in enumerate(nums):  # scan through each element one step at a time
        if a > 0:
            break     # sorted: three positive numbers cannot sum to 0
        if i > 0 and a == nums[i - 1]:
            continue  # skip duplicate first value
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
                    l += 1  # skip duplicate second value
    return res`,
    },
    {
      title: 'Way 2: Sort + Hash Set Pair Lookup',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def threeSum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    res = set()  # store sorted tuples to automatically deduplicate triplets
    for i, a in enumerate(nums):
        if a > 0:
            break  # sorted: remaining values are positive, sum > 0
        seen = set()
        for b in nums[i + 1 :]:
            c = -(a + b)  # third value needed so a + b + c == 0
            if c in seen:
                res.add((a, c, b))  # tuple order (a, c, b) keeps triplet sorted
            seen.add(b)
    return [list(triplet) for triplet in res]`,
    },
  ],

  'container-with-most-water': [
    {
      title: 'Way 1: Greedy Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxArea(height: list[int]) -> int:
    l, r = 0, len(height) - 1  # start at widest possible container
    best = 0
    while l < r:
        area = (r - l) * min(height[l], height[r])  # width * shorter wall
        best = max(best, area)
        # Only moving the shorter wall can possibly find a taller height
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
    best = 0  # maximum water area seen across all wall pairs
    for l in range(len(height)):
        for r in range(l + 1, len(height)):
            # Area between walls l and r = width * limiting shorter height
            best = max(best, (r - l) * min(height[l], height[r]))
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
    left_max = [0] * n   # tallest bar at or left of i
    right_max = [0] * n  # tallest bar at or right of i
    left_max[0] = height[0]
    for i in range(1, n):
        left_max[i] = max(left_max[i - 1], height[i])
    right_max[-1] = height[-1]
    for i in range(n - 2, -1, -1):
        right_max[i] = max(right_max[i + 1], height[i])
    # Water trapped at i equals min(left_max, right_max) minus bar height
    return sum(min(left_max[i], right_max[i]) - height[i] for i in range(n))`,
    },
    {
      title: 'Way 2: Two Pointers (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def trap(height: list[int]) -> int:
    if not height:
        return 0
    l, r = 0, len(height) - 1
    left_max, right_max = height[l], height[r]  # tallest walls seen from each side
    water = 0
    while l < r:
        if left_max < right_max:  # left side is guaranteed bottleneck
            l += 1
            left_max = max(left_max, height[l])
            water += left_max - height[l]  # water trapped above height[l]
        else:                     # right side is guaranteed bottleneck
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
    min_buy = prices[0]  # lowest buying price seen up to today
    best = 0
    for price in prices:
        min_buy = min(min_buy, price)          # update cheapest entry
        best = max(best, price - min_buy)      # profit if selling today
    return best`,
    },
    {
      title: 'Way 2: Two Pointers Buy/Sell',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProfit(prices: list[int]) -> int:
    buy = 0  # index of candidate buy day
    best = 0
    for sell in range(1, len(prices)):
        if prices[sell] < prices[buy]:
            buy = sell  # move buy pointer to this cheaper day
        else:
            best = max(best, prices[sell] - prices[buy])  # update max profit
    return best`,
    },
  ],

  'longest-substring-without-repeating-characters': [
    {
      title: 'Way 1: Sliding Window + Set (Easiest & Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    seen = set()  # characters currently inside window [l..r]
    l = 0
    best = 0
    for r, ch in enumerate(s):
        while ch in seen:  # shrink left until duplicate is removed
            seen.remove(s[l])
            l += 1
        seen.add(ch)       # include new unique right char
        best = max(best, r - l + 1)
    return best`,
    },
    {
      title: 'Way 2: Last-Seen Index Jump',
      complexity: 'Time O(n) · Space O(n)',
      code: `def lengthOfLongestSubstring(s: str) -> int:
    last_pos = {}  # char -> most recent index seen
    l = 0
    best = 0
    for r, ch in enumerate(s):
        if ch in last_pos and last_pos[ch] >= l:
            l = last_pos[ch] + 1  # jump left directly past old copy
        last_pos[ch] = r          # refresh latest position of ch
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
    max_freq = 0  # highest single-char count seen in a window
    best = 0
    for r, ch in enumerate(s):
        count[ch] += 1  # expand window with s[r]
        max_freq = max(max_freq, count[ch])
        # Edits needed = window size - count of dominant character
        while (r - l + 1) - max_freq > k:
            count[s[l]] -= 1  # shrink left edge until <= k edits needed
            l += 1
        best = max(best, r - l + 1)
    return best`,
    },
    {
      title: 'Way 2: Recompute max(count.values()) (Simplest Logic)',
      complexity: 'Time O(26n) · Space O(1)',
      code: `from collections import Counter

def characterReplacement(s: str, k: int) -> int:
    count = Counter()  # character frequencies in current window
    l = 0
    best = 0
    for r, ch in enumerate(s):
        count[ch] += 1  # add incoming right character
        # Shrink from left whenever > k character replacements are needed
        while (r - l + 1) - max(count.values()) > k:
            count[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)  # record longest valid window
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
    need = Counter(s1)        # target character counts
    window = Counter(s2[:k])  # initial k-length window
    if window == need:
        return True
    for i in range(k, len(s2)):
        window[s2[i]] += 1    # add entering right char
        left_ch = s2[i - k]
        window[left_ch] -= 1  # remove leaving left char
        if window[left_ch] == 0:
            del window[left_ch]  # keep zero counts out before == check
        if window == need:
            return True
    return False`,
    },
    {
      title: 'Way 2: Slice & Compare Counter (Easiest to Read)',
      complexity: 'Time O(n · k) · Space O(k)',
      code: `from collections import Counter

def checkInclusion(s1: str, s2: str) -> bool:
    need = Counter(s1)  # required frequencies for s1
    k = len(s1)
    # Test every substring of length k inside s2
    for i in range(len(s2) - k + 1):
        if Counter(s2[i : i + k]) == need:  # permutation has identical counts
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
    have, required = 0, len(need)  # distinct chars meeting target count
    best = (float("inf"), 0, 0)    # (length, start, end)
    l = 0

    for r, ch in enumerate(s):
        window[ch] += 1
        if ch in need and window[ch] == need[ch]:
            have += 1
        while have == required:  # window is valid -> shrink from left
            if r - l + 1 < best[0]:
                best = (r - l + 1, l, r)
            left_ch = s[l]
            window[left_ch] -= 1
            if left_ch in need and window[left_ch] < need[left_ch]:
                have -= 1  # lost required frequency
            l += 1

    return "" if best[0] == float("inf") else s[best[1] : best[2] + 1]`,
    },
    {
      title: 'Way 2: Direct Counter Inclusion Check (Easiest)',
      complexity: 'Time O(n · |t|) · Space O(|t|)',
      code: `from collections import Counter

def minWindow(s: str, t: str) -> str:
    need = Counter(t)  # target counts required from t
    window = Counter()
    best = ""
    l = 0
    for r, ch in enumerate(s):
        window[ch] += 1
        # Shrink left while every needed char count is still satisfied
        while all(window[c] >= need[c] for c in need):
            if not best or r - l + 1 < len(best):
                best = s[l : r + 1]  # found a shorter valid window
            window[s[l]] -= 1        # pop left char from window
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
    dq = deque()  # indices in decreasing value order; dq[0] is window max
    res = []
    for r, n in enumerate(nums):
        while dq and nums[dq[-1]] <= n:
            dq.pop()        # smaller values can never beat n
        dq.append(r)
        if dq[0] < r - k + 1:
            dq.popleft()    # drop index that slid out of left edge
        if r >= k - 1:      # start recording once first k items are seen
            res.append(nums[dq[0]])
    return res`,
    },
    {
      title: 'Way 2: Max-Heap Lazy Deletion (Easy Alternative)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def maxSlidingWindow(nums: list[int], k: int) -> list[int]:
    heap = []  # (-value, index) simulates a max-heap
    res = []
    for r, n in enumerate(nums):
        heapq.heappush(heap, (-n, r))
        if r >= k - 1:
            while heap[0][1] < r - k + 1:
                heapq.heappop(heap)  # discard expired elements outside window
            res.append(-heap[0][0])  # top of heap is current window max
    return res`,
    },
  ],

  // ================= STACK (7) =================
  'valid-parentheses': [
    {
      title: 'Way 1: Stack + Closing Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def isValid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}  # closing -> matching opener
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False  # unmatched closer or wrong bracket type
        else:
            stack.append(ch)  # push opening bracket
    return not stack          # valid only if all openers were closed`,
    },
    {
      title: 'Way 2: Repeated Pair Removal (Easiest to Picture)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def isValid(s: str) -> bool:
    # Repeatedly strip innermost adjacent matching pairs
    while "()" in s or "[]" in s or "{}" in s:
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    # Empty string means every bracket matched cleanly
    return s == ""`,
    },
  ],

  'min-stack': [
    {
      title: 'Way 1: Two Parallel Stacks (Simplest & Optimal)',
      complexity: 'Time O(1) · Space O(n)',
      code: `class MinStack:
    def __init__(self):
        self.stack = []      # stores actual pushed values
        self.min_stack = []  # stores minimum value at each depth

    def push(self, val: int) -> None:
        self.stack.append(val)
        # New min is smaller of val and previous stack minimum
        cur_min = min(val, self.min_stack[-1]) if self.min_stack else val
        self.min_stack.append(cur_min)

    def pop(self) -> None:
        self.stack.pop()
        self.min_stack.pop()

    def top(self) -> int:
        return self.stack[-1]

    def getMin(self) -> int:
        return self.min_stack[-1]  # O(1) top of min_stack`,
    },
    {
      title: 'Way 2: Single Stack of (val, min) Tuples',
      complexity: 'Time O(1) · Space O(n)',
      code: `class MinStack:
    def __init__(self):
        self.stack = []  # each entry is (value, min_so_far)

    def push(self, val: int) -> None:
        # Pair val with the running minimum up to this slot
        cur_min = min(val, self.stack[-1][1]) if self.stack else val
        self.stack.append((val, cur_min))  # save current item into result/state list

    def pop(self) -> None:
        self.stack.pop()  # removes both value and its min snapshot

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
            b, a = stack.pop(), stack.pop()  # first pop is right operand b
            if tok == "+": stack.append(a + b)
            elif tok == "-": stack.append(a - b)
            elif tok == "*": stack.append(a * b)
            else: stack.append(int(a / b))   # int(a/b) truncates toward zero
        else:
            stack.append(int(tok))           # push numeric operand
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
        "/": lambda a, b: int(a / b),  # truncate division toward zero
    }
    stack = []
    for tok in tokens:
        if tok in ops:
            b, a = stack.pop(), stack.pop()  # pop right then left operand
            stack.append(ops[tok](a, b))
        else:
            stack.append(int(tok))           # convert digit string to int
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
        if len(path) == 2 * n:  # used all n pairs
            res.append("".join(path))
            return
        if open_cnt < n:        # still have "(" left to place
            path.append("(")
            dfs(open_cnt + 1, close_cnt, path)
            path.pop()          # backtrack before trying next branch
        if close_cnt < open_cnt:  # only close if an open "(" exists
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
        if len(s) == 2 * n:  # base case: valid complete string
            res.append(s)
            return
        if open_cnt < n:     # branch 1: add "("
            dfs(s + "(", open_cnt + 1, close_cnt)
        if close_cnt < open_cnt:  # branch 2: keep parentheses balanced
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
    stack = []  # indices of cooler days waiting for a warmer day
    for i, t in enumerate(temperatures):
        while stack and t > temperatures[stack[-1]]:
            prev = stack.pop()    # resolve previous cooler day
            res[prev] = i - prev  # days waited until warmer temp
        stack.append(i)           # push current day index
    return res`,
    },
    {
      title: 'Way 2: Brute Force Scan (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
    n = len(temperatures)
    res = [0] * n  # default 0 means no warmer future day
    for i in range(n):
        for j in range(i + 1, n):
            if temperatures[j] > temperatures[i]:
                res[i] = j - i  # distance to first warmer day
                break           # stop scanning once found
    return res`,
    },
  ],

  'car-fleet': [
    {
      title: 'Way 1: Sort From Front + Arrival Time Stack (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def carFleet(target: int, position: list[int], speed: list[int]) -> int:
    # Sort closest-to-target cars first (descending position)
    cars = sorted(zip(position, speed), reverse=True)
    fleets = []  # arrival times of each leading fleet
    for pos, spd in cars:
        time = (target - pos) / spd  # solo arrival time to target
        if not fleets or time > fleets[-1]:
            fleets.append(time)      # slower car cannot catch fleet ahead
    return len(fleets)`,
    },
    {
      title: 'Way 2: O(1) Variable Tracking (No Stack)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def carFleet(target: int, position: list[int], speed: list[int]) -> int:
    cars = sorted(zip(position, speed), reverse=True)  # front car first
    fleets = 0
    slowest_time = 0.0  # arrival time of fleet directly ahead
    for pos, spd in cars:
        time = (target - pos) / spd
        if time > slowest_time:  # won't catch ahead -> forms a new fleet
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
    stack = []  # (start_index, height) in non-decreasing height order
    for i, h in enumerate(heights + [0]):  # trailing 0 forces all bars to pop
        start = i
        while stack and stack[-1][1] > h:
            idx, height = stack.pop()
            best = max(best, height * (i - idx))  # area with popped height
            start = idx  # current shorter bar can extend left to idx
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
            l -= 1  # expand left while bars are at least height h
        while r < n - 1 and heights[r + 1] >= h:
            r += 1  # expand right while bars are at least height h
        best = max(best, h * (r - l + 1))  # width * height h
    return best`,
    },
  ],

  // ================= BINARY SEARCH (7) =================
  'binary-search': [
    {
      title: 'Way 1: Standard Iterative Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1  # inclusive search bounds
    while l <= r:
        mid = (l + r) // 2   # middle index
        if nums[mid] < target:
            l = mid + 1      # target must be in right half
        elif nums[mid] > target:
            r = mid - 1      # target must be in left half
        else:
            return mid       # found target index
    return -1`,
    },
    {
      title: 'Way 2: Python bisect_left (Shortest)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `import bisect

def search(nums: list[int], target: int) -> int:
    idx = bisect.bisect_left(nums, target)  # first index >= target
    # Verify idx is inside bounds and matches target exactly
    return idx if idx < len(nums) and nums[idx] == target else -1`,
    },
  ],

  'search-a-2d-matrix': [
    {
      title: 'Way 1: Flattened 1D Binary Search (Optimal)',
      complexity: 'Time O(log(m · n)) · Space O(1)',
      code: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    l, r = 0, rows * cols - 1  # treat sorted matrix as 1D sorted array
    while l <= r:
        mid = (l + r) // 2
        row, col = divmod(mid, cols)  # convert 1D index to (row, col)
        val = matrix[row][col]
        if val < target:
            l = mid + 1
        elif val > target:
            r = mid - 1
        else:
            return True  # target found
    return False`,
    },
    {
      title: 'Way 2: Staircase From Top-Right (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
    r, c = 0, len(matrix[0]) - 1  # start at top-right corner
    while r < len(matrix) and c >= 0:
        if matrix[r][c] == target:
            return True
        if matrix[r][c] > target:
            c -= 1  # current column values below are all too big
        else:
            r += 1  # current row values left are all too small
    return False`,
    },
  ],

  'koko-eating-bananas': [
    {
      title: 'Way 1: Binary Search on Speed k (Optimal)',
      complexity: 'Time O(n log max(piles)) · Space O(1)',
      code: `import math

def minEatingSpeed(piles: list[int], h: int) -> int:
    l, r = 1, max(piles)  # answer lies between 1 and largest pile
    ans = r
    while l <= r:
        k = (l + r) // 2  # candidate eating speed
        hours = sum(math.ceil(p / k) for p in piles)
        if hours <= h:    # feasible speed -> record and try slower
            ans = k
            r = k - 1
        else:             # too slow -> speed must increase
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
        # Integer trick: (p + k - 1) // k equals ceil(p / k)
        hours = sum((p + k - 1) // k for p in piles)
        if hours <= h:
            r = k      # keep k as a valid candidate
        else:
            l = k + 1  # k is too slow, discard left half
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
            l = mid + 1  # rotation drop is strictly to the right of mid
        else:
            r = mid      # mid is in sorted tail and could be the minimum
    return nums[l]       # l == r points at the minimum`,
    },
    {
      title: 'Way 2: Linear Scan for Drop (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def findMin(nums: list[int]) -> int:
    # In a rotated sorted array, minimum is the first step downward
    for i in range(1, len(nums)):
        if nums[i] < nums[i - 1]:
            return nums[i]
    # No drop found means array was rotated a full cycle (index 0 is min)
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
        if nums[l] <= nums[mid]:  # left half [l..mid] is strictly sorted
            if nums[l] <= target < nums[mid]:
                r = mid - 1       # target lies in sorted left half
            else:
                l = mid + 1       # target must be in right half
        else:                     # right half [mid..r] is strictly sorted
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
    while l < r:  # Step 1: find rotation pivot (minimum index)
        mid = (l + r) // 2
        if nums[mid] > nums[r]: l = mid + 1
        else: r = mid
    pivot = l
    # Step 2: choose which sorted subarray can contain target
    lo, hi = (pivot, len(nums)) if nums[pivot] <= target <= nums[-1] else (0, pivot)
    idx = bisect.bisect_left(nums, target, lo, hi)
    # Check bounds [lo..hi) and exact match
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
        self.store = defaultdict(list)  # key -> sorted [(timestamp, value)]

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.store[key].append((timestamp, value))

    def get(self, key: str, timestamp: int) -> str:
        items = self.store.get(key, [])
        l, r = 0, len(items) - 1
        res = ""
        while l <= r:  # find largest stored timestamp <= requested timestamp
            mid = (l + r) // 2
            if items[mid][0] <= timestamp:
                res = items[mid][1]  # save valid value, search for newer one
                l = mid + 1
            else:
                r = mid - 1          # timestamp too large
        return res`,
    },
    {
      title: 'Way 2: bisect_right with Parallel Lists (Simplest)',
      complexity: 'Time O(log n) get · Space O(n)',
      code: `from collections import defaultdict
import bisect

class TimeMap:
    def __init__(self):
        self.times = defaultdict(list)  # stores sorted timestamps per key
        self.vals = defaultdict(list)   # aligned values per key

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.times[key].append(timestamp)  # save current item into result/state list
        self.vals[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        # bisect_right - 1 gives index of largest time <= timestamp
        idx = bisect.bisect_right(self.times[key], timestamp) - 1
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
        A, B = B, A  # binary search the shorter array only
    total = len(A) + len(B)
    half = total // 2

    l, r = 0, len(A) - 1
    while True:
        i = (l + r) // 2   # cut index in A
        j = half - i - 2   # complementary cut index in B
        A_left = A[i] if i >= 0 else float("-inf")
        A_right = A[i + 1] if i + 1 < len(A) else float("inf")
        B_left = B[j] if j >= 0 else float("-inf")
        B_right = B[j + 1] if j + 1 < len(B) else float("inf")

        if A_left <= B_right and B_left <= A_right:  # valid left/right split
            if total % 2:
                return min(A_right, B_right)
            return (max(A_left, B_left) + min(A_right, B_right)) / 2
        if A_left > B_right: r = i - 1  # A_left too big -> take fewer from A
        else: l = i + 1                 # take more from A`,
    },
    {
      title: 'Way 2: Merge Two Sorted Lists (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
    merged = sorted(nums1 + nums2)  # combine both arrays and sort
    n = len(merged)
    mid = n // 2
    if n % 2 == 1:                  # odd total length -> single middle item
        return float(merged[mid])
    # Even total length -> average of two middle elements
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
        nxt = curr.next   # save next node before breaking link
        curr.next = prev  # reverse pointer backward
        prev = curr       # advance prev and curr one step
        curr = nxt
    return prev           # prev is the new head`,
    },
    {
      title: 'Way 2: Recursive Flip',
      complexity: 'Time O(n) · Space O(n)',
      code: `def reverseList(head):
    if not head or not head.next:  # base case: empty or 1-node list
        return head
    new_head = reverseList(head.next)  # reverse remaining tail
    head.next.next = head              # point next node back to head
    head.next = None                   # break old forward link
    return new_head`,
    },
  ],

  'merge-two-sorted-lists': [
    {
      title: 'Way 1: Iterative Dummy Tail (Optimal)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def mergeTwoLists(list1, list2):
    dummy = tail = ListNode()  # dummy anchor simplifies empty list edge case
    while list1 and list2:
        if list1.val < list2.val:
            tail.next = list1  # attach smaller node from list1
            list1 = list1.next
        else:
            tail.next = list2  # attach smaller node from list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 or list2  # splice remaining non-empty tail
    return dummy.next`,
    },
    {
      title: 'Way 2: Recursive Merge (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def mergeTwoLists(list1, list2):
    if not list1 or not list2:  # base case: return whichever list remains
        return list1 or list2
    if list1.val < list2.val:   # smaller head stays at front
        list1.next = mergeTwoLists(list1.next, list2)
        return list1
    list2.next = mergeTwoLists(list1, list2.next)  # recurse on list2 tail
    return list2`,
    },
  ],

  'reorder-list': [
    {
      title: 'Way 1: Middle + Reverse + Interleave (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def reorderList(head) -> None:
    slow, fast = head, head.next  # 1. Find middle using fast/slow pointers
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next  # slow/fast pointers move at 1x and 2x speed

    # 2. Split and reverse second half
    prev, curr = None, slow.next
    slow.next = None
    while curr:
        nxt = curr.next
        curr.next = prev
        prev, curr = curr, nxt

    # 3. Interleave first half and reversed second half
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
    nodes = []  # collect node references for O(1) index access
    curr = head
    while curr:
        nodes.append(curr)
        curr = curr.next
    l, r = 0, len(nodes) - 1
    while l < r:
        nodes[l].next = nodes[r]  # link left to right
        l += 1
        if l == r: break
        nodes[r].next = nodes[l]  # link right to next left
        r -= 1
    nodes[l].next = None          # terminate tail cleanly to avoid cycle`,
    },
  ],

  'remove-nth-node-from-end-of-list': [
    {
      title: 'Way 1: Fast/Slow Gap of n (Optimal One Pass)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def removeNthFromEnd(head, n: int):
    dummy = ListNode(0, head)  # handles removing head cleanly
    left = right = dummy
    for _ in range(n):         # move right n steps ahead of left
        right = right.next
    while right.next:          # slide both until right hits last node
        left, right = left.next, right.next
    left.next = left.next.next # skip the nth node from end
    return dummy.next`,
    },
    {
      title: 'Way 2: Two-Pass Count Length (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def removeNthFromEnd(head, n: int):
    length = 0  # Pass 1: count total nodes
    curr = head
    while curr:
        length += 1
        curr = curr.next
    dummy = prev = ListNode(0, head)
    for _ in range(length - n):  # Pass 2: walk to node before target
        prev = prev.next
    prev.next = prev.next.next   # unlink target node
    return dummy.next`,
    },
  ],

  'copy-list-with-random-pointer': [
    {
      title: 'Way 1: Two-Pass Hash Map (Simplest & Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def copyRandomList(head):
    clones = {None: None}  # old node -> cloned node (None maps to None)
    curr = head
    while curr:  # Pass 1: allocate a copy for every node
        clones[curr] = Node(curr.val)
        curr = curr.next

    curr = head
    while curr:  # Pass 2: wire next and random pointers using clone map
        clones[curr].next = clones[curr.next]
        clones[curr].random = clones[curr.random]
        curr = curr.next
    return clones[head]`,
    },
    {
      title: 'Way 2: Recursive Memoized Clone',
      complexity: 'Time O(n) · Space O(n)',
      code: `def copyRandomList(head):
    clones = {}  # memoizes already-cloned nodes to break random cycles

    def clone(node):
        if not node:
            return None
        if node in clones:
            return clones[node]  # return cached copy if already created
        copy = clones[node] = Node(node.val)  # store before recursing
        copy.next = clone(node.next)          # recursively wire next & random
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
    while l1 or l2 or carry:  # continue until both lists & carry finish
        v1 = l1.val if l1 else 0
        v2 = l2.val if l2 else 0
        carry, digit = divmod(v1 + v2 + carry, 10)  # quotient=carry, rem=digit
        tail.next = ListNode(digit)
        tail = tail.next
        l1 = l1.next if l1 else None  # advance pointers safely
        l2 = l2.next if l2 else None
    return dummy.next`,
    },
    {
      title: 'Way 2: Recursive Digit Addition',
      complexity: 'Time O(max(m, n)) · Space O(max(m, n))',
      code: `def addTwoNumbers(l1, l2, carry=0):
    if not l1 and not l2 and not carry:  # base case: nothing left to add
        return None
    total = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry
    node = ListNode(total % 10)  # current ones-place digit
    node.next = addTwoNumbers(   # recurse with carry = total // 10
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
        slow = slow.next       # advance slow 1 step
        fast = fast.next.next  # advance fast 2 steps
        if slow is fast:       # pointers met -> cycle exists
            return True
    return False               # fast reached null -> no cycle`,
    },
    {
      title: 'Way 2: Visited Set (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def hasCycle(head) -> bool:
    seen = set()  # track visited node objects
    curr = head
    while curr:
        if curr in seen:  # seeing a node twice proves a cycle
            return True
        seen.add(curr)    # record node identity before stepping forward
        curr = curr.next
    return False`,
    },
  ],

  'find-the-duplicate-number': [
    {
      title: 'Way 1: Floyd Cycle Detection (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def findDuplicate(nums: list[int]) -> int:
    # Phase 1: treat nums[i] as next pointer to find meeting point inside cycle
    slow = fast = 0
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    # Phase 2: distance from 0 to cycle entrance == distance from meeting point
    slow2 = 0
    while slow != slow2:
        slow = nums[slow]
        slow2 = nums[slow2]
    return slow  # entrance value is the duplicated number`,
    },
    {
      title: 'Way 2: Visited Set (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def findDuplicate(nums: list[int]) -> int:
    seen = set()  # store values encountered so far
    for n in nums:
        if n in seen:  # found the repeated number
            return n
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
        self.cache = OrderedDict()  # maintains access recency order in O(1)

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1  # no valid match found — return default value
        self.cache.move_to_end(key)  # mark key as most recently used
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)  # evict least recently used (front)`,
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
        val = self.cache.pop(key)  # delete & re-insert moves key to newest end
        self.cache[key] = val
        return val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.pop(key)    # refresh position if key already exists
        self.cache[key] = value
        if len(self.cache) > self.cap:
            oldest = next(iter(self.cache))  # first key in dict is oldest
            del self.cache[oldest]`,
    },
  ],

  'merge-k-sorted-lists': [
    {
      title: 'Way 1: Min-Heap K-Way Merge (Optimal)',
      complexity: 'Time O(N log k) · Space O(k)',
      code: `import heapq  # priority queue (heap) to always grab min/max item fast

def mergeKLists(lists):
    heap = []  # store (node.val, list_idx, node) to avoid comparing nodes
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))

    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)  # pop globally smallest head
        tail.next = node
        tail = tail.next
        if node.next:  # push next node from the same list
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
    },
    {
      title: 'Way 2: Collect Values, Sort & Rebuild (Easiest)',
      complexity: 'Time O(N log N) · Space O(N)',
      code: `def mergeKLists(lists):
    vals = []  # gather every node value across all k lists
    for node in lists:
        while node:  # walk every linked list node by node
            vals.append(node.val)
            node = node.next
    dummy = tail = ListNode()
    for v in sorted(vals):  # sort values and build merged linked list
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
            if not kth:  # fewer than k nodes left -> leave as-is
                return dummy.next

        group_next = kth.next  # first node after this k-group
        prev, curr = group_next, group_prev.next
        while curr != group_next:  # reverse nodes inside current k-group
            nxt = curr.next
            curr.next = prev
            prev, curr = curr, nxt

        new_tail = group_prev.next  # old group head is now tail
        group_prev.next = kth
        group_prev = new_tail`,
    },
    {
      title: 'Way 2: Recursive Group Flip (Cleanest to Read)',
      complexity: 'Time O(n) · Space O(n / k)',
      code: `def reverseKGroup(head, k: int):
    curr = head
    for _ in range(k):  # check if k nodes exist ahead
        if not curr:
            return head  # fewer than k nodes -> keep original order
        curr = curr.next

    prev, node = None, head
    for _ in range(k):  # reverse exactly k nodes
        nxt = node.next
        node.next = prev
        prev, node = node, nxt
    head.next = reverseKGroup(node, k)  # link tail to reversed remaining groups
    return prev`,
    },
  ],
};
