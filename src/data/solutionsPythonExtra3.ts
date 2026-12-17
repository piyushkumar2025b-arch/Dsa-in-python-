import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PYTHON_EXTRA_3: Record<string, SolutionApproach[]> = {
  'climbing-stairs': [
    {
      title: 'Way 3: Top-Down @cache Recursion (Easiest to Picture)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def climbStairs(n: int) -> int:
    @cache
    def ways(step: int) -> int:
        if step <= 2: return step  # 1 way for step 1, 2 ways for step 2
        return ways(step - 1) + ways(step - 2)  # arrive from 1 or 2 steps below

    return ways(n)  # return final computed answer`,
    },
  ],
  'min-cost-climbing-stairs': [
    {
      title: 'Way 3: Top-Down @cache Recursion',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def minCostClimbingStairs(cost: list[int]) -> int:
    @cache
    def dfs(i: int) -> int:
        if i >= len(cost): return 0  # reached past top step -> no extra cost
        # Pay step i and take cheaper jump of 1 or 2 steps
        return cost[i] + min(dfs(i + 1), dfs(i + 2))

    return min(dfs(0), dfs(1))  # may start at step 0 or step 1`,
    },
  ],
  'house-robber': [
    {
      title: 'Way 3: Top-Down @cache Pick-or-Skip',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def rob(nums: list[int]) -> int:
    @cache
    def dfs(i: int) -> int:
        if i >= len(nums): return 0  # no houses left
        # Rob house i (+ skip i+1) OR skip house i
        return max(nums[i] + dfs(i + 2), dfs(i + 1))  # update best value seen so far

    return dfs(0)`,
    },
  ],
  'house-robber-ii': [
    {
      title: 'Way 3: DP Table Helper on Linear Slices',
      complexity: 'Time O(n) · Space O(n)',
      code: `def rob(nums: list[int]) -> int:
    if len(nums) == 1: return nums[0]  # only one house in the circle

    def rob_linear(arr: list[int]) -> int:
        dp = [0] * (len(arr) + 2)
        for i in range(len(arr) - 1, -1, -1):  # decide rob vs skip backward
            dp[i] = max(arr[i] + dp[i + 2], dp[i + 1])
        return dp[0]

    # Either exclude last house or exclude first house
    return max(rob_linear(nums[:-1]), rob_linear(nums[1:]))`,
    },
  ],
  'longest-palindromic-substring': [
    {
      title: 'Way 3: Check All Substrings (Easiest Brute Force)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def longestPalindrome(s: str) -> str:
    best = ""  # store longest palindrome substring found
    for i in range(len(s)):  # scan through each element one step at a time
        for j in range(i + 1, len(s) + 1):
            sub = s[i:j]
            if len(sub) > len(best) and sub == sub[::-1]:  # longer palindrome
                best = sub
    return best`,
    },
  ],
  'palindromic-substrings': [
    {
      title: 'Way 3: 2D DP Table dp[l][r] (Clear Subproblem)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def countSubstrings(s: str) -> int:
    n = len(s)
    dp = [[False] * n for _ in range(n)]  # dp[l][r] is True if s[l..r] is palindrome
    count = 0
    for l in range(n - 1, -1, -1):  # scan through each element one step at a time
        for r in range(l, n):
            if s[l] == s[r] and (r - l <= 2 or dp[l + 1][r - 1]):
                dp[l][r] = True  # single char, pair, or wrapped palindrome
                count += 1
    return count`,
    },
  ],
  'decode-ways': [
    {
      title: 'Way 3: Top-Down @cache Recursion (Easiest Logic)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def numDecodings(s: str) -> int:
    @cache
    def dfs(i: int) -> int:
        if i == len(s): return 1     # decoded whole string cleanly
        if s[i] == "0": return 0     # "0" cannot start any code
        ways = dfs(i + 1)            # take 1 digit ("1".."9")
        if i + 1 < len(s) and int(s[i : i + 2]) <= 26:
            ways += dfs(i + 2)       # also take valid 2-digit ("10".."26")
        return ways

    return dfs(0)`,
    },
  ],
  'coin-change': [
    {
      title: 'Way 3: BFS Shortest Coin Steps (Easiest to Picture)',
      complexity: 'Time O(amount · len(coins)) · Space O(amount)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def coinChange(coins: list[int], amount: int) -> int:
    if amount == 0: return 0
    q = deque([(0, 0)])  # (current_sum, coins_used)
    seen = {0}
    while q:
        total, steps = q.popleft()
        for c in coins:
            nxt = total + c
            if nxt == amount: return steps + 1  # BFS hits fewest coins first
            if nxt < amount and nxt not in seen:
                seen.add(nxt); q.append((nxt, steps + 1))
    return -1`,
    },
  ],
  'maximum-product-subarray': [
    {
      title: 'Way 3: Brute Force All Subarrays (Easiest Baseline)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def maxProduct(nums: list[int]) -> int:
    best = nums[0]
    for i in range(len(nums)):  # scan through each element one step at a time
        prod = 1  # running product for subarrays starting at i
        for j in range(i, len(nums)):
            prod *= nums[j]
            best = max(best, prod)  # update global maximum product
    return best`,
    },
  ],
  'word-break': [
    {
      title: 'Way 3: BFS Over Reachable Start Indices',
      complexity: 'Time O(n³) · Space O(n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def wordBreak(s: str, wordDict: list[str]) -> bool:
    words = set(wordDict)
    q = deque([0])  # queue of reachable string indices
    seen = {0}
    while q:  # process remaining nodes while queue is non-empty
        start = q.popleft()
        if start == len(s): return True
        for end in range(start + 1, len(s) + 1):
            if end not in seen and s[start:end] in words:
                seen.add(end); q.append(end)
    return False`,
    },
  ],
  'longest-increasing-subsequence': [
    {
      title: 'Way 3: Top-Down @cache Recursion',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `from functools import cache

def lengthOfLIS(nums: list[int]) -> int:
    @cache
    def dfs(i: int) -> int:
        best = 1  # LIS starting at nums[i] has at least length 1
        for j in range(i + 1, len(nums)):
            if nums[j] > nums[i]:  # extend strictly increasing sequence
                best = max(best, 1 + dfs(j))
        return best  # return final computed answer

    return max(dfs(i) for i in range(len(nums)))`,
    },
  ],
  'partition-equal-subset-sum': [
    {
      title: 'Way 3: Top-Down @cache Subset Sum',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `from functools import cache

def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2: return False  # odd total cannot split equally

    @cache
    def dfs(i: int, rem: int) -> bool:
        if rem == 0: return True
        if i == len(nums) or rem < 0: return False
        return dfs(i + 1, rem - nums[i]) or dfs(i + 1, rem)  # pick or skip

    return dfs(0, total // 2)  # return final computed answer`,
    },
  ],
  'unique-paths': [
    {
      title: 'Way 3: Combinatorics Math Formula (One-Line O(1) Space)',
      complexity: 'Time O(m) · Space O(1)',
      code: `import math

def uniquePaths(m: int, n: int) -> int:
    # Total moves = (m - 1) downs + (n - 1) rights
    # Choose which (m - 1) steps go down out of (m + n - 2) total steps
    return math.comb(m + n - 2, m - 1)`,
    },
  ],
  'longest-common-subsequence': [
    {
      title: 'Way 3: Space-Optimized 1D Row DP',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    dp = [0] * (len(text2) + 1)  # previous row of LCS lengths
    for a in reversed(text1):
        new_dp = [0] * (len(text2) + 1)
        for j in range(len(text2) - 1, -1, -1):
            if a == text2[j]: new_dp[j] = 1 + dp[j + 1]  # match diagonal
            else: new_dp[j] = max(dp[j], new_dp[j + 1])  # skip 1 char
        dp = new_dp
    return dp[0]`,
    },
  ],
  'best-time-to-buy-and-sell-stock-with-cooldown': [
    {
      title: 'Way 3: Explicit 2-State Array DP (Hold / Sold)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def maxProfit(prices: list[int]) -> int:
    n = len(prices)
    hold = [0] * n  # max profit on day i while holding a stock
    free = [0] * n  # max profit on day i with no stock
    hold[0] = -prices[0]
    for i in range(1, n):
        # Buy today after at least 1 cooldown day (free[i - 2])
        buy_base = free[i - 2] if i >= 2 else 0
        hold[i] = max(hold[i - 1], buy_base - prices[i])
        free[i] = max(free[i - 1], hold[i - 1] + prices[i])
    return free[-1]`,
    },
  ],
  'coin-change-ii': [
    {
      title: 'Way 3: Top-Down @cache Coin Index + Remaining',
      complexity: 'Time O(n · amount) · Space O(n · amount)',
      code: `from functools import cache

def change(amount: int, coins: list[int]) -> int:
    @cache
    def dfs(i: int, rem: int) -> int:
        if rem == 0: return 1          # exact amount formed
        if i == len(coins) or rem < 0: return 0
        # Stay at i (use coins[i] again) OR advance to next coin i + 1
        return dfs(i, rem - coins[i]) + dfs(i + 1, rem)  # return final computed answer

    return dfs(0, amount)`,
    },
  ],
  'target-sum': [
    {
      title: 'Way 3: Top-Down @cache With + / - Branches (Easiest)',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `from functools import cache

def findTargetSumWays(nums: list[int], target: int) -> int:
    @cache
    def dfs(i: int, cur_sum: int) -> int:
        if i == len(nums): return 1 if cur_sum == target else 0
        # Try adding +nums[i] and subtracting -nums[i]
        # return final computed answer
        return dfs(i + 1, cur_sum + nums[i]) + dfs(i + 1, cur_sum - nums[i])

    return dfs(0, 0)  # return final computed answer`,
    },
  ],
  'interleaving-string': [
    {
      title: 'Way 3: BFS Reachable (i, j) Pairs',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from collections import deque  # FIFO queue for level-by-level / BFS traversal

def isInterleave(s1: str, s2: str, s3: str) -> bool:
    if len(s1) + len(s2) != len(s3): return False
    q = deque([(0, 0)])  # FIFO queue for level-by-level / BFS traversal
    seen = {(0, 0)}
    while q:  # walk grid from (0, 0) to (len(s1), len(s2))
        i, j = q.popleft()
        if i == len(s1) and j == len(s2): return True
        if i < len(s1) and s1[i] == s3[i + j] and (i + 1, j) not in seen:
            seen.add((i + 1, j)); q.append((i + 1, j))
        if j < len(s2) and s2[j] == s3[i + j] and (i, j + 1) not in seen:
            seen.add((i, j + 1)); q.append((i, j + 1))
    return False`,
    },
  ],
  'longest-increasing-path-in-a-matrix': [
    {
      title: 'Way 3: Sort All Cells Ascending + DP',
      complexity: 'Time O(M·N log(M·N)) · Space O(M·N)',
      code: `def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    dp = [[1] * cols for _ in range(rows)]  # longest path ending at (r, c)
    cells = sorted((matrix[r][c], r, c) for r in range(rows) for c in range(cols))
    for val, r, c in cells:  # process smaller heights before larger ones
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] < val:
                dp[r][c] = max(dp[r][c], 1 + dp[nr][nc])  # update best value seen so far
    return max(max(row) for row in dp)`,
    },
  ],
  'distinct-subsequences': [
    {
      title: 'Way 3: 1D Space-Optimized DP Array',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def numDistinct(s: str, t: str) -> int:
    dp = [0] * (len(t) + 1)
    dp[0] = 1  # empty t matches once
    for ch in s:
        # Walk t backward so each char in s contributes only once per state
        for j in range(len(t), 0, -1):
            if ch == t[j - 1]:
                dp[j] += dp[j - 1]  # combine smaller subproblem answers into DP state
    return dp[len(t)]`,
    },
  ],
  'edit-distance': [
    {
      title: 'Way 3: BFS Minimum Operations (Conceptual Shortest Path)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from collections import deque

def minDistance(word1: str, word2: str) -> int:
    q = deque([(0, 0, 0)])  # (i, j, edits)
    seen = {(0, 0)}
    while q:
        i, j, edits = q.popleft()
        while i < len(word1) and j < len(word2) and word1[i] == word2[j]:
            i += 1; j += 1  # skip free matching characters
        if i == len(word1) and j == len(word2): return edits
        for ni, nj in ((i + 1, j + 1), (i + 1, j), (i, j + 1)):  # replace, del, ins
            if ni <= len(word1) and nj <= len(word2) and (ni, nj) not in seen:
                seen.add((ni, nj)); q.append((ni, nj, edits + 1))
    return 0`,
    },
  ],
  'burst-balloons': [
    {
      title: 'Way 3: Backtracking Brute Force (Easiest Idea to Grasp)',
      complexity: 'Time O(n!) · Space O(n)',
      code: `def maxCoins(nums: list[int]) -> int:
    def dfs(arr: list[int]) -> int:
        if not arr: return 0  # all balloons popped
        best = 0
        for i in range(len(arr)):  # try popping balloon i right now
            left = arr[i - 1] if i > 0 else 1
            right = arr[i + 1] if i + 1 < len(arr) else 1
            coins = left * arr[i] * right
            best = max(best, coins + dfs(arr[:i] + arr[i + 1 :]))
        return best  # return final computed answer

    return dfs(nums)`,
    },
  ],
  'regular-expression-matching': [
    {
      title: 'Way 3: Pure Recursive Branching (Easiest Without DP Cache)',
      complexity: 'Time O(2^(m+n)) · Space O(m + n)',
      code: `def isMatch(s: str, p: str) -> bool:
    if not p: return not s  # empty pattern only matches empty string
    first_match = bool(s) and p[0] in (s[0], ".")
    if len(p) >= 2 and p[1] == "*":
        # Skip "x*" completely OR consume 1 matched char from s
        return isMatch(s, p[2:]) or (first_match and isMatch(s[1:], p))
    return first_match and isMatch(s[1:], p[1:])`,
    },
  ],
  'maximum-subarray': [
    {
      title: 'Way 3: Brute Force Prefix Sums (Easiest Baseline)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def maxSubArray(nums: list[int]) -> int:
    best = nums[0]
    for i in range(len(nums)):  # scan through each element one step at a time
        cur_sum = 0  # sum of subarray nums[i..j]
        for j in range(i, len(nums)):
            cur_sum += nums[j]
            best = max(best, cur_sum)  # keep highest subarray sum
    return best`,
    },
  ],
  'jump-game': [
    {
      title: 'Way 3: Dynamic Programming Reachable Boolean Array (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def canJump(nums: list[int]) -> bool:
    n = len(nums)
    can = [False] * n
    can[0] = True  # index 0 is always reachable at start
    for i in range(n):
        if not can[i]: continue
        for step in range(1, nums[i] + 1):  # mark all indices reachable from i
            if i + step < n: can[i + step] = True
    return can[-1]  # return final computed answer`,
    },
  ],
  'jump-game-ii': [
    {
      title: 'Way 3: Bottom-Up DP Min Jumps Array (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def jump(nums: list[int]) -> int:
    n = len(nums)
    dp = [float("inf")] * n
    dp[0] = 0  # 0 jumps needed to reach index 0
    for i in range(n):
        for step in range(1, nums[i] + 1):  # scan through each element one step at a time
            if i + step < n:
                dp[i + step] = min(dp[i + step], dp[i] + 1)  # relax target step
    return dp[-1]`,
    },
  ],
  'gas-station': [
    {
      title: 'Way 3: Simulate Every Starting Station (Easiest Brute Force)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    n = len(gas)
    for start in range(n):  # scan through each element one step at a time
        tank = 0
        ok = True
        for offset in range(n):  # walk full circular lap from start
            idx = (start + offset) % n
            tank += gas[idx] - cost[idx]
            if tank < 0: ok = False; break  # ran out of gas
        if ok: return start
    return -1`,
    },
  ],
  'hand-of-straights': [
    {
      title: 'Way 3: Sorted Unique Roots Frequency Subtraction',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import Counter

def isNStraightHand(hand: list[int], groupSize: int) -> bool:
    if len(hand) % groupSize: return False
    counts = Counter(hand)
    for start in sorted(counts):  # process cards from smallest to largest
        need = counts[start]
        if need == 0: continue
        for card in range(start, start + groupSize):  # form need groups at once
            if counts[card] < need: return False
            counts[card] -= need
    return True  # all checks passed — return true`,
    },
  ],
  'merge-triplets-to-form-target-triplet': [
    {
      title: 'Way 3: Separate Best-Possible Max Tracker',
      complexity: 'Time O(n) · Space O(1)',
      code: `def mergeTriplets(triplets: list[list[int]], target: list[int]) -> bool:
    best = [0, 0, 0]  # best value achieved per coordinate from safe triplets
    for a, b, c in triplets:  # scan through each element one step at a time
        if a <= target[0] and b <= target[1] and c <= target[2]:  # safe triplet
            best[0] = max(best[0], a)
            best[1] = max(best[1], b)
            best[2] = max(best[2], c)
    return best == target`,
    },
  ],
  'partition-labels': [
    {
      title: 'Way 3: Merge Letter First/Last Intervals (Easy Interval View)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def partitionLabels(s: str) -> list[int]:
    bounds = {}  # char -> [first_index, last_index]
    for i, ch in enumerate(s):
        if ch not in bounds: bounds[ch] = [i, i]
        else: bounds[ch][1] = i
    res = []
    cur_start, cur_end = 0, 0
    for start, end in sorted(bounds.values()):
        if start > cur_end:  # no overlap -> close previous partition
            res.append(cur_end - cur_start + 1)
            cur_start, cur_end = start, end
        else: cur_end = max(cur_end, end)  # update best value seen so far
    res.append(cur_end - cur_start + 1)
    return res`,
    },
  ],
  'valid-parenthesis-string': [
    {
      title: 'Way 3: Top-Down @cache Open Count Check',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `from functools import cache

def checkValidString(s: str) -> bool:
    @cache
    def dfs(i: int, open_cnt: int) -> bool:
        if open_cnt < 0: return False  # more ")" than "(" so far
        if i == len(s): return open_cnt == 0
        if s[i] == "(": return dfs(i + 1, open_cnt + 1)
        if s[i] == ")": return dfs(i + 1, open_cnt - 1)
        # "*" can act as "(", ")", or ""
        return dfs(i + 1, open_cnt + 1) or dfs(i + 1, open_cnt - 1) or dfs(i + 1, open_cnt)

    return dfs(0, 0)  # return final computed answer`,
    },
  ],
  'insert-interval': [
    {
      title: 'Way 3: Collect Before, Merge Overlap, Append After (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    left, right = [], []
    s, e = newInterval
    for a, b in intervals:
        if b < s: left.append([a, b])       # strictly before newInterval
        elif a > e: right.append([a, b])    # strictly after newInterval
        else: s, e = min(s, a), max(e, b)   # overlaps -> widen [s, e]
    return left + [[s, e]] + right`,
    },
  ],
  'merge-intervals': [
    {
      title: 'Way 3: Sweep Line Event Counter (Works for Any Overlap)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort()  # sort intervals by start time
    merged = []
    cur_s, cur_e = intervals[0]
    for s, e in intervals[1:]:
        if s <= cur_e: cur_e = max(cur_e, e)  # overlap -> extend current end
        else: merged.append([cur_s, cur_e]); cur_s, cur_e = s, e
    merged.append([cur_s, cur_e])  # push final interval
    return merged`,
    },
  ],
  'non-overlapping-intervals': [
    {
      title: 'Way 3: Count Max Kept Intervals (Clear Activity Selection)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[1])  # sort by earliest end time
    kept = 1
    end = intervals[0][1]
    for s, e in intervals[1:]:
        if s >= end:  # non-overlapping -> greedily keep this interval
            kept += 1
            end = e
    return len(intervals) - kept  # removed = total - kept`,
    },
  ],
  'meeting-rooms': [
    {
      title: 'Way 3: Brute Force Overlap Check (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    for i in range(len(intervals)):  # scan through each element one step at a time
        for j in range(i + 1, len(intervals)):  # scan through each element one step at a time
            a_s, a_e = intervals[i]
            b_s, b_e = intervals[j]
            if a_s < b_e and b_s < a_e:  # two meetings overlap
                return False
    return True`,
    },
  ],
  'meeting-rooms-ii': [
    {
      title: 'Way 3: Timeline Event Sweep (Easiest Event Map)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import defaultdict

def minMeetingRooms(intervals: list[list[int]]) -> int:
    delta = defaultdict(int)  # time -> change in active meetings
    for s, e in intervals:
        delta[s] += 1  # meeting starts (+1 room)
        delta[e] -= 1  # meeting ends (-1 room)
    active = best = 0
    for t in sorted(delta):
        active += delta[t]
        best = max(best, active)
    return best`,
    },
  ],
  'minimum-interval-to-include-each-query': [
    {
      title: 'Way 3: Direct Scan Per Query (Easiest Brute Force)',
      complexity: 'Time O(n · q) · Space O(1)',
      code: `def minInterval(intervals: list[list[int]], queries: list[int]) -> list[int]:
    ans = []
    for q in queries:  # scan through each element one step at a time
        best = float("inf")
        for l, r in intervals:
            if l <= q <= r:  # query falls inside interval [l, r]
                best = min(best, r - l + 1)
        ans.append(-1 if best == float("inf") else best)
    return ans  # return final computed answer`,
    },
  ],
  'rotate-image': [
    {
      title: 'Way 3: Build New Rotated Matrix & Copy Back (Easiest)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def rotate(matrix: list[list[int]]) -> None:
    n = len(matrix)
    # Row r, Col c moves to Row c, Col (n - 1 - r) after 90° clockwise turn
    rotated = [[matrix[n - 1 - r][c] for r in range(n)] for c in range(n)]
    for r in range(n):
        matrix[r] = rotated[r]  # write rotated rows back in-place`,
    },
  ],
  'spiral-matrix': [
    {
      title: 'Way 3: Pop Top Row + Rotate Remaining Matrix Counter-Clockwise',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def spiralOrder(matrix: list[list[int]]) -> list[int]:
    res = []
    while matrix:  # repeat step until stopping condition is met
        res.extend(matrix.pop(0))  # peel off current top row left->right
        if matrix and matrix[0]:
            # Rotate remaining rows 90° counter-clockwise so next edge is on top
            matrix = [list(col) for col in zip(*matrix)][::-1]
    return res`,
    },
  ],
  'set-matrix-zeroes': [
    {
      title: 'Way 3: Record Zero Coordinates First (Simple Copy)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def setZeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0])
    zeros = [(r, c) for r in range(rows) for c in range(cols) if matrix[r][c] == 0]
    for zr, zc in zeros:  # zero entire row zr and column zc for each original 0
        for c in range(cols): matrix[zr][c] = 0  # scan through each element one step at a time
        for r in range(rows): matrix[r][zc] = 0`,
    },
  ],
  'happy-number': [
    {
      title: 'Way 3: Known Happy Cycle Math Stop (No Set)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def isHappy(n: int) -> bool:
    # Every unhappy number eventually enters the single cycle containing 4
    while n != 1 and n != 4:
        n = sum(int(d) ** 2 for d in str(n))  # replace n with sum of squared digits
    return n == 1`,
    },
  ],
  'plus-one': [
    {
      title: 'Way 3: Convert Digits to Int, Add 1, Convert Back (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def plusOne(digits: list[int]) -> list[int]:
    num = int("".join(str(d) for d in digits)) + 1  # join digits, add 1
    # Split resulting integer back into single-digit ints
    return [int(ch) for ch in str(num)]`,
    },
  ],
  'powx-n': [
    {
      title: 'Way 3: Recursive Fast Doubling',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `def myPow(x: float, n: int) -> float:
    if n < 0: return 1.0 / myPow(x, -n)  # negative exponent flips base
    if n == 0: return 1.0
    half = myPow(x, n // 2)              # compute x^(n//2) once
    return half * half * (x if n % 2 else 1.0)`,
    },
  ],
  'multiply-strings': [
    {
      title: 'Way 3: Manual String Digit Conversion (No Big-Int Cheat)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `def multiply(num1: str, num2: str) -> str:
    def parse(s: str) -> int:
        val = 0
        for ch in s: val = val * 10 + (ord(ch) - ord("0"))  # build integer digit by digit
        return val  # return final computed answer

    # Note: interviews prefer Way 1 grade-school array when arbitrary length matters
    return str(parse(num1) * parse(num2))`,
    },
  ],
  'detect-squares': [
    {
      title: 'Way 3: Plain Dict + Coordinate Lookup',
      complexity: 'Time O(n) count · Space O(n)',
      code: `from collections import defaultdict

class DetectSquares:
    def __init__(self):
        self.counts = defaultdict(int)  # (x, y) -> duplicate point frequency

    def add(self, point: list[int]) -> None:
        self.counts[(point[0], point[1])] += 1

    def count(self, point: list[int]) -> int:
        px, py = point
        total = 0
        # scan through each element one step at a time
        for (x, y), c in list(self.counts.items()):
            if abs(px - x) == abs(py - y) and px != x:  # valid diagonal corner
                total += c * self.counts.get((px, y), 0) * self.counts.get((x, py), 0)
        return total  # return final computed answer`,
    },
  ],
  'single-number': [
    {
      title: 'Way 3: Sort & Pair Check (No Bit Tricks Needed)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def singleNumber(nums: list[int]) -> int:
    nums.sort()  # pairs now sit next to each other
    for i in range(0, len(nums) - 1, 2):
        if nums[i] != nums[i + 1]:  # first unpaired item is the single number
            return nums[i]
    return nums[-1]                 # single number was the largest element`,
    },
  ],
  'number-of-1-bits': [
    {
      title: 'Way 3: Python Built-in n.bit_count() (Shortest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def hammingWeight(n: int) -> int:
    # Python 3.10+ int.bit_count() returns number of set 1-bits directly
    # Equivalent to bin(n).count("1")
    return n.bit_count()`,
    },
  ],
  'counting-bits': [
    {
      title: 'Way 3: Right-Shift DP dp[i] = dp[i >> 1] + (i & 1)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)
    for i in range(1, n + 1):  # scan through each element one step at a time
        # Drop lowest bit (i >> 1) which is already solved + add lowest bit (i & 1)
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`,
    },
  ],
  'reverse-bits': [
    {
      title: 'Way 3: 32-Bit String Reverse + int(..., 2) (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def reverseBits(n: int) -> int:
    bits = f"{n:032b}"        # format n as zero-padded 32-bit binary string
    reversed_bits = bits[::-1]  # reverse all 32 bit characters
    return int(reversed_bits, 2)`,
    },
  ],
  'missing-number': [
    {
      title: 'Way 3: Hash Set Membership (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def missingNumber(nums: list[int]) -> int:
    present = set(nums)  # O(1) lookup set of available numbers
    for i in range(len(nums) + 1):
        if i not in present:  # first missing index in 0..n
            return i
    return -1`,
    },
  ],
  'sum-of-two-integers': [
    {
      title: 'Way 3: Recursive Carry Propagation (32-Bit Mask)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def getSum(a: int, b: int) -> int:
    MASK = 0xFFFFFFFF  # keep 32-bit two's complement representation
    def add(x: int, y: int) -> int:
        if y == 0: return x
        return add((x ^ y) & MASK, ((x & y) << 1) & MASK)  # return final computed answer

    res = add(a & MASK, b & MASK)
    return res if res <= 0x7FFFFFFF else ~(res ^ MASK)  # restore Python negative sign`,
    },
  ],
  'reverse-integer': [
    {
      title: 'Way 3: Digit-by-Digit Modulo Loop (Standard Interview)',
      complexity: 'Time O(log x) · Space O(1)',
      code: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x:  # repeat step until stopping condition is met
        rev = rev * 10 + (x % 10)  # push last digit onto rev
        x //= 10
    rev *= sign
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0  # return final computed answer`,
    },
  ],
};
