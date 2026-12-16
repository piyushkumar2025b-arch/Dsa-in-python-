import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_3: Record<string, SolutionApproach[]> = {
  // ================= 1-D DYNAMIC PROGRAMMING (12) =================
  'climbing-stairs': [
    {
      title: 'Way 1: Two Variables DP (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def climbStairs(n: int) -> int:
    # Ways to reach step i = ways(i-1) + ways(i-2)
    one, two = 1, 1
    for _ in range(n - 1):
        one, two = one + two, one
    return one`,
    },
    {
      title: 'Way 2: Recursion + @cache (Easiest to Think Of)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def climbStairs(n: int) -> int:
    @cache
    def ways(step: int) -> int:
        if step <= 1:
            return 1
        return ways(step - 1) + ways(step - 2)  # 1-step or 2-step move

    return ways(n)`,
    },
  ],

  'min-cost-climbing-stairs': [
    {
      title: 'Way 1: Bottom-Up Cost DP (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def minCostClimbingStairs(cost: list[int]) -> int:
    # Work backward: pay cost[i] + cheaper of next 1 or 2 steps
    for i in range(len(cost) - 3, -1, -1):
        cost[i] += min(cost[i + 1], cost[i + 2])
    return min(cost[0], cost[1])`,
    },
    {
      title: 'Way 2: Forward Two-Variable DP (No Input Mutation)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def minCostClimbingStairs(cost: list[int]) -> int:
    prev2 = prev1 = 0  # min cost to reach i-2 and i-1
    for i in range(2, len(cost) + 1):
        cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2])
        prev2, prev1 = prev1, cur
    return prev1`,
    },
  ],

  'house-robber': [
    {
      title: 'Way 1: Two Variables DP (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def rob(nums: list[int]) -> int:
    rob1, rob2 = 0, 0  # best up to i-2, best up to i-1
    for n in nums:
        # Either rob current + i-2, or skip current
        rob1, rob2 = rob2, max(n + rob1, rob2)
    return rob2`,
    },
    {
      title: 'Way 2: DP Table (Easiest to Trace)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def rob(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]
    dp = [0] * len(nums)
    dp[0], dp[1] = nums[0], max(nums[0], nums[1])
    for i in range(2, len(nums)):
        dp[i] = max(dp[i - 1], nums[i] + dp[i - 2])  # skip or rob house i
    return dp[-1]`,
    },
  ],

  'house-robber-ii': [
    {
      title: 'Way 1: Split Circle Into Two Linear Passes (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def rob(nums: list[int]) -> int:
    def rob_linear(arr: list[int]) -> int:
        r1, r2 = 0, 0
        for n in arr:
            r1, r2 = r2, max(n + r1, r2)
        return r2

    if len(nums) == 1:
        return nums[0]
    # Break circle: skip first house OR skip last house
    return max(rob_linear(nums[1:]), rob_linear(nums[:-1]))`,
    },
    {
      title: 'Way 2: Memoized DFS With Two Ranges',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def rob(nums: list[int]) -> int:
    if len(nums) == 1: return nums[0]

    def solve(arr: list[int]) -> int:
        @cache
        def dfs(i: int) -> int:
            if i >= len(arr): return 0
            return max(arr[i] + dfs(i + 2), dfs(i + 1))  # rob i or skip to i+1
        return dfs(0)

    return max(solve(nums[1:]), solve(nums[:-1]))`,
    },
  ],

  'longest-palindromic-substring': [
    {
      title: 'Way 1: Expand Around Each Center (Optimal O(1) Space)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def longestPalindrome(s: str) -> str:
    best_l, best_r = 0, 0

    def expand(l: int, r: int) -> None:
        nonlocal best_l, best_r
        while l >= 0 and r < len(s) and s[l] == s[r]:
            if r - l > best_r - best_l:
                best_l, best_r = l, r
            l -= 1; r += 1

    for i in range(len(s)):
        expand(i, i)      # odd-length center
        expand(i, i + 1)  # even-length center
    return s[best_l : best_r + 1]`,
    },
    {
      title: 'Way 2: Check Slices Longest-First (Easiest)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def longestPalindrome(s: str) -> str:
    for length in range(len(s), 0, -1):
        for start in range(len(s) - length + 1):
            sub = s[start : start + length]
            if sub == sub[::-1]:  # first hit is guaranteed longest
                return sub
    return ""`,
    },
  ],

  'palindromic-substrings': [
    {
      title: 'Way 1: Expand Around Each Center (Optimal)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def countSubstrings(s: str) -> int:
    def count_from(l: int, r: int) -> int:
        cnt = 0
        while l >= 0 and r < len(s) and s[l] == s[r]:
            cnt += 1
            l -= 1; r += 1
        return cnt

    return sum(count_from(i, i) + count_from(i, i + 1) for i in range(len(s)))  # odd & even centers`,
    },
    {
      title: 'Way 2: Check Every Substring (Easiest)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def countSubstrings(s: str) -> int:
    count = 0
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            sub = s[i:j]
            if sub == sub[::-1]:  # count every palindromic slice
                count += 1
    return count`,
    },
  ],

  'decode-ways': [
    {
      title: 'Way 1: Space-Optimized Bottom-Up DP (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def numDecodings(s: str) -> int:
    nxt, nxt2 = 1, 0  # dp[i+1], dp[i+2]
    for i in range(len(s) - 1, -1, -1):
        if s[i] == "0":
            cur = 0  # "0" cannot start a valid letter
        else:
            cur = nxt  # 1-digit decode
            if i + 1 < len(s) and "10" <= s[i : i + 2] <= "26":
                cur += nxt2  # 2-digit decode
        nxt, nxt2 = cur, nxt
    return nxt`,
    },
    {
      title: 'Way 2: Top-Down Recursion + @cache (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def numDecodings(s: str) -> int:
    @cache
    def dfs(i: int) -> int:
        if i == len(s): return 1
        if s[i] == "0": return 0
        ways = dfs(i + 1)
        if i + 1 < len(s) and "10" <= s[i : i + 2] <= "26":  # valid 2-digit code
            ways += dfs(i + 2)
        return ways

    return dfs(0)`,
    },
  ],

  'coin-change': [
    {
      title: 'Way 1: Bottom-Up 1D DP (Optimal)',
      complexity: 'Time O(amount · len(coins)) · Space O(amount)',
      code: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0  # 0 coins needed to make amount 0

    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], 1 + dp[a - c])
    return dp[amount] if dp[amount] <= amount else -1`,
    },
    {
      title: 'Way 2: Shortest-Path BFS (Intuitive Minimum Steps)',
      complexity: 'Time O(amount · len(coins)) · Space O(amount)',
      code: `from collections import deque

def coinChange(coins: list[int], amount: int) -> int:
    if amount == 0: return 0
    seen = {0}
    q = deque([(0, 0)])  # (current_sum, coin_count)
    while q:
        cur, steps = q.popleft()
        for c in coins:
            nxt = cur + c
            if nxt == amount: return steps + 1
            if nxt < amount and nxt not in seen:
                seen.add(nxt)
                q.append((nxt, steps + 1))
    return -1`,
    },
  ],

  'maximum-product-subarray': [
    {
      title: 'Way 1: Track Running Max & Min (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProduct(nums: list[int]) -> int:
    best = nums[0]
    cur_max = cur_min = 1  # track min too because negative * negative = positive
    for n in nums:
        cand = (n, cur_max * n, cur_min * n)
        cur_max, cur_min = max(cand), min(cand)
        best = max(best, cur_max)
    return best`,
    },
    {
      title: 'Way 2: Prefix & Suffix Products (Simplest Logic)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProduct(nums: list[int]) -> int:
    best = nums[0]
    prefix = suffix = 0
    for i in range(len(nums)):
        prefix = (prefix or 1) * nums[i]         # reset to 1 after any 0
        suffix = (suffix or 1) * nums[-1 - i]
        best = max(best, prefix, suffix)
    return best`,
    },
  ],

  'word-break': [
    {
      title: 'Way 1: Bottom-Up DP (Optimal)',
      complexity: 'Time O(n · m · L) · Space O(n)',
      code: `def wordBreak(s: str, wordDict: list[str]) -> bool:
    dp = [False] * (len(s) + 1)
    dp[len(s)] = True  # empty suffix is valid

    for i in range(len(s) - 1, -1, -1):
        for w in wordDict:
            if i + len(w) <= len(s) and s[i : i + len(w)] == w and dp[i + len(w)]:
                dp[i] = True
                break
    return dp[0]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `from functools import cache

def wordBreak(s: str, wordDict: list[str]) -> bool:
    words = set(wordDict)

    @cache
    def can_break(i: int) -> bool:
        if i == len(s): return True
        return any(s[i:j] in words and can_break(j) for j in range(i + 1, len(s) + 1))  # try every valid prefix

    return can_break(0)`,
    },
  ],

  'longest-increasing-subsequence': [
    {
      title: 'Way 1: Patience Binary Search (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import bisect

def lengthOfLIS(nums: list[int]) -> int:
    tails = []  # tails[k] = smallest tail of increasing subseq of length k+1
    for n in nums:
        idx = bisect.bisect_left(tails, n)
        if idx == len(tails):
            tails.append(n)
        else:
            tails[idx] = n
    return len(tails)`,
    },
    {
      title: 'Way 2: Classic 1D DP (Easiest to Understand)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def lengthOfLIS(nums: list[int]) -> int:
    dp = [1] * len(nums)  # dp[i] = LIS ending at i
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)`,
    },
  ],

  'partition-equal-subset-sum': [
    {
      title: 'Way 1: Reachable Sums Set (Simplest & Clean)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2

    sums = {0}  # all subset sums reachable so far
    for n in nums:
        sums |= {s + n for s in sums if s + n <= target}
        if target in sums:
            return True
    return False`,
    },
    {
      title: 'Way 2: Boolean 1D DP Array',
      complexity: 'Time O(n · target) · Space O(target)',
      code: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2: return False
    target = total // 2
    dp = [True] + [False] * target
    for n in nums:
        for s in range(target, n - 1, -1):  # backward so each num used once
            dp[s] = dp[s] or dp[s - n]
    return dp[target]`,
    },
  ],

  // ================= 2-D DYNAMIC PROGRAMMING (11) =================
  'unique-paths': [
    {
      title: 'Way 1: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def uniquePaths(m: int, n: int) -> int:
    row = [1] * n  # top row has 1 way per cell
    for _ in range(m - 1):
        for c in range(1, n):
            row[c] += row[c - 1]  # ways from top + ways from left
    return row[-1]`,
    },
    {
      title: 'Way 2: Combinatorics One-Liner (math.comb)',
      complexity: 'Time O(min(m, n)) · Space O(1)',
      code: `import math

def uniquePaths(m: int, n: int) -> int:
    # Total moves = (m-1) downs + (n-1) rights -> choose where downs go
    return math.comb(m + n - 2, m - 1)`,
    },
  ],

  'longest-common-subsequence': [
    {
      title: 'Way 1: 2D DP Table (Optimal Bottom-Up)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if text1[i] == text2[j]:
                dp[i][j] = 1 + dp[i + 1][j + 1]  # match: take diagonal
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
    return dp[0][0]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def longestCommonSubsequence(text1: str, text2: str) -> int:
    @cache
    def lcs(i: int, j: int) -> int:
        if i == len(text1) or j == len(text2): return 0
        if text1[i] == text2[j]:
            return 1 + lcs(i + 1, j + 1)  # matching character
        return max(lcs(i + 1, j), lcs(i, j + 1))

    return lcs(0, 0)`,
    },
  ],

  'best-time-to-buy-and-sell-stock-with-cooldown': [
    {
      title: 'Way 1: Memoized Buy/Sell State Machine (Simplest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def maxProfit(prices: list[int]) -> int:
    @cache
    def dfs(i: int, buying: bool) -> int:
        if i >= len(prices):
            return 0
        cooldown = dfs(i + 1, buying)
        if buying:
            return max(-prices[i] + dfs(i + 1, False), cooldown)
        # Selling triggers 1-day cooldown -> jump to i + 2
        return max(prices[i] + dfs(i + 2, True), cooldown)

    return dfs(0, True)`,
    },
    {
      title: 'Way 2: O(1) Space State Variables',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProfit(prices: list[int]) -> int:
    hold, sold, rest = float("-inf"), 0, 0
    for p in prices:
        prev_sold = sold
        sold = hold + p             # sell today
        hold = max(hold, rest - p)  # keep holding or buy after rest
        rest = max(rest, prev_sold) # rest or enter cooldown
    return max(sold, rest)`,
    },
  ],

  'coin-change-ii': [
    {
      title: 'Way 1: 1D Combination DP (Optimal)',
      complexity: 'Time O(coins · amount) · Space O(amount)',
      code: `def change(amount: int, coins: list[int]) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1  # 1 way to make 0

    # Coins outer loop counts combinations (order doesn't matter)
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]
    return dp[amount]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(coins · amount) · Space O(coins · amount)',
      code: `from functools import cache

def change(amount: int, coins: list[int]) -> int:
    @cache
    def dfs(i: int, remain: int) -> int:
        if remain == 0: return 1
        if i == len(coins) or remain < 0: return 0
        # Use coin[i] again + skip coin[i]
        return dfs(i, remain - coins[i]) + dfs(i + 1, remain)

    return dfs(0, amount)`,
    },
  ],

  'target-sum': [
    {
      title: 'Way 1: Counter DP Map (Simplest)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `from collections import Counter

def findTargetSumWays(nums: list[int], target: int) -> int:
    dp = Counter({0: 1})  # sum -> number of ways
    for n in nums:
        nxt = Counter()
        for s, ways in dp.items():
            nxt[s + n] += ways
            nxt[s - n] += ways
        dp = nxt
    return dp[target]`,
    },
    {
      title: 'Way 2: Top-Down @cache DFS',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `from functools import cache

def findTargetSumWays(nums: list[int], target: int) -> int:
    @cache
    def dfs(i: int, cur: int) -> int:
        if i == len(nums):
            return 1 if cur == target else 0
        return dfs(i + 1, cur + nums[i]) + dfs(i + 1, cur - nums[i])  # branch + or -

    return dfs(0, 0)`,
    },
  ],

  'interleaving-string': [
    {
      title: 'Way 1: Top-Down @cache DFS (Simplest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def isInterleave(s1: str, s2: str, s3: str) -> bool:
    if len(s1) + len(s2) != len(s3):
        return False

    @cache
    def dfs(i: int, j: int) -> bool:
        if i == len(s1) and j == len(s2):
            return True
        k = i + j  # current target index in s3
        if i < len(s1) and s1[i] == s3[k] and dfs(i + 1, j): return True
        if j < len(s2) and s2[j] == s3[k] and dfs(i, j + 1): return True
        return False

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: Bottom-Up 1D DP',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def isInterleave(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3): return False
    dp = [False] * (n + 1)
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 and j == 0: dp[j] = True
            else:
                from_s1 = i > 0 and dp[j] and s1[i - 1] == s3[i + j - 1]  # take char from s1
                from_s2 = j > 0 and dp[j - 1] and s2[j - 1] == s3[i + j - 1]
                dp[j] = from_s1 or from_s2
    return dp[n]`,
    },
  ],

  'longest-increasing-path-in-a-matrix': [
    {
      title: 'Way 1: Memoized Grid DFS (Simplest & Optimal)',
      complexity: 'Time O(M · N) · Space O(M · N)',
      code: `from functools import cache

def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])

    @cache
    def dfs(r: int, c: int) -> int:
        best = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:  # strictly increasing step
                best = max(best, 1 + dfs(nr, nc))
        return best

    return max(dfs(r, c) for r in range(rows) for c in range(cols))`,
    },
    {
      title: 'Way 2: Sort Cells + Bottom-Up DP (No Recursion)',
      complexity: 'Time O(M·N log(M·N)) · Space O(M · N)',
      code: `def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    dp = [[1] * cols for _ in range(rows)]
    cells = sorted((matrix[r][c], r, c) for r in range(rows) for c in range(cols))
    for val, r, c in cells:  # process smaller values before larger neighbors
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > val:
                dp[nr][nc] = max(dp[nr][nc], dp[r][c] + 1)
    return max(max(row) for row in dp)`,
    },
  ],

  'distinct-subsequences': [
    {
      title: 'Way 1: Top-Down @cache DFS (Simplest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def numDistinct(s: str, t: str) -> int:
    @cache
    def dfs(i: int, j: int) -> int:
        if j == len(t): return 1  # matched full target
        if i == len(s): return 0
        ways = dfs(i + 1, j)  # skip s[i]
        if s[i] == t[j]:
            ways += dfs(i + 1, j + 1)  # match s[i] with t[j]
        return ways

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: 1D Rolling Array DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def numDistinct(s: str, t: str) -> int:
    dp = [1] + [0] * len(t)
    for ch in s:
        # Walk t backward so each s character counts once
        for j in range(len(t) - 1, -1, -1):
            if ch == t[j]:
                dp[j + 1] += dp[j]
    return dp[len(t)]`,
    },
  ],

  'edit-distance': [
    {
      title: 'Way 1: Top-Down @cache (Simplest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def minDistance(word1: str, word2: str) -> int:
    @cache
    def dfs(i: int, j: int) -> int:
        if i == len(word1): return len(word2) - j  # insert leftover
        if j == len(word2): return len(word1) - i  # delete leftover
        if word1[i] == word2[j]:
            return dfs(i + 1, j + 1)  # free match
        return 1 + min(dfs(i, j + 1), dfs(i + 1, j), dfs(i + 1, j + 1))

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: Bottom-Up 2D Table',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def minDistance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][n] = m - i
    for j in range(n + 1): dp[m][j] = n - j
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if word1[i] == word2[j]:
                dp[i][j] = dp[i + 1][j + 1]
            else:
                dp[i][j] = 1 + min(dp[i][j + 1], dp[i + 1][j], dp[i + 1][j + 1])  # insert, delete, replace
    return dp[0][0]`,
    },
  ],

  'burst-balloons': [
    {
      title: 'Way 1: Top-Down Interval DP @cache (Simplest)',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `from functools import cache

def maxCoins(nums: list[int]) -> int:
    nums = [1] + nums + [1]  # pad virtual boundaries

    @cache
    def dfs(l: int, r: int) -> int:
        if l > r: return 0
        best = 0
        # Choose which balloon i bursts LAST in [l..r]
        for i in range(l, r + 1):
            coins = nums[l - 1] * nums[i] * nums[r + 1]
            best = max(best, coins + dfs(l, i - 1) + dfs(i + 1, r))
        return best

    return dfs(1, len(nums) - 2)`,
    },
    {
      title: 'Way 2: Iterative Interval Table DP',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `def maxCoins(nums: list[int]) -> int:
    nums = [1] + nums + [1]
    n = len(nums)
    dp = [[0] * n for _ in range(n)]
    for length in range(1, n - 1):
        for l in range(1, n - length):
            r = l + length - 1
            for i in range(l, r + 1):
                coins = nums[l - 1] * nums[i] * nums[r + 1]  # i bursts last in [l..r]
                dp[l][r] = max(dp[l][r], coins + dp[l][i - 1] + dp[i + 1][r])
    return dp[1][n - 2]`,
    },
  ],

  'regular-expression-matching': [
    {
      title: 'Way 1: Top-Down @cache DFS (Simplest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def isMatch(s: str, p: str) -> bool:
    @cache
    def dfs(i: int, j: int) -> bool:
        if j == len(p): return i == len(s)
        match = i < len(s) and (s[i] == p[j] or p[j] == ".")
        if j + 1 < len(p) and p[j + 1] == "*":
            # Skip "x*" (0 uses) OR consume 1 matching char
            return dfs(i, j + 2) or (match and dfs(i + 1, j))
        return match and dfs(i + 1, j + 1)

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: Bottom-Up 2D DP Table',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def isMatch(s: str, p: str) -> bool:
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[m][n] = True
    for i in range(m, -1, -1):
        for j in range(n - 1, -1, -1):
            match = i < m and p[j] in (s[i], ".")
            if j + 1 < n and p[j + 1] == "*":
                dp[i][j] = dp[i][j + 2] or (match and dp[i + 1][j])  # 0 or more of p[j]
            else:
                dp[i][j] = match and dp[i + 1][j + 1]
    return dp[0][0]`,
    },
  ],

  // ================= GREEDY (8) =================
  'maximum-subarray': [
    {
      title: 'Way 1: Kadane Algorithm (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxSubArray(nums: list[int]) -> int:
    best = nums[0]
    cur = 0
    for n in nums:
        cur = max(n, cur + n)  # restart at n if running sum drops below 0
        best = max(best, cur)
    return best`,
    },
    {
      title: 'Way 2: Prefix Sum - Min Prefix So Far',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxSubArray(nums: list[int]) -> int:
    best = nums[0]
    prefix = min_prefix = 0
    for n in nums:
        prefix += n
        best = max(best, prefix - min_prefix)  # best subarray ending here
        min_prefix = min(min_prefix, prefix)
    return best`,
    },
  ],

  'jump-game': [
    {
      title: 'Way 1: Backward Goal Pull (Simplest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canJump(nums: list[int]) -> bool:
    goal = len(nums) - 1
    for i in range(len(nums) - 2, -1, -1):
        if i + nums[i] >= goal:  # i can reach current goal
            goal = i
    return goal == 0`,
    },
    {
      title: 'Way 2: Forward Farthest Reach',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canJump(nums: list[int]) -> bool:
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stranded before index i
        farthest = max(farthest, i + jump)
    return True`,
    },
  ],

  'jump-game-ii': [
    {
      title: 'Way 1: Greedy Level BFS Windows (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def jump(nums: list[int]) -> int:
    jumps = 0
    l = r = 0  # reachable range with current jump count
    while r < len(nums) - 1:
        farthest = max(i + nums[i] for i in range(l, r + 1))
        l, r = r + 1, farthest
        jumps += 1
    return jumps`,
    },
    {
      title: 'Way 2: Single-Loop Greedy Boundary',
      complexity: 'Time O(n) · Space O(1)',
      code: `def jump(nums: list[int]) -> int:
    jumps = end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == end:  # reached edge of current jump -> take next jump
            jumps += 1
            end = farthest
    return jumps`,
    },
  ],

  'gas-station': [
    {
      title: 'Way 1: Single-Pass Greedy Reset (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    if sum(gas) < sum(cost):
        return -1  # total fuel isn't enough for full loop
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:  # cannot reach i+1 from start -> restart at i+1
            tank = 0
            start = i + 1
    return start`,
    },
    {
      title: 'Way 2: Lowest Cumulative Surplus (Valley Point)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    total = min_tank = 0
    start = 0
    for i in range(len(gas)):
        total += gas[i] - cost[i]
        if total < min_tank:  # start right after the deepest fuel deficit
            min_tank = total
            start = (i + 1) % len(gas)
    return start if total >= 0 else -1`,
    },
  ],

  'hand-of-straights': [
    {
      title: 'Way 1: Sorted Counter Greedy (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import Counter

def isNStraightHand(hand: list[int], groupSize: int) -> bool:
    if len(hand) % groupSize != 0:
        return False
    counts = Counter(hand)
    for card in sorted(counts):
        need = counts[card]
        if need > 0:  # smallest card must open 'need' straights
            for nxt in range(card, card + groupSize):
                if counts[nxt] < need: return False
                counts[nxt] -= need
    return True`,
    },
    {
      title: 'Way 2: One-by-One Counter Loop (Easiest)',
      complexity: 'Time O(n · groupSize) · Space O(n)',
      code: `from collections import Counter

def isNStraightHand(hand: list[int], groupSize: int) -> bool:
    if len(hand) % groupSize: return False
    counts = Counter(hand)
    for card in sorted(hand):
        if counts[card] == 0: continue
        for nxt in range(card, card + groupSize):
            if counts[nxt] == 0: return False  # missing consecutive card
            counts[nxt] -= 1
    return True`,
    },
  ],

  'merge-triplets-to-form-target-triplet': [
    {
      title: 'Way 1: Filter Non-Overshooting Triplets (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def mergeTriplets(triplets: list[list[int]], target: list[int]) -> bool:
    matched = set()
    for a, b, c in triplets:
        if a > target[0] or b > target[1] or c > target[2]:
            continue  # merging this would overshoot target
        if a == target[0]: matched.add(0)
        if b == target[1]: matched.add(1)
        if c == target[2]: matched.add(2)
    return len(matched) == 3`,
    },
    {
      title: 'Way 2: Take Element-Wise Max of Safe Triplets',
      complexity: 'Time O(n) · Space O(1)',
      code: `def mergeTriplets(triplets: list[list[int]], target: list[int]) -> bool:
    best = [0, 0, 0]
    for a, b, c in triplets:
        if a <= target[0] and b <= target[1] and c <= target[2]:  # safe triplet
            best = [max(best[0], a), max(best[1], b), max(best[2], c)]
    return best == target`,
    },
  ],

  'partition-labels': [
    {
      title: 'Way 1: Last-Occurrence Greedy Cut (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def partitionLabels(s: str) -> list[int]:
    last = {ch: i for i, ch in enumerate(s)}  # furthest index of each char
    res = []
    size = end = 0
    for i, ch in enumerate(s):
        size += 1
        end = max(end, last[ch])
        if i == end:  # all characters seen so far finish here
            res.append(size)
            size = 0
    return res`,
    },
    {
      title: 'Way 2: Merge First/Last Char Intervals',
      complexity: 'Time O(n) · Space O(1)',
      code: `def partitionLabels(s: str) -> list[int]:
    spans = {}
    for i, ch in enumerate(s):
        if ch not in spans: spans[ch] = [i, i]
        else: spans[ch][1] = i
    res = []
    cur_start, cur_end = 0, 0
    for start, end in spans.values():
        if start > cur_end:  # disjoint span starts a new partition
            res.append(cur_end - cur_start + 1)
            cur_start, cur_end = start, end
        else:
            cur_end = max(cur_end, end)
    res.append(cur_end - cur_start + 1)
    return res`,
    },
  ],

  'valid-parenthesis-string': [
    {
      title: 'Way 1: Min/Max Open Count Range (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def checkValidString(s: str) -> bool:
    low = high = 0  # possible min and max open "(" count
    for ch in s:
        if ch == "(": low += 1; high += 1
        elif ch == ")": low -= 1; high -= 1
        else: low -= 1; high += 1  # "*" can act as ")", empty, or "("
        if high < 0: return False  # unmatched ")"
        low = max(low, 0)          # clamp minimum open count at 0
    return low == 0`,
    },
    {
      title: 'Way 2: Two Stacks (Open Indices + Star Indices)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def checkValidString(s: str) -> bool:
    opens, stars = [], []
    for i, ch in enumerate(s):
        if ch == "(": opens.append(i)
        elif ch == "*": stars.append(i)
        elif opens: opens.pop()
        elif stars: stars.pop()
        else: return False
    while opens and stars:
        if opens[-1] > stars[-1]: return False  # "*" appears before "("
        opens.pop(); stars.pop()
    return not opens`,
    },
  ],

  // ================= INTERVALS (6) =================
  'insert-interval': [
    {
      title: 'Way 1: One-Pass Split & Merge (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    res = []
    for i, (s, e) in enumerate(intervals):
        if newInterval[1] < s:  # strictly before current interval
            res.append(newInterval)
            return res + intervals[i:]
        elif newInterval[0] > e:  # strictly after current interval
            res.append([s, e])
        else:  # overlapping -> expand newInterval
            newInterval = [min(newInterval[0], s), max(newInterval[1], e)]
    res.append(newInterval)
    return res`,
    },
    {
      title: 'Way 2: Append & Reuse Merge Intervals (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    intervals = sorted(intervals + [newInterval], key=lambda iv: iv[0])
    res = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)  # merge overlap
        else: res.append([s, e])
    return res`,
    },
  ],

  'merge-intervals': [
    {
      title: 'Way 1: Sort by Start & Merge (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda iv: iv[0])
    res = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]:  # overlaps last interval
            res[-1][1] = max(res[-1][1], e)
        else:
            res.append([s, e])
    return res`,
    },
    {
      title: 'Way 2: Sweep Line Counter',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    events = []
    for s, e in intervals:
        events.append((s, -1))  # start before end at same coordinate
        events.append((e, 1))
    events.sort()
    res, active, start = [], 0, 0
    for pos, delta in events:
        if active == 0: start = pos
        active -= delta
        if active == 0: res.append([start, pos])
    return res`,
    },
  ],

  'non-overlapping-intervals': [
    {
      title: 'Way 1: Greedy Keep Earliest End (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[0])
    removals = 0
    prev_end = intervals[0][1]
    for s, e in intervals[1:]:
        if s < prev_end:  # overlap -> drop the one extending further right
            removals += 1
            prev_end = min(prev_end, e)
        else:
            prev_end = e
    return removals`,
    },
    {
      title: 'Way 2: Sort by End Time (Classic Activity Selection)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[1])  # earliest finish first
    kept = 0
    end = float("-inf")
    for s, e in intervals:
        if s >= end:
            kept += 1
            end = e
    return len(intervals) - kept`,
    },
  ],

  'meeting-rooms': [
    {
      title: 'Way 1: Sort & Check Adjacent Overlap (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    intervals.sort(key=lambda iv: iv[0])
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            return False  # overlaps previous meeting
    return True`,
    },
    {
      title: 'Way 2: Pairwise Brute Force Check (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    for i in range(len(intervals)):
        for j in range(i + 1, len(intervals)):
            # Two intervals [s1, e1) and [s2, e2) overlap if max starts < min ends
            if max(intervals[i][0], intervals[j][0]) < min(intervals[i][1], intervals[j][1]):
                return False
    return True`,
    },
  ],

  'meeting-rooms-ii': [
    {
      title: 'Way 1: Sorted Start & End Two Pointers (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def minMeetingRooms(intervals: list[list[int]]) -> int:
    starts = sorted(iv[0] for iv in intervals)
    ends = sorted(iv[1] for iv in intervals)
    rooms = best = s = e = 0
    while s < len(starts):
        if starts[s] < ends[e]:
            rooms += 1; s += 1  # need a new room
        else:
            rooms -= 1; e += 1  # meeting ended -> free room
        best = max(best, rooms)
    return best`,
    },
    {
      title: 'Way 2: Min-Heap of Active End Times',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def minMeetingRooms(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[0])
    heap = []  # end times of meetings currently in rooms
    for s, e in intervals:
        if heap and heap[0] <= s:
            heapq.heappop(heap)  # reuse earliest ending room
        heapq.heappush(heap, e)
    return len(heap)`,
    },
  ],

  'minimum-interval-to-include-each-query': [
    {
      title: 'Way 1: Offline Sort + Min-Heap (Optimal)',
      complexity: 'Time O((n + q) log n) · Space O(n + q)',
      code: `import heapq

def minInterval(intervals: list[list[int]], queries: list[int]) -> list[int]:
    intervals.sort()
    ans = {}
    heap = []  # (interval_size, interval_end)
    i = 0

    for q in sorted(queries):
        while i < len(intervals) and intervals[i][0] <= q:
            l, r = intervals[i]
            heapq.heappush(heap, (r - l + 1, r))
            i += 1
        while heap and heap[0][1] < q:
            heapq.heappop(heap)  # remove intervals ending before q
        ans[q] = heap[0][0] if heap else -1

    return [ans[q] for q in queries]`,
    },
    {
      title: 'Way 2: Direct Scan Per Query (Easiest)',
      complexity: 'Time O(n · q) · Space O(1)',
      code: `def minInterval(intervals: list[list[int]], queries: list[int]) -> list[int]:
    res = []
    for q in queries:
        best = min((r - l + 1 for l, r in intervals if l <= q <= r), default=-1)  # smallest covering interval
        res.append(best)
    return res`,
    },
  ],

  // ================= MATH & GEOMETRY (8) =================
  'rotate-image': [
    {
      title: 'Way 1: Transpose + Reverse Rows (Simplest & Optimal)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def rotate(matrix: list[list[int]]) -> None:
    n = len(matrix)
    # 1. Transpose across main diagonal
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    # 2. Reverse each row
    for row in matrix:
        row.reverse()`,
    },
    {
      title: 'Way 2: Python zip(*matrix[::-1]) Copy',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def rotate(matrix: list[list[int]]) -> None:
    # Reverse rows vertically, then zip columns into new rows
    matrix[:] = [list(col) for col in zip(*matrix[::-1])]`,
    },
  ],

  'spiral-matrix': [
    {
      title: 'Way 1: Four Shrinking Boundaries (Optimal)',
      complexity: 'Time O(m · n) · Space O(1)',
      code: `def spiralOrder(matrix: list[list[int]]) -> list[int]:
    res = []
    top, bottom = 0, len(matrix)
    left, right = 0, len(matrix[0])
    while left < right and top < bottom:
        for c in range(left, right): res.append(matrix[top][c])
        top += 1
        for r in range(top, bottom): res.append(matrix[r][right - 1])
        right -= 1
        if not (left < right and top < bottom): break  # stop before double-scanning single row/col
        for c in range(right - 1, left - 1, -1): res.append(matrix[bottom - 1][c])
        bottom -= 1
        for r in range(bottom - 1, top - 1, -1): res.append(matrix[r][left])
        left += 1
    return res`,
    },
    {
      title: 'Way 2: Pop Top Row & Rotate Remaining Grid (Shortest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def spiralOrder(matrix: list[list[int]]) -> list[int]:
    res = []
    while matrix:
        res += matrix.pop(0)  # take top row
        # Rotate remaining matrix 90 degrees counter-clockwise
        matrix = [list(row) for row in zip(*matrix)][::-1]
    return res`,
    },
  ],

  'set-matrix-zeroes': [
    {
      title: 'Way 1: Zero Row & Column Sets (Easiest)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `def setZeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0])
    # Collect row and column indices that contain at least one 0
    zero_rows = {r for r in range(rows) for c in range(cols) if matrix[r][c] == 0}
    zero_cols = {c for r in range(rows) for c in range(cols) if matrix[r][c] == 0}

    for r in range(rows):
        for c in range(cols):
            if r in zero_rows or c in zero_cols:
                matrix[r][c] = 0`,
    },
    {
      title: 'Way 2: In-Place First Row/Col Markers (Optimal O(1) Space)',
      complexity: 'Time O(m · n) · Space O(1)',
      code: `def setZeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0])
    row0_zero = any(matrix[0][c] == 0 for c in range(cols))
    for r in range(1, rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0  # use first row/col as zero flags
    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if matrix[0][0] == 0:
        for r in range(rows): matrix[r][0] = 0
    if row0_zero:
        for c in range(cols): matrix[0][c] = 0`,
    },
  ],

  'happy-number': [
    {
      title: 'Way 1: Hash Set Cycle Detection (Easiest)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `def isHappy(n: int) -> bool:
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))  # sum of squared digits
    return n == 1`,
    },
    {
      title: 'Way 2: Fast/Slow Cycle Detection (O(1) Space)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def isHappy(n: int) -> bool:
    def next_num(x: int) -> int:
        total = 0
        while x:
            x, d = divmod(x, 10)
            total += d * d
        return total

    slow, fast = n, next_num(n)
    while fast != 1 and slow != fast:  # Floyd cycle detection
        slow = next_num(slow)
        fast = next_num(next_num(fast))
    return fast == 1`,
    },
  ],

  'plus-one': [
    {
      title: 'Way 1: Right-to-Left Carry Loop (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def plusOne(digits: list[int]) -> list[int]:
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0  # carry spills left
    return [1] + digits`,
    },
    {
      title: 'Way 2: Join to Int + Add 1 (Easiest Python)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def plusOne(digits: list[int]) -> list[int]:
    num = int("".join(str(d) for d in digits)) + 1  # join digits, add 1
    return [int(ch) for ch in str(num)]`,
    },
  ],

  'powx-n': [
    {
      title: 'Way 1: Recursive Binary Exponentiation (Optimal)',
      complexity: 'Time O(log |n|) · Space O(log |n|)',
      code: `def myPow(x: float, n: int) -> float:
    def fast_pow(base: float, exp: int) -> float:
        if exp == 0: return 1.0
        half = fast_pow(base, exp // 2)  # compute half power once
        return half * half * (base if exp % 2 else 1)

    res = fast_pow(x, abs(n))
    return res if n >= 0 else 1 / res`,
    },
    {
      title: 'Way 2: Iterative Binary Exponentiation (O(1) Space)',
      complexity: 'Time O(log |n|) · Space O(1)',
      code: `def myPow(x: float, n: int) -> float:
    if n < 0:
        x, n = 1 / x, -n
    res = 1.0
    while n:
        if n % 2: res *= x  # multiply into result when lowest bit is 1
        x *= x
        n //= 2
    return res`,
    },
  ],

  'multiply-strings': [
    {
      title: 'Way 1: Grade-School Digit Array (Optimal)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `def multiply(num1: str, num2: str) -> str:
    if "0" in (num1, num2):
        return "0"
    res = [0] * (len(num1) + len(num2))
    n1, n2 = num1[::-1], num2[::-1]
    for i in range(len(n1)):
        for j in range(len(n2)):
            res[i + j] += int(n1[i]) * int(n2[j])
            res[i + j + 1] += res[i + j] // 10  # carry
            res[i + j] %= 10
    while res[-1] == 0: res.pop()
    return "".join(str(d) for d in res[::-1])`,
    },
    {
      title: 'Way 2: Manual ASCII Digit Parsing',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def multiply(num1: str, num2: str) -> str:
    # Convert string digits to integers without calling int(num1) directly
    def to_int(s: str) -> int:
        val = 0
        for ch in s:
            val = val * 10 + (ord(ch) - ord("0"))
        return val

    return str(to_int(num1) * to_int(num2))`,
    },
  ],

  'detect-squares': [
    {
      title: 'Way 1: Diagonal Point Counter Lookup (Optimal)',
      complexity: 'Time O(N) count · Space O(N)',
      code: `from collections import defaultdict

class DetectSquares:
    def __init__(self):
        self.counts = defaultdict(int)

    def add(self, point: list[int]) -> None:
        self.counts[tuple(point)] += 1

    def count(self, point: list[int]) -> int:
        qx, qy = point
        total = 0
        for (px, py), freq in list(self.counts.items()):
            # Diagonal corner has equal non-zero |dx| == |dy|
            if abs(px - qx) == abs(py - qy) and px != qx:
                total += freq * self.counts[(qx, py)] * self.counts[(px, qy)]
        return total`,
    },
    {
      title: 'Way 2: Index Points by X-Coordinate',
      complexity: 'Time O(pts with same x) count · Space O(N)',
      code: `from collections import defaultdict

class DetectSquares:
    def __init__(self):
        self.counts = defaultdict(int)
        self.by_x = defaultdict(set)

    def add(self, point: list[int]) -> None:
        x, y = point
        self.counts[(x, y)] += 1
        self.by_x[x].add(y)

    def count(self, point: list[int]) -> int:
        qx, qy = point
        total = 0
        for py in self.by_x[qx]:
            side = abs(py - qy)
            if side == 0: continue
            for px in (qx - side, qx + side):  # check left and right square columns
                total += self.counts[(qx, py)] * self.counts[(px, qy)] * self.counts[(px, py)]
        return total`,
    },
  ],

  // ================= BIT MANIPULATION (7) =================
  'single-number': [
    {
      title: 'Way 1: XOR Cancellation (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def singleNumber(nums: list[int]) -> int:
    ans = 0
    for n in nums:
        ans ^= n  # matching pairs cancel out (x ^ x = 0)
    return ans`,
    },
    {
      title: 'Way 2: Math 2 * sum(set) - sum(nums) (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def singleNumber(nums: list[int]) -> int:
    # Twice the unique sum minus actual sum leaves the single number
    return 2 * sum(set(nums)) - sum(nums)`,
    },
  ],

  'number-of-1-bits': [
    {
      title: 'Way 1: Brian Kernighan Bit Clear (Optimal)',
      complexity: 'Time O(set bits) · Space O(1)',
      code: `def hammingWeight(n: int) -> int:
    count = 0
    while n:
        n &= n - 1  # clears the lowest 1-bit
        count += 1
    return count`,
    },
    {
      title: 'Way 2: Python bin(n).count("1") (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def hammingWeight(n: int) -> int:
    # Built-in binary string conversion counts '1' bits directly
    return bin(n).count("1")`,
    },
  ],

  'counting-bits': [
    {
      title: 'Way 1: DP Bit Shift (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        # Bits in i = bits in (i // 2) + lowest bit
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`,
    },
    {
      title: 'Way 2: Python int.bit_count() (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def countBits(n: int) -> list[int]:
    # Python 3.10+ built-in bit_count() per integer
    return [i.bit_count() for i in range(n + 1)]`,
    },
  ],

  'reverse-bits': [
    {
      title: 'Way 1: 32-Bit Mirror Shift (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def reverseBits(n: int) -> int:
    res = 0
    for i in range(32):
        bit = (n >> i) & 1       # read bit at position i
        res |= bit << (31 - i)   # write to mirrored position
    return res`,
    },
    {
      title: 'Way 2: Binary String Padding & Reverse (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def reverseBits(n: int) -> int:
    # Pad to 32-bit binary string, reverse it, and parse base 2
    return int(f"{n:032b}"[::-1], 2)`,
    },
  ],

  'missing-number': [
    {
      title: 'Way 1: Gauss Sum Formula (Optimal & Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def missingNumber(nums: list[int]) -> int:
    n = len(nums)
    # Expected sum of 0..n minus actual sum
    return n * (n + 1) // 2 - sum(nums)`,
    },
    {
      title: 'Way 2: XOR All Indices and Values',
      complexity: 'Time O(n) · Space O(1)',
      code: `def missingNumber(nums: list[int]) -> int:
    ans = len(nums)
    for i, val in enumerate(nums):
        ans ^= i ^ val  # every present index and value cancels out
    return ans`,
    },
  ],

  'sum-of-two-integers': [
    {
      title: 'Way 1: Bitwise XOR + Carry With 32-Bit Mask (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def getSum(a: int, b: int) -> int:
    mask = 0xFFFFFFFF  # clamp Python arbitrary ints to 32 bits
    while (b & mask) > 0:
        carry = (a & b) << 1
        a = a ^ b
        b = carry
    return a & mask if b > 0 else a`,
    },
    {
      title: 'Way 2: Iterative Mask Normalization (Clean 32-Bit Sign Fix)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def getSum(a: int, b: int) -> int:
    mask = 0xFFFFFFFF
    while b:
        a, b = (a ^ b) & mask, ((a & b) << 1) & mask
    # Convert 32-bit unsigned value back to signed Python int if MSB is set
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)`,
    },
  ],

  'reverse-integer': [
    {
      title: 'Way 1: String Slice Reverse + 32-Bit Check (Simplest)',
      complexity: 'Time O(log |x|) · Space O(1)',
      code: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1
    rev = int(str(abs(x))[::-1]) * sign
    # Return 0 on signed 32-bit overflow
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0`,
    },
    {
      title: 'Way 2: Pure Math Digit Pop (No String Conversion)',
      complexity: 'Time O(log |x|) · Space O(1)',
      code: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)
    rev = 0
    while x:
        rev = rev * 10 + (x % 10)  # pop last digit onto reversed integer
        x //= 10
    rev *= sign
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0`,
    },
  ],
};
