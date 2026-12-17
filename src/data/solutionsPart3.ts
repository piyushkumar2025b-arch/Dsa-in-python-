import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_PART_3: Record<string, SolutionApproach[]> = {
  // ================= 1-D DYNAMIC PROGRAMMING (12) =================
  'climbing-stairs': [
    {
      title: 'Way 1: Two Variables DP (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def climbStairs(n: int) -> int:
    # Ways to reach step i = ways(i - 1) + ways(i - 2) (Fibonacci)
    one, two = 1, 1  # base cases for steps 0 and 1
    for _ in range(n - 1):
        one, two = one + two, one  # slide window forward one step
    return one`,
    },
    {
      title: 'Way 2: Recursion + @cache (Easiest to Think Of)',
      complexity: 'Time O(n) · Space O(n)',
      code: `from functools import cache

def climbStairs(n: int) -> int:
    @cache  # memoize each step so subproblems compute once
    def ways(step: int) -> int:
        if step <= 1:  # base case: 1 way at step 0 or step 1
            return 1
        return ways(step - 1) + ways(step - 2)  # take 1 step or 2 steps

    return ways(n)`,
    },
  ],

  'min-cost-climbing-stairs': [
    {
      title: 'Way 1: Bottom-Up Cost DP (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def minCostClimbingStairs(cost: list[int]) -> int:
    # Work backward from top: add cheaper of next 1-step or 2-step cost
    for i in range(len(cost) - 3, -1, -1):
        cost[i] += min(cost[i + 1], cost[i + 2])
    # You may start at either index 0 or index 1
    return min(cost[0], cost[1])`,
    },
    {
      title: 'Way 2: Forward Two-Variable DP (No Input Mutation)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def minCostClimbingStairs(cost: list[int]) -> int:
    prev2 = prev1 = 0  # min cost to reach i-2 and i-1 (free starts at 0, 1)
    for i in range(2, len(cost) + 1):
        # Reach step i from i-1 (pay cost[i-1]) or i-2 (pay cost[i-2])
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
    rob1, rob2 = 0, 0  # best loot up to i-2, and best up to i-1
    for n in nums:
        # Choice: rob house i (n + rob1) OR skip house i (keep rob2)
        rob1, rob2 = rob2, max(n + rob1, rob2)
    return rob2`,
    },
    {
      title: 'Way 2: DP Table (Easiest to Trace)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def rob(nums: list[int]) -> int:
    if len(nums) == 1:  # single house -> rob it directly
        return nums[0]
    dp = [0] * len(nums)  # dp[i] = max loot from houses 0..i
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
        for n in arr:  # standard linear house robber recurrence
            r1, r2 = r2, max(n + r1, r2)
        return r2

    if len(nums) == 1:  # single house -> can always rob it
        return nums[0]
    # House 0 and house -1 are neighbors, so take best of excluding either one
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
            if i >= len(arr): return 0  # past end of linear slice
            return max(arr[i] + dfs(i + 2), dfs(i + 1))  # rob or skip
        return dfs(0)

    # Compare robbing without first house vs without last house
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
            if r - l > best_r - best_l:  # record longer palindrome bounds
                best_l, best_r = l, r
            l -= 1; r += 1

    for i in range(len(s)):
        expand(i, i)      # odd-length palindrome centered at i
        expand(i, i + 1)  # even-length palindrome centered between i, i+1
    return s[best_l : best_r + 1]`,
    },
    {
      title: 'Way 2: Check Slices Longest-First (Easiest)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def longestPalindrome(s: str) -> str:
    # Test lengths from largest down to 1 so first palindrome wins
    for length in range(len(s), 0, -1):
        for start in range(len(s) - length + 1):
            sub = s[start : start + length]
            if sub == sub[::-1]:  # palindrome check via reverse slice
                return sub
    return ""  # fallback for empty input`,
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
            cnt += 1      # every valid outward step is a new palindrome
            l -= 1; r += 1  # expand one char outward on both sides
        return cnt

    # Sum odd centers (i, i) and even centers (i, i + 1) for every i
    return sum(count_from(i, i) + count_from(i, i + 1) for i in range(len(s)))`,
    },
    {
      title: 'Way 2: Check Every Substring (Easiest)',
      complexity: 'Time O(n³) · Space O(n)',
      code: `def countSubstrings(s: str) -> int:
    count = 0
    for i in range(len(s)):  # try every starting index i
        for j in range(i + 1, len(s) + 1):
            sub = s[i:j]          # extract candidate substring s[i..j-1]
            if sub == sub[::-1]:  # increment whenever slice reads same backward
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
            cur = 0   # leading "0" cannot decode to any letter
        else:
            cur = nxt # 1-digit decode ("1".."9")
            if i + 1 < len(s) and "10" <= s[i : i + 2] <= "26":
                cur += nxt2  # also add 2-digit decode ("10".."26")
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
        if i == len(s): return 1   # reached end -> 1 valid decoding
        if s[i] == "0": return 0   # "0" cannot start a letter code
        ways = dfs(i + 1)          # take 1 digit
        if i + 1 < len(s) and "10" <= s[i : i + 2] <= "26":
            ways += dfs(i + 2)     # take 2 digits if in "10".."26"
        return ways

    return dfs(0)`,
    },
  ],

  'coin-change': [
    {
      title: 'Way 1: Bottom-Up 1D DP (Optimal)',
      complexity: 'Time O(amount · len(coins)) · Space O(amount)',
      code: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [amount + 1] * (amount + 1)  # amount + 1 acts as infinity sentinel
    dp[0] = 0                         # 0 coins needed to sum to 0

    for a in range(1, amount + 1):    # solve every sub-amount bottom-up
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
    q = deque([(0, 0)])  # (current_sum, coins_used)
    while q:
        cur, steps = q.popleft()
        for c in coins:
            nxt = cur + c
            if nxt == amount: return steps + 1  # first reach = fewest coins
            if nxt < amount and nxt not in seen:
                seen.add(nxt)                   # avoid revisiting same sum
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
    # Track both max and min because negative * negative flips to large positive
    cur_max = cur_min = 1
    for n in nums:
        cand = (n, cur_max * n, cur_min * n)  # start fresh or extend max/min
        cur_max, cur_min = max(cand), min(cand)
        best = max(best, cur_max)  # update global best product
    return best`,
    },
    {
      title: 'Way 2: Prefix & Suffix Products (Simplest Logic)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxProduct(nums: list[int]) -> int:
    best = nums[0]
    prefix = suffix = 0
    for i in range(len(nums)):
        prefix = (prefix or 1) * nums[i]       # restart at 1 if hit 0
        suffix = (suffix or 1) * nums[-1 - i]  # scan from right end too
        best = max(best, prefix, suffix)       # best contiguous subarray
    return best`,
    },
  ],

  'word-break': [
    {
      title: 'Way 1: Bottom-Up DP (Optimal)',
      complexity: 'Time O(n · m · L) · Space O(n)',
      code: `def wordBreak(s: str, wordDict: list[str]) -> bool:
    dp = [False] * (len(s) + 1)
    dp[len(s)] = True  # base case: empty suffix is always segmentable

    for i in range(len(s) - 1, -1, -1):
        for w in wordDict:  # check if word w matches at index i
            if i + len(w) <= len(s) and s[i : i + len(w)] == w and dp[i + len(w)]:
                dp[i] = True
                break  # no need to test remaining words at index i
    return dp[0]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `from functools import cache

def wordBreak(s: str, wordDict: list[str]) -> bool:
    words = set(wordDict)  # O(1) dictionary word lookup

    @cache
    def can_break(i: int) -> bool:
        if i == len(s): return True  # matched full string
        # Try every prefix s[i:j] that exists in words
        return any(s[i:j] in words and can_break(j) for j in range(i + 1, len(s) + 1))

    return can_break(0)`,
    },
  ],

  'longest-increasing-subsequence': [
    {
      title: 'Way 1: Patience Binary Search (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import bisect

def lengthOfLIS(nums: list[int]) -> int:
    tails = []  # tails[k] = smallest ending value for increasing subseq of len k+1
    for n in nums:
        idx = bisect.bisect_left(tails, n)  # keep strictly increasing (<)
        if idx == len(tails):
            tails.append(n)  # extends longest subsequence found so far
        else:
            tails[idx] = n   # lower tail makes future extensions easier
    return len(tails)`,
    },
    {
      title: 'Way 2: Classic 1D DP (Easiest to Understand)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `def lengthOfLIS(nums: list[int]) -> int:
    dp = [1] * len(nums)  # every single element is an LIS of length 1
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:  # can append nums[i] after nums[j]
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
    if total % 2 == 1:  # odd sum cannot split into two equal halves
        return False
    target = total // 2

    sums = {0}  # all subset sums reachable using processed elements
    for n in nums:
        sums |= {s + n for s in sums if s + n <= target}  # add n to each sum
        if target in sums:
            return True
    return False`,
    },
    {
      title: 'Way 2: Boolean 1D DP Array',
      complexity: 'Time O(n · target) · Space O(target)',
      code: `def canPartition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2: return False  # odd total is impossible
    target = total // 2
    dp = [True] + [False] * target  # sum 0 is always reachable
    for n in nums:
        # Iterate backward so each number n is used at most once (0/1 knapsack)
        for s in range(target, n - 1, -1):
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
    row = [1] * n  # first row has exactly 1 path (only right moves)
    for _ in range(m - 1):
        for c in range(1, n):
            row[c] += row[c - 1]  # new value = from above + from left
    return row[-1]                # bottom-right corner total`,
    },
    {
      title: 'Way 2: Combinatorics One-Liner (math.comb)',
      complexity: 'Time O(min(m, n)) · Space O(1)',
      code: `import math

def uniquePaths(m: int, n: int) -> int:
    # Any valid path makes (m - 1) Down moves and (n - 1) Right moves
    # Count ways to choose which (m - 1) out of (m + n - 2) steps go Down
    return math.comb(m + n - 2, m - 1)`,
    },
  ],

  'longest-common-subsequence': [
    {
      title: 'Way 1: 2D DP Table (Optimal Bottom-Up)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def longestCommonSubsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    # Allocate (m+1) x (n+1) grid safely with independent rows
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for j in range(n - 1, -1, -1):
            if text1[i] == text2[j]:  # matching char adds 1 + diagonal
                dp[i][j] = 1 + dp[i + 1][j + 1]
            else:                     # skip char from text1 or text2
                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])
    return dp[0][0]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def longestCommonSubsequence(text1: str, text2: str) -> int:
    @cache  # memoize subproblems (i, j)
    def lcs(i: int, j: int) -> int:
        if i == len(text1) or j == len(text2): return 0  # end of either string
        if text1[i] == text2[j]:
            return 1 + lcs(i + 1, j + 1)  # match: advance both pointers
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
        if i >= len(prices):  # past last day -> 0 future profit
            return 0
        cooldown = dfs(i + 1, buying)  # do nothing today
        if buying:
            return max(-prices[i] + dfs(i + 1, False), cooldown)
        # Selling forces 1-day cooldown -> next action allowed at i + 2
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
        sold = hold + p             # sell held stock today
        hold = max(hold, rest - p)  # keep holding or buy after rest
        rest = max(rest, prev_sold) # stay resting or cool down after selling
    return max(sold, rest)`,
    },
  ],

  'coin-change-ii': [
    {
      title: 'Way 1: 1D Combination DP (Optimal)',
      complexity: 'Time O(coins · amount) · Space O(amount)',
      code: `def change(amount: int, coins: list[int]) -> int:
    dp = [0] * (amount + 1)
    dp[0] = 1  # 1 empty combination makes amount 0

    # Coin loop outer -> counts unique combinations (avoids permutations)
    for coin in coins:
        for a in range(coin, amount + 1):
            dp[a] += dp[a - coin]  # add ways that include this coin
    return dp[amount]`,
    },
    {
      title: 'Way 2: Top-Down @cache (Easiest)',
      complexity: 'Time O(coins · amount) · Space O(coins · amount)',
      code: `from functools import cache

def change(amount: int, coins: list[int]) -> int:
    @cache
    def dfs(i: int, remain: int) -> int:
        if remain == 0: return 1  # exact target reached
        if i == len(coins) or remain < 0: return 0  # invalid dead end
        # Branch 1: reuse coins[i]; Branch 2: skip to coins[i+1]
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
    dp = Counter({0: 1})  # reachable_sum -> number of expression ways
    for n in nums:
        nxt = Counter()
        for s, ways in dp.items():
            nxt[s + n] += ways  # assign "+" sign to n
            nxt[s - n] += ways  # assign "-" sign to n
        dp = nxt
    return dp[target]`,
    },
    {
      title: 'Way 2: Top-Down @cache DFS',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `from functools import cache

def findTargetSumWays(nums: list[int], target: int) -> int:
    @cache  # memoize (index, running_sum) states
    def dfs(i: int, cur: int) -> int:
        if i == len(nums):
            return 1 if cur == target else 0  # 1 way if expression hits target
        # Try adding +nums[i] and subtracting -nums[i]
        return dfs(i + 1, cur + nums[i]) + dfs(i + 1, cur - nums[i])

    return dfs(0, 0)`,
    },
  ],

  'interleaving-string': [
    {
      title: 'Way 1: Top-Down @cache DFS (Simplest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `from functools import cache

def isInterleave(s1: str, s2: str, s3: str) -> bool:
    if len(s1) + len(s2) != len(s3):  # lengths must add up
        return False  # condition failed — return false

    @cache
    def dfs(i: int, j: int) -> bool:
        if i == len(s1) and j == len(s2):  # consumed both strings completely
            return True
        k = i + j  # s3 index is always uniquely determined by i + j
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
    dp = [False] * (n + 1)  # rolling row over s2 prefixes
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 and j == 0: dp[j] = True
            else:
                from_s1 = i > 0 and dp[j] and s1[i - 1] == s3[i + j - 1]      # match from s1
                from_s2 = j > 0 and dp[j - 1] and s2[j - 1] == s3[i + j - 1]  # match from s2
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

    @cache  # strictly increasing constraint guarantees DAG (no cycles!)
    def dfs(r: int, c: int) -> int:
        best = 1  # path of length 1 (just this cell)
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + dfs(nr, nc))  # extend strictly upward
        return best

    return max(dfs(r, c) for r in range(rows) for c in range(cols))`,
    },
    {
      title: 'Way 2: Sort Cells + Bottom-Up DP (No Recursion)',
      complexity: 'Time O(M·N log(M·N)) · Space O(M · N)',
      code: `def longestIncreasingPath(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    dp = [[1] * cols for _ in range(rows)]  # every cell has min path length 1
    # Process cells from smallest value to largest so DP values propagate forward
    cells = sorted((matrix[r][c], r, c) for r in range(rows) for c in range(cols))
    for val, r, c in cells:
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > val:
                dp[nr][nc] = max(dp[nr][nc], dp[r][c] + 1)  # extend to larger neighbor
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
        if j == len(t): return 1  # matched entire target string t
        if i == len(s): return 0  # ran out of source characters
        ways = dfs(i + 1, j)      # option 1: skip s[i]
        if s[i] == t[j]:
            ways += dfs(i + 1, j + 1)  # option 2: use s[i] to match t[j]
        return ways

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: 1D Rolling Array DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `def numDistinct(s: str, t: str) -> int:
    dp = [1] + [0] * len(t)  # dp[j] = ways to form t[:j]
    for ch in s:
        # Walk j backward so updates use counts from previous s chars only
        for j in range(len(t) - 1, -1, -1):
            if ch == t[j]:
                dp[j + 1] += dp[j]  # extend subsequences ending at t[j-1]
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
        if i == len(word1): return len(word2) - j  # insert remaining chars of word2
        if j == len(word2): return len(word1) - i  # delete remaining chars of word1
        if word1[i] == word2[j]:
            return dfs(i + 1, j + 1)  # characters already match (0 cost)
        # Try insert (i, j+1), delete (i+1, j), or replace (i+1, j+1)
        return 1 + min(dfs(i, j + 1), dfs(i + 1, j), dfs(i + 1, j + 1))

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: Bottom-Up 2D Table',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def minDistance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][n] = m - i  # base case: delete suffix
    for j in range(n + 1): dp[m][j] = n - j  # base case: insert suffix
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
    nums = [1] + nums + [1]  # pad virtual value-1 boundaries at both ends

    @cache
    def dfs(l: int, r: int) -> int:
        if l > r: return 0  # empty sub-interval
        best = 0
        # Assume balloon i bursts LAST in [l..r], so neighbors are l-1 and r+1
        for i in range(l, r + 1):
            coins = nums[l - 1] * nums[i] * nums[r + 1]
            best = max(best, coins + dfs(l, i - 1) + dfs(i + 1, r))
        return best  # return final computed answer

    return dfs(1, len(nums) - 2)`,
    },
    {
      title: 'Way 2: Iterative Interval Table DP',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `def maxCoins(nums: list[int]) -> int:
    nums = [1] + nums + [1]  # pad virtual 1-coin walls at both ends
    n = len(nums)
    dp = [[0] * n for _ in range(n)]  # dp[l][r] = max coins from sub-interval [l..r]
    for length in range(1, n - 1):      # solve shorter intervals before longer ones
        for l in range(1, n - length):
            r = l + length - 1
            for i in range(l, r + 1):   # try every balloon i as last to pop in [l..r]
                coins = nums[l - 1] * nums[i] * nums[r + 1]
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
        if j == len(p): return i == len(s)  # pattern finished -> s must finish too
        match = i < len(s) and (s[i] == p[j] or p[j] == ".")  # current char matches or wildcard "."
        if j + 1 < len(p) and p[j + 1] == "*":
            # Either skip "x*" (0 uses) OR consume 1 matched char and stay on "x*"
            return dfs(i, j + 2) or (match and dfs(i + 1, j))
        return match and dfs(i + 1, j + 1)  # advance both pointers on single match

    return dfs(0, 0)`,
    },
    {
      title: 'Way 2: Bottom-Up 2D DP Table',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `def isMatch(s: str, p: str) -> bool:
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[m][n] = True  # empty string matches empty pattern
    for i in range(m, -1, -1):
        for j in range(n - 1, -1, -1):
            match = i < m and p[j] in (s[i], ".")
            if j + 1 < n and p[j + 1] == "*":  # wildcard repeat next
                dp[i][j] = dp[i][j + 2] or (match and dp[i + 1][j])
            else:                              # single character match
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
    best = nums[0]  # never initialize to 0 in case all numbers are negative
    cur = 0
    for n in nums:
        cur = max(n, cur + n)  # drop negative prefix by restarting fresh at n
        best = max(best, cur)  # update global best subarray sum
    return best`,
    },
    {
      title: 'Way 2: Prefix Sum - Min Prefix So Far',
      complexity: 'Time O(n) · Space O(1)',
      code: `def maxSubArray(nums: list[int]) -> int:
    best = nums[0]  # initialize with first element for all-negative arrays
    prefix = min_prefix = 0
    for n in nums:
        prefix += n
        best = max(best, prefix - min_prefix)  # maximize (prefix[r] - prefix[l])
        min_prefix = min(min_prefix, prefix)   # track lowest prefix seen before
    return best`,
    },
  ],

  'jump-game': [
    {
      title: 'Way 1: Backward Goal Pull (Simplest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canJump(nums: list[int]) -> bool:
    goal = len(nums) - 1  # start with goal at final index
    for i in range(len(nums) - 2, -1, -1):
        if i + nums[i] >= goal:  # if index i reaches goal, shift goal to i
            goal = i
    return goal == 0             # reachable iff goal pulled all way to start`,
    },
    {
      title: 'Way 2: Forward Farthest Reach',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canJump(nums: list[int]) -> bool:
    farthest = 0  # furthest index reachable so far
    for i, jump in enumerate(nums):
        if i > farthest:  # stranded before index i -> cannot continue
            return False
        farthest = max(farthest, i + jump)  # extend max reachable index
    return True`,
    },
  ],

  'jump-game-ii': [
    {
      title: 'Way 1: Greedy Level BFS Windows (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def jump(nums: list[int]) -> int:
    jumps = 0
    l = r = 0  # [l..r] is index window reachable with current jump count
    while r < len(nums) - 1:
        farthest = max(i + nums[i] for i in range(l, r + 1))  # best next reach
        l, r = r + 1, farthest  # advance to next BFS jump level
        jumps += 1
    return jumps`,
    },
    {
      title: 'Way 2: Single-Loop Greedy Boundary',
      complexity: 'Time O(n) · Space O(1)',
      code: `def jump(nums: list[int]) -> int:
    jumps = end = farthest = 0
    for i in range(len(nums) - 1):  # no need to jump again once at last index
        farthest = max(farthest, i + nums[i])  # track furthest reach inside jump
        if i == end:  # reached boundary of current jump -> commit next jump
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
    if sum(gas) < sum(cost):  # global fuel < total cost -> impossible anywhere
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:   # start..i fails -> next valid start must be at least i+1
            tank = 0
            start = i + 1
    return start       # guaranteed valid because sum(gas) >= sum(cost)`,
    },
    {
      title: 'Way 2: Lowest Cumulative Surplus (Valley Point)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:
    total = min_tank = 0
    start = 0
    for i in range(len(gas)):
        total += gas[i] - cost[i]  # net fuel delta at station i
        if total < min_tank:  # deepest cumulative dip; start right after it
            min_tank = total
            start = (i + 1) % len(gas)
    return start if total >= 0 else -1  # check total gas covers total cost`,
    },
  ],

  'hand-of-straights': [
    {
      title: 'Way 1: Sorted Counter Greedy (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `from collections import Counter

def isNStraightHand(hand: list[int], groupSize: int) -> bool:
    if len(hand) % groupSize != 0:  # total cards must divide evenly
        return False
    counts = Counter(hand)
    for card in sorted(counts):     # always open groups from smallest card
        need = counts[card]
        if need > 0:                # card must start 'need' consecutive runs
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
    for card in sorted(hand):  # process cards from smallest to largest
        if counts[card] == 0: continue  # already consumed in earlier straight
        for nxt in range(card, card + groupSize):
            if counts[nxt] == 0: return False  # missing next card in group
            counts[nxt] -= 1
    return True`,
    },
  ],

  'merge-triplets-to-form-target-triplet': [
    {
      title: 'Way 1: Filter Non-Overshooting Triplets (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def mergeTriplets(triplets: list[list[int]], target: list[int]) -> bool:
    matched = set()  # indices (0, 1, 2) we have exactly achieved
    for a, b, c in triplets:
        if a > target[0] or b > target[1] or c > target[2]:
            continue  # forbidden: max-merging this would overshoot target
        if a == target[0]: matched.add(0)
        if b == target[1]: matched.add(1)
        if c == target[2]: matched.add(2)
    return len(matched) == 3  # safe triplets hit all 3 target coordinates`,
    },
    {
      title: 'Way 2: Take Element-Wise Max of Safe Triplets',
      complexity: 'Time O(n) · Space O(1)',
      code: `def mergeTriplets(triplets: list[list[int]], target: list[int]) -> bool:
    best = [0, 0, 0]
    for a, b, c in triplets:
        if a <= target[0] and b <= target[1] and c <= target[2]:  # safe triplet
            # Merging every safe triplet gives the highest values possible
            best = [max(best[0], a), max(best[1], b), max(best[2], c)]
    return best == target`,
    },
  ],

  'partition-labels': [
    {
      title: 'Way 1: Last-Occurrence Greedy Cut (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def partitionLabels(s: str) -> list[int]:
    last = {ch: i for i, ch in enumerate(s)}  # rightmost index for each char
    res = []
    size = end = 0
    for i, ch in enumerate(s):
        size += 1
        end = max(end, last[ch])  # partition must extend at least to last[ch]
        if i == end:              # all chars seen so far are finished here
            res.append(size)
            size = 0
    return res`,
    },
    {
      title: 'Way 2: Merge First/Last Char Intervals',
      complexity: 'Time O(n) · Space O(1)',
      code: `def partitionLabels(s: str) -> list[int]:
    spans = {}  # char -> [first_index, last_index]
    for i, ch in enumerate(s):
        if ch not in spans: spans[ch] = [i, i]
        else: spans[ch][1] = i
    res = []
    cur_start, cur_end = 0, 0
    for start, end in spans.values():  # dict preserves first-seen order
        if start > cur_end:            # no overlap -> cut previous partition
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
    low = high = 0  # [low..high] = range of possible open "(" counts
    for ch in s:
        if ch == "(": low += 1; high += 1
        elif ch == ")": low -= 1; high -= 1
        else: low -= 1; high += 1  # "*" can mean ")", empty "", or "("
        if high < 0: return False  # too many ")" even treating all "*" as "("
        low = max(low, 0)          # cannot have fewer than 0 open "("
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
        elif opens: opens.pop()     # match ")" with "(" first
        elif stars: stars.pop()     # fallback: use "*" as "("
        else: return False
    while opens and stars:          # match leftover "(" with "*" after it
        if opens[-1] > stars[-1]: return False  # "*" appeared before "("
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
        if newInterval[1] < s:    # newInterval ends completely before [s, e]
            res.append(newInterval)
            return res + intervals[i:]  # append untouched sorted suffix
        elif newInterval[0] > e:  # [s, e] finishes completely before newInterval
            res.append([s, e])
        else:                     # overlapping -> merge into newInterval
            newInterval = [min(newInterval[0], s), max(newInterval[1], e)]
    res.append(newInterval)
    return res`,
    },
    {
      title: 'Way 2: Append & Reuse Merge Intervals (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def insert(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
    # Insert newInterval, sort by start time, then run standard merge
    intervals = sorted(intervals + [newInterval], key=lambda iv: iv[0])
    res = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)  # merge overlap
        else: res.append([s, e])  # disjoint interval starts new entry
    return res`,
    },
  ],

  'merge-intervals': [
    {
      title: 'Way 1: Sort by Start & Merge (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    intervals.sort(key=lambda iv: iv[0])  # sort ascending by start coordinate
    res = [intervals[0]]
    for s, e in intervals[1:]:
        if s <= res[-1][1]:  # overlaps last merged interval
            res[-1][1] = max(res[-1][1], e)
        else:                # disjoint -> start a new interval
            res.append([s, e])
    return res`,
    },
    {
      title: 'Way 2: Sweep Line Counter',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def merge(intervals: list[list[int]]) -> list[list[int]]:
    events = []
    for s, e in intervals:
        events.append((s, -1))  # -1 sorts starts BEFORE ends at equal coordinate
        events.append((e, 1))
    events.sort()
    res, active, start = [], 0, 0
    for pos, delta in events:
        if active == 0: start = pos     # entering a merged interval
        active -= delta                 # +1 on start (-(-1)), -1 on end
        if active == 0: res.append([start, pos])  # active count hit 0 -> close
    return res`,
    },
  ],

  'non-overlapping-intervals': [
    {
      title: 'Way 1: Greedy Keep Earliest End (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[0])  # sort by start coordinate
    removals = 0
    prev_end = intervals[0][1]
    for s, e in intervals[1:]:
        if s < prev_end:  # overlap -> keep interval with smaller end time
            removals += 1
            prev_end = min(prev_end, e)
        else:             # no overlap -> advance end boundary
            prev_end = e
    return removals`,
    },
    {
      title: 'Way 2: Sort by End Time (Classic Activity Selection)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[1])  # earliest finish frees room fastest
    kept = 0
    end = float("-inf")
    for s, e in intervals:
        if s >= end:  # compatible with previously kept interval
            kept += 1
            end = e
    return len(intervals) - kept  # removed = total - max kept`,
    },
  ],

  'meeting-rooms': [
    {
      title: 'Way 1: Sort & Check Adjacent Overlap (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    intervals.sort(key=lambda iv: iv[0])  # order meetings chronologically
    for i in range(1, len(intervals)):
        if intervals[i][0] < intervals[i - 1][1]:
            return False  # next meeting starts before previous finishes
    return True`,
    },
    {
      title: 'Way 2: Pairwise Brute Force Check (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `def canAttendMeetings(intervals: list[list[int]]) -> bool:
    for i in range(len(intervals)):
        for j in range(i + 1, len(intervals)):
            # Half-open [s1, e1) and [s2, e2) overlap iff max(starts) < min(ends)
            if max(intervals[i][0], intervals[j][0]) < min(intervals[i][1], intervals[j][1]):
                return False  # conflicting pair found
    return True`,
    },
  ],

  'meeting-rooms-ii': [
    {
      title: 'Way 1: Sorted Start & End Two Pointers (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `def minMeetingRooms(intervals: list[list[int]]) -> int:
    starts = sorted(iv[0] for iv in intervals)  # chronological start times
    ends = sorted(iv[1] for iv in intervals)    # chronological end times
    rooms = best = s = e = 0
    while s < len(starts):
        if starts[s] < ends[e]:
            rooms += 1; s += 1  # meeting starts before earliest ends -> add room
        else:
            rooms -= 1; e += 1  # meeting ended -> free up a room
        best = max(best, rooms)
    return best`,
    },
    {
      title: 'Way 2: Min-Heap of Active End Times',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `import heapq

def minMeetingRooms(intervals: list[list[int]]) -> int:
    intervals.sort(key=lambda iv: iv[0])
    heap = []  # end times of rooms currently occupied
    for s, e in intervals:
        if heap and heap[0] <= s:
            heapq.heappop(heap)  # earliest room finished -> reuse it
        heapq.heappush(heap, e)  # push end time of current meeting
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
    heap = []  # (interval_length, right_end)
    i = 0

    for q in sorted(queries):  # process queries in ascending order
        while i < len(intervals) and intervals[i][0] <= q:
            l, r = intervals[i]
            heapq.heappush(heap, (r - l + 1, r))  # add intervals starting <= q
            i += 1
        while heap and heap[0][1] < q:
            heapq.heappop(heap)  # discard intervals already ended before q
        ans[q] = heap[0][0] if heap else -1  # smallest active interval length

    return [ans[q] for q in queries]`,
    },
    {
      title: 'Way 2: Direct Scan Per Query (Easiest)',
      complexity: 'Time O(n · q) · Space O(1)',
      code: `def minInterval(intervals: list[list[int]], queries: list[int]) -> list[int]:
    res = []
    for q in queries:  # answer each query by checking all intervals directly
        # Take minimum length across all intervals covering q (default -1 if none)
        best = min((r - l + 1 for l, r in intervals if l <= q <= r), default=-1)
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
    # Step 1: Transpose across main diagonal (swap upper and lower triangles)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    # Step 2: Reverse every row to finish 90-degree clockwise rotation
    for row in matrix:
        row.reverse()  # mirror columns left-to-right`,
    },
    {
      title: 'Way 2: Python zip(*matrix[::-1]) Copy',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `def rotate(matrix: list[list[int]]) -> None:
    # matrix[::-1] flips rows bottom-to-top; zip(*...) transposes columns to rows
    # Slice assignment matrix[:] updates the caller list in-place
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
        for c in range(left, right): res.append(matrix[top][c])       # top row
        top += 1
        for r in range(top, bottom): res.append(matrix[r][right - 1]) # right col
        right -= 1
        if not (left < right and top < bottom): break  # avoid re-reading 1D strip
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
        res += matrix.pop(0)  # peel off the current top row
        # Rotate leftover matrix 90 degrees counter-clockwise for next iteration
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
    # Collect row and column indices that originally hold a 0
    zero_rows = {r for r in range(rows) for c in range(cols) if matrix[r][c] == 0}
    zero_cols = {c for r in range(rows) for c in range(cols) if matrix[r][c] == 0}

    for r in range(rows):
        for c in range(cols):
            if r in zero_rows or c in zero_cols:  # zero out marked row/col
                matrix[r][c] = 0
    # Mutates matrix in-place without extra sentinel tracking`,
    },
    {
      title: 'Way 2: In-Place First Row/Col Markers (Optimal O(1) Space)',
      complexity: 'Time O(m · n) · Space O(1)',
      code: `def setZeroes(matrix: list[list[int]]) -> None:
    rows, cols = len(matrix), len(matrix[0])
    row0_zero = any(matrix[0][c] == 0 for c in range(cols))  # separate flag for row 0
    for r in range(1, rows):
        for c in range(cols):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0  # store markers in row 0 / col 0
    for r in range(1, rows):
        for c in range(1, cols):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
    if matrix[0][0] == 0:  # apply col 0 marker last
        for r in range(rows): matrix[r][0] = 0
    if row0_zero:          # apply row 0 marker last
        for c in range(cols): matrix[0][c] = 0`,
    },
  ],

  'happy-number': [
    {
      title: 'Way 1: Hash Set Cycle Detection (Easiest)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `def isHappy(n: int) -> bool:
    seen = set()  # tracks visited numbers to catch endless cycles
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))  # replace n with digit-square sum
    return n == 1`,
    },
    {
      title: 'Way 2: Fast/Slow Cycle Detection (O(1) Space)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `def isHappy(n: int) -> bool:
    def next_num(x: int) -> int:
        total = 0
        while x:
            x, d = divmod(x, 10)  # extract last digit d cleanly
            total += d * d
        return total

    slow, fast = n, next_num(n)
    while fast != 1 and slow != fast:  # Floyd tortoise & hare detects cycle
        slow = next_num(slow)
        fast = next_num(next_num(fast))
    return fast == 1  # happy if loop ended at 1 rather than cycle`,
    },
  ],

  'plus-one': [
    {
      title: 'Way 1: Right-to-Left Carry Loop (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def plusOne(digits: list[int]) -> list[int]:
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:     # no further carry needed -> done immediately
            digits[i] += 1
            return digits
        digits[i] = 0         # digit was 9 -> becomes 0 and carries 1 left
    return [1] + digits       # all digits were 9 (e.g. 999 -> 1000)`,
    },
    {
      title: 'Way 2: Join to Int + Add 1 (Easiest Python)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def plusOne(digits: list[int]) -> list[int]:
    # Join digits into integer string, parse, add 1
    num = int("".join(str(d) for d in digits)) + 1
    # Split resulting integer string back into list of int digits
    return [int(ch) for ch in str(num)]`,
    },
  ],

  'powx-n': [
    {
      title: 'Way 1: Recursive Binary Exponentiation (Optimal)',
      complexity: 'Time O(log |n|) · Space O(log |n|)',
      code: `def myPow(x: float, n: int) -> float:
    def fast_pow(base: float, exp: int) -> float:
        if exp == 0: return 1.0  # base case: anything^0 == 1
        half = fast_pow(base, exp // 2)  # compute x^(exp//2) once, then square
        return half * half * (base if exp % 2 else 1)

    res = fast_pow(x, abs(n))
    return res if n >= 0 else 1 / res  # negative exponent means reciprocal`,
    },
    {
      title: 'Way 2: Iterative Binary Exponentiation (O(1) Space)',
      complexity: 'Time O(log |n|) · Space O(1)',
      code: `def myPow(x: float, n: int) -> float:
    if n < 0:  # convert x^(-n) into (1/x)^n
        x, n = 1 / x, -n
    res = 1.0
    while n:
        if n % 2: res *= x  # lowest bit is 1 -> multiply current x into answer
        x *= x              # square base as exponent shifts right
        n //= 2
    return res`,
    },
  ],

  'multiply-strings': [
    {
      title: 'Way 1: Grade-School Digit Array (Optimal)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `def multiply(num1: str, num2: str) -> str:
    if "0" in (num1, num2):  # zero product short-circuit
        return "0"
    res = [0] * (len(num1) + len(num2))
    n1, n2 = num1[::-1], num2[::-1]  # reverse so index 0 is ones place
    for i in range(len(n1)):
        for j in range(len(n2)):
            res[i + j] += int(n1[i]) * int(n2[j])
            res[i + j + 1] += res[i + j] // 10  # push carry to next column
            res[i + j] %= 10                    # keep single digit
    while res[-1] == 0: res.pop()               # trim leading zeros
    return "".join(str(d) for d in res[::-1])`,
    },
    {
      title: 'Way 2: Manual ASCII Digit Parsing',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `def multiply(num1: str, num2: str) -> str:
    # Build integer using ASCII offsets instead of calling int(num1) directly
    def to_int(s: str) -> int:
        val = 0
        for ch in s:
            val = val * 10 + (ord(ch) - ord("0"))  # shift left base-10 and add digit
        return val

    # Python integers have arbitrary precision, so exact product never overflows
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
        self.counts = defaultdict(int)  # (x, y) -> duplicate point frequency

    def add(self, point: list[int]) -> None:
        self.counts[tuple(point)] += 1  # tuple is hashable dict key

    def count(self, point: list[int]) -> int:
        qx, qy = point
        total = 0
        for (px, py), freq in list(self.counts.items()):
            # Valid diagonal opposite corner satisfies |dx| == |dy| > 0
            if abs(px - qx) == abs(py - qy) and px != qx:
                total += freq * self.counts[(qx, py)] * self.counts[(px, qy)]
        return total  # return final computed answer`,
    },
    {
      title: 'Way 2: Index Points by X-Coordinate',
      complexity: 'Time O(pts with same x) count · Space O(N)',
      code: `from collections import defaultdict

class DetectSquares:
    def __init__(self):
        self.counts = defaultdict(int)
        self.by_x = defaultdict(set)  # x -> all distinct y values at x

    def add(self, point: list[int]) -> None:
        x, y = point
        self.counts[(x, y)] += 1
        self.by_x[x].add(y)

    def count(self, point: list[int]) -> int:
        qx, qy = point
        total = 0
        for py in self.by_x[qx]:  # iterate only points sharing query x
            side = abs(py - qy)
            if side == 0: continue  # zero-area square is invalid
            for px in (qx - side, qx + side):  # test left & right columns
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
    ans = 0  # x ^ 0 == x
    for n in nums:
        ans ^= n  # duplicate pairs cancel out because x ^ x == 0
    return ans`,
    },
    {
      title: 'Way 2: Math 2 * sum(set) - sum(nums) (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def singleNumber(nums: list[int]) -> int:
    # 2 * sum(unique) counts every number twice
    # Subtracting actual sum leaves the single unpaired number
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
        n &= n - 1  # strips the lowest set 1-bit in a single step
        count += 1  # loop runs once per 1-bit (at most 32 times)
    return count`,
    },
    {
      title: 'Way 2: Python bin(n).count("1") (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def hammingWeight(n: int) -> int:
    # bin(n) converts integer to binary string like "0b1011"
    # .count("1") directly tallies set bits in C speed
    return bin(n).count("1")`,
    },
  ],

  'counting-bits': [
    {
      title: 'Way 1: DP Bit Shift (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def countBits(n: int) -> list[int]:
    dp = [0] * (n + 1)  # dp[0] = 0 set bits
    for i in range(1, n + 1):
        # Set bits in i = set bits in (i >> 1) + lowest bit (i & 1)
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`,
    },
    {
      title: 'Way 2: Python int.bit_count() (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `def countBits(n: int) -> list[int]:
    # Python 3.10+ built-in int.bit_count() returns popcount directly
    # Build answer list for all integers 0..n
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
        bit = (n >> i) & 1       # extract bit at index i (from right)
        res |= bit << (31 - i)   # place into mirrored index 31 - i
    return res`,
    },
    {
      title: 'Way 2: Binary String Padding & Reverse (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def reverseBits(n: int) -> int:
    # Format n as a 32-bit zero-padded binary string, reverse it with [::-1]
    # Parse reversed binary string back to an integer with base 2
    return int(f"{n:032b}"[::-1], 2)`,
    },
  ],

  'missing-number': [
    {
      title: 'Way 1: Gauss Sum Formula (Optimal & Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `def missingNumber(nums: list[int]) -> int:
    n = len(nums)
    # Expected sum of 0..n is n * (n + 1) // 2
    # Difference from actual sum equals the single missing value
    return n * (n + 1) // 2 - sum(nums)`,
    },
    {
      title: 'Way 2: XOR All Indices and Values',
      complexity: 'Time O(n) · Space O(1)',
      code: `def missingNumber(nums: list[int]) -> int:
    ans = len(nums)  # start with n since enumerate covers 0..n-1
    for i, val in enumerate(nums):
        ans ^= i ^ val  # present indices and values cancel out in pairs
    return ans`,
    },
  ],

  'sum-of-two-integers': [
    {
      title: 'Way 1: Bitwise XOR + Carry With 32-Bit Mask (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def getSum(a: int, b: int) -> int:
    mask = 0xFFFFFFFF  # clamp Python infinite-bit ints to 32-bit two's complement
    while (b & mask) > 0:
        carry = (a & b) << 1  # carry bits where both have 1
        a = a ^ b             # sum bits without carries
        b = carry
    return a & mask if b > 0 else a  # mask final 32 bits if positive loop exited`,
    },
    {
      title: 'Way 2: Iterative Mask Normalization (Clean 32-Bit Sign Fix)',
      complexity: 'Time O(1) · Space O(1)',
      code: `def getSum(a: int, b: int) -> int:
    mask = 0xFFFFFFFF  # keep both sum and carry within 32 bits
    while b:
        a, b = (a ^ b) & mask, ((a & b) << 1) & mask
    # If MSB (bit 31) is set (> 0x7FFFFFFF), convert back to negative Python int
    return a if a <= 0x7FFFFFFF else ~(a ^ mask)`,
    },
  ],

  'reverse-integer': [
    {
      title: 'Way 1: String Slice Reverse + 32-Bit Check (Simplest)',
      complexity: 'Time O(log |x|) · Space O(1)',
      code: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1  # preserve negative sign separately
    rev = int(str(abs(x))[::-1]) * sign
    # Return 0 if reversed value overflows signed 32-bit range
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0`,
    },
    {
      title: 'Way 2: Pure Math Digit Pop (No String Conversion)',
      complexity: 'Time O(log |x|) · Space O(1)',
      code: `def reverse(x: int) -> int:
    sign = -1 if x < 0 else 1
    x = abs(x)  # work with positive magnitude because Python % differs for negatives
    rev = 0
    while x:
        rev = rev * 10 + (x % 10)  # push rightmost digit onto rev
        x //= 10                   # drop rightmost digit from x
    rev *= sign
    return rev if -(2**31) <= rev <= 2**31 - 1 else 0`,
    },
  ],
};
