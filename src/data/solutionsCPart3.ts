import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_C_PART_3: Record<string, SolutionApproach[]> = {
  // ================= 1-D DYNAMIC PROGRAMMING (12) =================
  'climbing-stairs': [
    {
      title: 'Way 1: Rolling Two Variables (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2; // ways to reach step 1 and step 2
    for (int i = 3; i <= n; i++) {
        int cur = prev1 + prev2; // arrive from 1 step or 2 steps below
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: 1D DP Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `int climbStairs(int n) {
    if (n <= 2) return n;  // early return once base or match condition is met
    int dp[50];
    dp[1] = 1; dp[2] = 2; // base cases
    for (int i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2]; // recurrence relation
    }
    return dp[n];
}`,
    },
  ],

  'min-cost-climbing-stairs': [
    {
      title: 'Way 1: Rolling Min Cost (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int minCostClimbingStairs(int* cost, int n) {
    int prev2 = 0, prev1 = 0; // start free from step 0 or step 1
    for (int i = 2; i <= n; i++) {
        int c1 = prev1 + cost[i - 1];
        int c2 = prev2 + cost[i - 2];
        int cur = c1 < c2 ? c1 : c2; // cheaper jump to step i
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Bottom-Up DP Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `int minCostClimbingStairs(int* cost, int n) {
    int dp[1005] = {0}; // dp[i] = min cost to stand on step i
    for (int i = 2; i <= n; i++) {  // scan through each element one step at a time
        int from1 = dp[i - 1] + cost[i - 1];
        int from2 = dp[i - 2] + cost[i - 2];
        dp[i] = from1 < from2 ? from1 : from2;
    }
    return dp[n]; // index n is top floor past last step
}`,
    },
  ],

  'house-robber': [
    {
      title: 'Way 1: Rolling Take vs Skip (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int rob(int* nums, int n) {
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int take = nums[i] + prev2; // rob current + skip neighbor
        int cur = take > prev1 ? take : prev1; // max of rob vs skip
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: 1D DP Table (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int rob(int* nums, int n) {
    if (n == 1) return nums[0];  // early return once base or match condition is met
    int* dp = malloc(n * sizeof(int));
    dp[0] = nums[0];  // combine smaller subproblem answers into DP state
    dp[1] = nums[0] > nums[1] ? nums[0] : nums[1];
    for (int i = 2; i < n; i++) {
        int take = nums[i] + dp[i - 2];
        dp[i] = take > dp[i - 1] ? take : dp[i - 1]; // rob i or keep dp[i-1]
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
    },
  ],

  'house-robber-ii': [
    {
      title: 'Way 1: Best of Robbing [0..n-2] or [1..n-1] (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `static int robLine(int* nums, int l, int r) {
    int prev2 = 0, prev1 = 0;
    for (int i = l; i <= r; i++) {  // scan through each element one step at a time
        int take = nums[i] + prev2;
        int cur = take > prev1 ? take : prev1;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;  // return final computed answer
}

int rob(int* nums, int n) {
    if (n == 1) return nums[0];
    int a = robLine(nums, 0, n - 2); // exclude last house
    int b = robLine(nums, 1, n - 1); // exclude first house
    return a > b ? a : b;
}`,
    },
    {
      title: 'Way 2: Explicit 1D DP Helper (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `static int robSlice(int* a, int len) {
    if (len <= 0) return 0;  // early return once base or match condition is met
    if (len == 1) return a[0];
    int dp[105];  // combine smaller subproblem answers into DP state
    dp[0] = a[0];
    dp[1] = a[0] > a[1] ? a[0] : a[1];  // combine smaller subproblem answers into DP state
    for (int i = 2; i < len; i++) {
        dp[i] = (a[i] + dp[i - 2] > dp[i - 1]) ? a[i] + dp[i - 2] : dp[i - 1];
    }
    return dp[len - 1];
}

int rob(int* nums, int n) {
    if (n == 1) return nums[0];
    int x = robSlice(nums, n - 1), y = robSlice(nums + 1, n - 1); // break circle
    return x > y ? x : y;
}`,
    },
  ],

  'longest-palindromic-substring': [
    {
      title: 'Way 1: Expand Around Every Center (Optimal O(1) Space)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdlib.h>
#include <string.h>

static void expand(const char* s, int n, int l, int r, int* bestStart, int* bestLen) {
    while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; } // expand while matching
    int len = r - l - 1;
    if (len > *bestLen) { *bestLen = len; *bestStart = l + 1; }
}

char* longestPalindrome(const char* s) {
    int n = strlen(s), bestStart = 0, bestLen = 1;
    for (int i = 0; i < n; i++) {
        expand(s, n, i, i, &bestStart, &bestLen);     // odd-length center
        expand(s, n, i, i + 1, &bestStart, &bestLen); // even-length center
    }
    char* res = malloc(bestLen + 1);  // allocate dynamic array storage on the heap
    memcpy(res, s + bestStart, bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
    },
    {
      title: 'Way 2: 2D DP Table (Easiest to Read)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

char* longestPalindrome(const char* s) {
    int n = strlen(s), start = 0, bestLen = 1;
    bool dp[1005][1005] = {false};  // combine smaller subproblem answers into DP state
    for (int r = 0; r < n; r++) {
        for (int l = r; l >= 0; l--) {
            if (s[l] == s[r] && (r - l <= 2 || dp[l + 1][r - 1])) { // ends match & inside ok
                dp[l][r] = true;
                if (r - l + 1 > bestLen) { bestLen = r - l + 1; start = l; }
            }
        }
    }
    char* res = malloc(bestLen + 1);  // allocate dynamic array storage on the heap
    memcpy(res, s + start, bestLen); res[bestLen] = '\\0';
    return res;  // return final computed answer
}`,
    },
  ],

  'palindromic-substrings': [
    {
      title: 'Way 1: Expand Around Each Center (Optimal O(1) Space)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <string.h>

static int countFrom(const char* s, int n, int l, int r) {
    int cnt = 0;
    while (l >= 0 && r < n && s[l] == s[r]) {
        cnt++; // found another palindrome centered here
        l--; r++;
    }
    return cnt;  // return final computed answer
}

int countSubstrings(const char* s) {
    int n = strlen(s), total = 0;
    for (int i = 0; i < n; i++) {
        total += countFrom(s, n, i, i);     // odd centers
        total += countFrom(s, n, i, i + 1); // even centers
    }
    return total;
}`,
    },
    {
      title: 'Way 2: 2D DP Palindrome Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `#include <stdbool.h>
#include <string.h>

int countSubstrings(const char* s) {
    int n = strlen(s), count = 0;
    bool dp[1005][1005] = {false};  // combine smaller subproblem answers into DP state
    for (int r = 0; r < n; r++) {  // loop through each row or index in sequence
        for (int l = r; l >= 0; l--) {
            if (s[l] == s[r] && (r - l <= 2 || dp[l + 1][r - 1])) { // palindrome check
                dp[l][r] = true;
                count++;
            }
        }
    }
    return count;  // return final computed answer
}`,
    },
  ],

  'decode-ways': [
    {
      title: 'Way 1: Rolling DP Variables (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <string.h>

int numDecodings(const char* s) {
    if (s[0] == '0') return 0; // leading zero invalid
    int n = strlen(s), prev2 = 1, prev1 = 1;
    for (int i = 1; i < n; i++) {
        int cur = 0;
        if (s[i] != '0') cur += prev1; // 1-digit decode ('1'..'9')
        int two = (s[i - 1] - '0') * 10 + (s[i] - '0');
        if (two >= 10 && two <= 26) cur += prev2; // 2-digit decode ('10'..'26')
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
    },
    {
      title: 'Way 2: 1D DP Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <string.h>

int numDecodings(const char* s) {
    int n = strlen(s);
    int dp[105] = {0};
    dp[0] = 1; // empty prefix has 1 way
    dp[1] = (s[0] == '0') ? 0 : 1;
    for (int i = 2; i <= n; i++) {  // scan through each element one step at a time
        if (s[i - 1] != '0') dp[i] += dp[i - 1];
        int two = (s[i - 2] - '0') * 10 + (s[i - 1] - '0');
        if (two >= 10 && two <= 26) dp[i] += dp[i - 2]; // valid 2-digit letter
    }
    return dp[n];
}`,
    },
  ],

  'coin-change': [
    {
      title: 'Way 1: Bottom-Up 1D DP Table (Optimal)',
      complexity: 'Time O(amount · coins) · Space O(amount)',
      code: `#include <stdlib.h>

int coinChange(int* coins, int n, int amount) {
    int* dp = malloc((amount + 1) * sizeof(int));
    for (int i = 0; i <= amount; i++) dp[i] = amount + 1; // sentinel infinity
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {  // scan through each element one step at a time
        for (int i = 0; i < n; i++) {
            if (coins[i] <= a && dp[a - coins[i]] + 1 < dp[a]) {
                dp[a] = dp[a - coins[i]] + 1; // use coin[i] for fewer coins
            }
        }
    }
    int ans = dp[amount] > amount ? -1 : dp[amount];
    free(dp);  // free temporary heap memory to prevent leaks
    return ans;
}`,
    },
    {
      title: 'Way 2: Top-Down Memoized Recursion (Easiest to Trace)',
      complexity: 'Time O(amount · coins) · Space O(amount)',
      code: `static int dfs(int* coins, int n, int rem, int* memo) {
    if (rem == 0) return 0;  // early return once base or match condition is met
    if (rem < 0) return -1;
    if (memo[rem] != -2) return memo[rem]; // -2 = uncomputed
    int best = rem + 1;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int sub = dfs(coins, n, rem - coins[i], memo);
        if (sub >= 0 && sub + 1 < best) best = sub + 1;
    }
    return memo[rem] = (best > rem ? -1 : best);
}`,
    },
  ],

  'maximum-product-subarray': [
    {
      title: 'Way 1: Track Both Running Min & Max (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxProduct(int* nums, int n) {
    int curMin = nums[0], curMax = nums[0], best = nums[0];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        int x = nums[i];
        if (x < 0) { int t = curMax; curMax = curMin; curMin = t; } // negative flips min/max
        curMax = x > curMax * x ? x : curMax * x;
        curMin = x < curMin * x ? x : curMin * x;
        if (curMax > best) best = curMax;
    }
    return best;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Left & Right Prefix Product Sweep (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxProduct(int* nums, int n) {
    int left = 1, right = 1, best = nums[0];
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        left = (left == 0 ? 1 : left) * nums[i];          // reset at zero
        right = (right == 0 ? 1 : right) * nums[n - 1 - i];
        int hi = left > right ? left : right;
        if (hi > best) best = hi;
    }
    return best;  // return final computed answer
}`,
    },
  ],

  'word-break': [
    {
      title: 'Way 1: Bottom-Up DP Checking Dictionary Words (Optimal)',
      complexity: 'Time O(n · W · L) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool wordBreak(const char* s, char** dict, int dictSize) {
    int n = strlen(s);
    bool* dp = calloc(n + 1, sizeof(bool));
    dp[n] = true; // empty suffix is valid
    for (int i = n - 1; i >= 0; i--) {
        for (int w = 0; w < dictSize; w++) {  // scan through each element one step at a time
            int len = strlen(dict[w]);
            if (i + len <= n && dp[i + len] && strncmp(s + i, dict[w], len) == 0) {
                dp[i] = true; // matched word dict[w] + valid remainder
                break;
            }
        }
    }
    bool ans = dp[0];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;
}`,
    },
    {
      title: 'Way 2: BFS From Index 0 Across Word Jumps',
      complexity: 'Time O(n · W · L) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool wordBreak(const char* s, char** dict, int dictSize) {
    int n = strlen(s);
    bool* vis = calloc(n + 1, sizeof(bool));  // allocate dynamic array storage on the heap
    int* q = malloc((n + 1) * sizeof(int));
    int h = 0, t = 0;
    vis[0] = true; q[t++] = 0;
    while (h < t) {  // repeat step until stopping condition is met
        int i = q[h++];
        if (i == n) { free(vis); free(q); return true; }
        for (int w = 0; w < dictSize; w++) {  // scan through each element one step at a time
            int len = strlen(dict[w]);
            if (i + len <= n && !vis[i + len] && strncmp(s + i, dict[w], len) == 0) {
                vis[i + len] = true; q[t++] = i + len; // jump to end of matched word
            }
        }
    }
    free(vis); free(q);
    return false;
}`,
    },
  ],

  'longest-increasing-subsequence': [
    {
      title: 'Way 1: 1D DP Table (Easiest to Understand)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <stdlib.h>

int lengthOfLIS(int* nums, int n) {
    int* dp = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int best = 1;
    for (int i = 0; i < n; i++) {
        dp[i] = 1; // element alone has LIS length 1
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) dp[i] = dp[j] + 1;
        }
        if (dp[i] > best) best = dp[i];  // combine smaller subproblem answers into DP state
    }
    free(dp);
    return best;
}`,
    },
    {
      title: 'Way 2: Patience Sorting Tails + Binary Search (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

int lengthOfLIS(int* nums, int n) {
    int* tails = malloc(n * sizeof(int)); // smallest ending value for each LIS length
    int len = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int l = 0, r = len;
        while (l < r) {
            int m = l + (r - l) / 2;
            if (tails[m] < nums[i]) l = m + 1; else r = m; // lower_bound
        }
        tails[l] = nums[i];
        if (l == len) len++; // extended longest subsequence
    }
    free(tails);
    return len;
}`,
    },
  ],

  'partition-equal-subset-sum': [
    {
      title: 'Way 1: 1D Subset-Sum DP (Optimal)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `#include <stdbool.h>
#include <stdlib.h>

bool canPartition(int* nums, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    if (total % 2 != 0) return false; // odd sum cannot split evenly
    int target = total / 2;
    bool* dp = calloc(target + 1, sizeof(bool));  // allocate dynamic array storage on the heap
    dp[0] = true;
    for (int i = 0; i < n; i++) {
        for (int s = target; s >= nums[i]; s--) { // backward loop prevents reusing nums[i]
            if (dp[s - nums[i]]) dp[s] = true;
        }
    }
    bool ans = dp[target];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;
}`,
    },
    {
      title: 'Way 2: 2D DP Table dp[i][s] (Easiest)',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `#include <stdbool.h>

bool canPartition2D(int* nums, int n, int target) {
    static bool dp[205][10005];  // combine smaller subproblem answers into DP state
    for (int i = 0; i <= n; i++) for (int s = 0; s <= target; s++) dp[i][s] = false;
    dp[0][0] = true;
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s <= target; s++) {
            dp[i][s] = dp[i - 1][s]; // skip nums[i-1]
            if (s >= nums[i - 1]) dp[i][s] = dp[i][s] || dp[i - 1][s - nums[i - 1]]; // take it
        }
    }
    return dp[n][target];
}`,
    },
  ],

  // ================= 2-D DYNAMIC PROGRAMMING (11) =================
  'unique-paths': [
    {
      title: 'Way 1: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <stdlib.h>

int uniquePaths(int m, int n) {
    int* row = malloc(n * sizeof(int));
    for (int c = 0; c < n; c++) row[c] = 1; // top row has 1 path per cell
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            row[c] += row[c - 1]; // paths from above + paths from left
        }
    }
    int ans = row[n - 1];
    free(row);  // free temporary heap memory to prevent leaks
    return ans;
}`,
    },
    {
      title: 'Way 2: 2D Grid DP Table (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `int uniquePaths(int m, int n) {
    int dp[105][105];
    for (int r = 0; r < m; r++) dp[r][0] = 1; // first column = 1 way
    for (int c = 0; c < n; c++) dp[0][c] = 1; // first row = 1 way
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1]; // top + left
        }
    }
    return dp[m - 1][n - 1];
}`,
    },
  ],

  'longest-common-subsequence': [
    {
      title: 'Way 1: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string.h>

int longestCommonSubsequence(const char* a, const char* b) {
    int m = strlen(a), n = strlen(b);
    static int dp[1005][1005];  // combine smaller subproblem answers into DP state
    for (int i = 0; i <= m; i++) dp[i][n] = 0;
    for (int j = 0; j <= n; j++) dp[m][j] = 0;  // scan through each element one step at a time
    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            if (a[i] == b[j]) dp[i][j] = 1 + dp[i + 1][j + 1]; // match diagonal
            else dp[i][j] = dp[i + 1][j] > dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
    }
    return dp[0][0];
}`,
    },
    {
      title: 'Way 2: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

int longestCommonSubsequence(const char* a, const char* b) {
    int m = strlen(a), n = strlen(b);
    int* dp = calloc(n + 1, sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = m - 1; i >= 0; i--) {
        int diag = 0; // holds dp[i+1][j+1]
        for (int j = n - 1; j >= 0; j--) {
            int saved = dp[j];  // combine smaller subproblem answers into DP state
            if (a[i] == b[j]) dp[j] = 1 + diag;
            else if (dp[j + 1] > dp[j]) dp[j] = dp[j + 1];
            diag = saved;
        }
    }
    int ans = dp[0];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;
}`,
    },
  ],

  'best-time-to-buy-and-sell-stock-with-cooldown': [
    {
      title: 'Way 1: 3-State Machine DP (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxProfit(int* prices, int n) {
    int hold = -prices[0]; // holding stock
    int sold = 0;          // just sold today (cooldown tomorrow)
    int rest = 0;          // free to buy
    for (int i = 1; i < n; i++) {
        int prevSold = sold;
        sold = hold + prices[i];                           // sell held stock
        hold = hold > (rest - prices[i]) ? hold : (rest - prices[i]); // keep or buy
        rest = rest > prevSold ? rest : prevSold;          // stay resting or finish cooldown
    }
    return sold > rest ? sold : rest;
}`,
    },
    {
      title: 'Way 2: Explicit 2D DP Table dp[day][holding] (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `int maxProfit(int* prices, int n) {
    int dp[5005][2] = {0}; // dp[i][0]=free, dp[i][1]=holding
    for (int i = n - 1; i >= 0; i--) {
        int sell = prices[i] + dp[i + 2][0]; // +2 jumps past 1-day cooldown
        dp[i][1] = sell > dp[i + 1][1] ? sell : dp[i + 1][1];
        int buy = -prices[i] + dp[i + 1][1];
        dp[i][0] = buy > dp[i + 1][0] ? buy : dp[i + 1][0];
    }
    return dp[0][0];  // combine smaller subproblem answers into DP state
}`,
    },
  ],

  'coin-change-ii': [
    {
      title: 'Way 1: Coin-Outer 1D DP (Optimal)',
      complexity: 'Time O(coins · amount) · Space O(amount)',
      code: `#include <stdlib.h>

int change(int amount, int* coins, int n) {
    unsigned long long* dp = calloc(amount + 1, sizeof(unsigned long long));
    dp[0] = 1; // 1 way to make amount 0
    for (int i = 0; i < n; i++) {
        for (int a = coins[i]; a <= amount; a++) {
            dp[a] += dp[a - coins[i]]; // add combinations using coins[i]
        }
    }
    int ans = (int)dp[amount];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;
}`,
    },
    {
      title: 'Way 2: 2D DP Table dp[coinIdx][amount] (Easiest)',
      complexity: 'Time O(coins · amount) · Space O(coins · amount)',
      code: `int change(int amount, int* coins, int n) {
    static unsigned long long dp[305][5005];
    for (int i = 0; i <= n; i++) {  // scan through each element one step at a time
        dp[i][0] = 1;
        for (int a = 1; a <= amount; a++) dp[i][a] = 0;
    }
    for (int i = 1; i <= n; i++) {
        for (int a = 1; a <= amount; a++) {
            dp[i][a] = dp[i - 1][a]; // skip coin
            if (a >= coins[i - 1]) dp[i][a] += dp[i][a - coins[i - 1]]; // reuse coin
        }
    }
    return (int)dp[n][amount];
}`,
    },
  ],

  'target-sum': [
    {
      title: 'Way 1: Subset-Sum DP After Math Transform (Optimal)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `#include <stdlib.h>

int findTargetSumWays(int* nums, int n, int target) {
    int total = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    if (abs(target) > total || (total + target) % 2 != 0) return 0;
    int posSum = (total + target) / 2; // count subsets summing to posSum
    int* dp = calloc(posSum + 1, sizeof(int));
    dp[0] = 1;  // combine smaller subproblem answers into DP state
    for (int i = 0; i < n; i++) {
        for (int s = posSum; s >= nums[i]; s--) dp[s] += dp[s - nums[i]];
    }
    int ans = dp[posSum];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Recursive +/- Branching (Easiest)',
      complexity: 'Time O(2^n) · Space O(n)',
      code: `static int dfs(int* nums, int n, int i, int cur, int target) {
    if (i == n) return cur == target ? 1 : 0; // reached end of expression
    return dfs(nums, n, i + 1, cur + nums[i], target) +  // return final computed answer
           dfs(nums, n, i + 1, cur - nums[i], target);
}

int findTargetSumWays(int* nums, int n, int target) {
    return dfs(nums, n, 0, 0, target);  // return final computed answer
}`,
    },
  ],

  'interleaving-string': [
    {
      title: 'Way 1: 1D Rolling DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isInterleave(const char* s1, const char* s2, const char* s3) {
    int m = strlen(s1), n = strlen(s2);
    if (m + n != (int)strlen(s3)) return false;
    bool* dp = calloc(n + 1, sizeof(bool));  // allocate dynamic array storage on the heap
    dp[0] = true;
    for (int j = 1; j <= n; j++) dp[j] = dp[j - 1] && s2[j - 1] == s3[j - 1];
    for (int i = 1; i <= m; i++) {
        dp[0] = dp[0] && s1[i - 1] == s3[i - 1]; // use only s1 so far
        for (int j = 1; j <= n; j++) {
            dp[j] = (dp[j] && s1[i - 1] == s3[i + j - 1]) ||
                    (dp[j - 1] && s2[j - 1] == s3[i + j - 1]); // match from s1 or s2
        }
    }
    bool ans = dp[n];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;
}`,
    },
    {
      title: 'Way 2: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <stdbool.h>
#include <string.h>

bool isInterleave(const char* s1, const char* s2, const char* s3) {
    int m = strlen(s1), n = strlen(s2);
    if (m + n != (int)strlen(s3)) return false;
    bool dp[105][105] = {false};
    dp[0][0] = true; // empty prefixes interleave into empty s3
    for (int i = 0; i <= m; i++) {
        for (int j = 0; j <= n; j++) {
            if (i > 0 && s1[i - 1] == s3[i + j - 1]) dp[i][j] = dp[i][j] || dp[i - 1][j]; // take from s1
            if (j > 0 && s2[j - 1] == s3[i + j - 1]) dp[i][j] = dp[i][j] || dp[i][j - 1]; // take from s2
        }
    }
    return dp[m][n];  // combine smaller subproblem answers into DP state
}`,
    },
  ],

  'longest-increasing-path-in-a-matrix': [
    {
      title: 'Way 1: DFS + Memoization Table (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `static int dfs(int** m, int R, int C, int r, int c, int memo[205][205]) {
    if (memo[r][c]) return memo[r][c]; // reuse cached longest path from (r, c)
    int best = 1, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int d = 0; d < 4; d++) {  // scan through each element one step at a time
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nc >= 0 && nr < R && nc < C && m[nr][nc] > m[r][c]) {
            int cand = 1 + dfs(m, R, C, nr, nc, memo);
            if (cand > best) best = cand;
        }
    }
    return memo[r][c] = best;  // combine smaller subproblem answers into DP state
}

int longestIncreasingPath(int** matrix, int R, int* colSize) {
    int C = colSize[0], best = 0;
    static int memo[205][205];  // combine smaller subproblem answers into DP state
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) memo[r][c] = 0;
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
        int len = dfs(matrix, R, C, r, c, memo);
        if (len > best) best = len;
    }
    return best;
}`,
    },
    {
      title: 'Way 2: Sort All Cells Ascending + DP Relax (No Recursion)',
      complexity: 'Time O(R·C log(R·C)) · Space O(R · C)',
      code: `#include <stdlib.h>

typedef struct { int val, r, c; } MCell;
static int cmpCell(const void* a, const void* b) { return ((const MCell*)a)->val - ((const MCell*)b)->val; }

int longestIncreasingPath(int** mat, int R, int* colSize) {
    int C = colSize[0], total = R * C, best = 1;
    MCell* cells = malloc(total * sizeof(MCell));  // allocate dynamic array storage on the heap
    int dp[205][205], idx = 0, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
        dp[r][c] = 1; cells[idx++] = (MCell){mat[r][c], r, c};
    }
    qsort(cells, total, sizeof(MCell), cmpCell); // process strictly smaller values first
    for (int i = 0; i < total; i++) {
        int r = cells[i].r, c = cells[i].c;
        for (int d = 0; d < 4; d++) {  // scan through each element one step at a time
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && mat[nr][nc] > mat[r][c]) {
                if (dp[r][c] + 1 > dp[nr][nc]) dp[nr][nc] = dp[r][c] + 1;
            }
        }
        if (dp[r][c] > best) best = dp[r][c];
    }
    free(cells);  // free temporary heap memory to prevent leaks
    return best;
}`,
    },
  ],

  'distinct-subsequences': [
    {
      title: 'Way 1: 1D Backward DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

int numDistinct(const char* s, const char* t) {
    int m = strlen(s), n = strlen(t);
    unsigned long long* dp = calloc(n + 1, sizeof(unsigned long long));
    dp[0] = 1; // empty target has 1 way
    for (int i = 0; i < m; i++) {
        for (int j = n; j >= 1; j--) { // backward walk reuses previous row cleanly
            if (s[i] == t[j - 1]) dp[j] += dp[j - 1];
        }
    }
    int ans = (int)dp[n];  // combine smaller subproblem answers into DP state
    free(dp);
    return ans;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string.h>

int numDistinct(const char* s, const char* t) {
    int m = strlen(s), n = strlen(t);
    static unsigned long long dp[1005][1005];
    for (int i = 0; i <= m; i++) {  // scan through each element one step at a time
        dp[i][0] = 1;
        for (int j = 1; j <= n; j++) dp[i][j] = 0;
    }
    for (int i = 1; i <= m; i++) {  // scan through each element one step at a time
        for (int j = 1; j <= n; j++) {
            dp[i][j] = dp[i - 1][j]; // skip s[i-1]
            if (s[i - 1] == t[j - 1]) dp[i][j] += dp[i - 1][j - 1]; // match char
        }
    }
    return (int)dp[m][n];
}`,
    },
  ],

  'edit-distance': [
    {
      title: 'Way 1: 2D DP Table (Easiest & Clear)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string.h>

int minDistance(const char* a, const char* b) {
    int m = strlen(a), n = strlen(b);
    static int dp[505][505];
    for (int i = 0; i <= m; i++) dp[i][0] = i; // delete i chars
    for (int j = 0; j <= n; j++) dp[0][j] = j; // insert j chars
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1]; // free match
            else {
                int best = dp[i - 1][j]; // delete
                if (dp[i][j - 1] < best) best = dp[i][j - 1];         // insert
                if (dp[i - 1][j - 1] < best) best = dp[i - 1][j - 1]; // replace
                dp[i][j] = 1 + best;
            }
        }
    }
    return dp[m][n];
}`,
    },
    {
      title: 'Way 2: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

int minDistance(const char* a, const char* b) {
    int m = strlen(a), n = strlen(b);
    int* dp = malloc((n + 1) * sizeof(int));
    for (int j = 0; j <= n; j++) dp[j] = j; // base row: insert j chars
    for (int i = 1; i <= m; i++) {
        int prevDiag = dp[0]; // save dp[i-1][j-1] before update
        dp[0] = i;
        for (int j = 1; j <= n; j++) {
            int saved = dp[j];
            if (a[i - 1] == b[j - 1]) dp[j] = prevDiag; // free character match
            else {
                int best = dp[j] < dp[j - 1] ? dp[j] : dp[j - 1];
                if (prevDiag < best) best = prevDiag;
                dp[j] = 1 + best; // 1 edit operation
            }
            prevDiag = saved;
        }
    }
    int ans = dp[n];
    free(dp);
    return ans;
}`,
    },
  ],

  'burst-balloons': [
    {
      title: 'Way 1: Interval DP Picking Last Balloon to Burst (Optimal)',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `int maxCoins(int* nums, int n) {
    int a[305];
    a[0] = 1;
    for (int i = 0; i < n; i++) a[i + 1] = nums[i];
    a[n + 1] = 1; // virtual 1-coin borders
    static int dp[305][305];
    for (int i = 0; i <= n + 1; i++) for (int j = 0; j <= n + 1; j++) dp[i][j] = 0;
    for (int len = 1; len <= n; len++) {  // scan through each element one step at a time
        for (int l = 1; l + len - 1 <= n; l++) {
            int r = l + len - 1;
            for (int k = l; k <= r; k++) { // burst balloon k LAST inside [l..r]
                int coins = a[l - 1] * a[k] * a[r + 1] + dp[l][k - 1] + dp[k + 1][r];
                if (coins > dp[l][r]) dp[l][r] = coins;
            }
        }
    }
    return dp[1][n];  // combine smaller subproblem answers into DP state
}`,
    },
    {
      title: 'Way 2: Top-Down Memoized Interval DFS (Easiest to Follow)',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `static int solve(int* a, int l, int r, int memo[305][305]) {
    if (l > r) return 0;  // early return once base or match condition is met
    if (memo[l][r] != -1) return memo[l][r];
    int best = 0;
    for (int k = l; k <= r; k++) {  // scan through each element one step at a time
        int val = a[l - 1] * a[k] * a[r + 1] + solve(a, l, k - 1, memo) + solve(a, k + 1, r, memo);
        if (val > best) best = val; // keep best last-burst choice k
    }
    return memo[l][r] = best;
}`,
    },
  ],

  'regular-expression-matching': [
    {
      title: 'Way 1: 2D Bottom-Up DP (Optimal)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <stdbool.h>
#include <string.h>

bool isMatch(const char* s, const char* p) {
    int m = strlen(s), n = strlen(p);
    bool dp[25][25] = {false};
    dp[m][n] = true; // empty string matches empty pattern
    for (int i = m; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {  // scan through each element one step at a time
            bool first = (i < m) && (s[i] == p[j] || p[j] == '.');
            if (j + 1 < n && p[j + 1] == '*') {
                dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j]); // 0x or >=1x
            } else {
                dp[i][j] = first && dp[i + 1][j + 1];
            }
        }
    }
    return dp[0][0];  // combine smaller subproblem answers into DP state
}`,
    },
    {
      title: 'Way 2: Recursive Matching Helper (Easiest to Read)',
      complexity: 'Time O((m + n) · 2^n) · Space O(m + n)',
      code: `#include <stdbool.h>

bool isMatch(const char* s, const char* p) {
    if (*p == '\\0') return *s == '\\0';  // early return once base or match condition is met
    bool first = (*s != '\\0') && (*s == *p || *p == '.');
    if (p[1] == '*') {
        // Either skip "<char>*" (0 times) OR consume 1 matching char and repeat
        return isMatch(s, p + 2) || (first && isMatch(s + 1, p));
    }
    return first && isMatch(s + 1, p + 1);  // return final computed answer
}`,
    },
  ],

  // ================= GREEDY (8) =================
  'maximum-subarray': [
    {
      title: 'Way 1: Kadane Algorithm (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxSubArray(int* nums, int n) {
    int cur = nums[0], best = nums[0];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        cur = (cur + nums[i] > nums[i]) ? cur + nums[i] : nums[i]; // extend or restart
        if (cur > best) best = cur;
    }
    return best;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Prefix Sum Tracking Minimum Prefix (Easiest Math)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxSubArray(int* nums, int n) {
    int prefix = 0, minPrefix = 0, best = nums[0];
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        prefix += nums[i];
        if (prefix - minPrefix > best) best = prefix - minPrefix; // best subarray ending here
        if (prefix < minPrefix) minPrefix = prefix;
    }
    return best;  // return final computed answer
}`,
    },
  ],

  'jump-game': [
    {
      title: 'Way 1: Greedy Furthest Reach (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool canJump(int* nums, int n) {
    int reach = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        if (i > reach) return false; // cannot reach index i
        if (i + nums[i] > reach) reach = i + nums[i];
    }
    return true;  // all checks passed — return true
}`,
    },
    {
      title: 'Way 2: Backward Goal Shifting (Easiest to Picture)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool canJump(int* nums, int n) {
    int goal = n - 1;
    for (int i = n - 2; i >= 0; i--) {  // scan through each element one step at a time
        if (i + nums[i] >= goal) goal = i; // index i can reach current goal
    }
    return goal == 0; // true if start reaches goal
}`,
    },
  ],

  'jump-game-ii': [
    {
      title: 'Way 1: Greedy BFS Window Jumps (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int jump(int* nums, int n) {
    int jumps = 0, curEnd = 0, farthest = 0;
    for (int i = 0; i < n - 1; i++) {  // scan through each element one step at a time
        if (i + nums[i] > farthest) farthest = i + nums[i];
        if (i == curEnd) { // reached end of current jump wave
            jumps++;
            curEnd = farthest;
        }
    }
    return jumps;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: 1D DP Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <stdlib.h>

int jump(int* nums, int n) {
    int* dp = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 1; i < n; i++) dp[i] = n + 1;
    dp[0] = 0;  // combine smaller subproblem answers into DP state
    for (int i = 0; i < n; i++) {
        for (int s = 1; s <= nums[i] && i + s < n; s++) {
            if (dp[i] + 1 < dp[i + s]) dp[i + s] = dp[i] + 1; // fewer jumps to i + s
        }
    }
    int ans = dp[n - 1];
    free(dp);
    return ans;
}`,
    },
  ],

  'gas-station': [
    {
      title: 'Way 1: Single-Pass Deficit Reset (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int canCompleteCircuit(int* gas, int n, int* cost, int costSize) {
    int totalDiff = 0, tank = 0, start = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int diff = gas[i] - cost[i];
        totalDiff += diff;
        tank += diff;
        if (tank < 0) { // cannot reach i+1 from current start
            start = i + 1;
            tank = 0;
        }
    }
    return totalDiff >= 0 ? start : -1;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Simulate From Candidate Stations (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `int canCompleteCircuit(int* gas, int n, int* cost, int costSize) {
    for (int start = 0; start < n; start++) {
        if (gas[start] < cost[start]) continue; // cannot even leave start
        int tank = 0, steps = 0;
        while (steps < n) {  // repeat step until stopping condition is met
            int idx = (start + steps) % n;
            tank += gas[idx] - cost[idx];
            if (tank < 0) break; // ran out of gas
            steps++;
        }
        if (steps == n) return start;
    }
    return -1;
}`,
    },
  ],

  'hand-of-straights': [
    {
      title: 'Way 1: Sort + Greedily Form Runs From Smallest (Optimal & Easiest)',
      complexity: 'Time O(n²) worst, O(n log n) typical · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

bool isNStraightHand(int* hand, int n, int groupSize) {
    if (n % groupSize != 0) return false;  // early return once base or match condition is met
    qsort(hand, n, sizeof(int), cmpInt);
    bool* used = calloc(n, sizeof(bool));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        int need = hand[i], found = 0;
        for (int j = i; j < n && found < groupSize; j++) {
            if (!used[j] && hand[j] == need) {
                used[j] = true; // consume next consecutive card
                need++;
                found++;
            } else if (hand[j] > need) break; // gap -> impossible to complete straight
        }
        if (found < groupSize) { free(used); return false; }
    }
    free(used);
    return true;
}`,
    },
    {
      title: 'Way 2: Compressed Value-Frequency Runs (Fast O(n log n))',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct { int val, cnt; } CardRun;

bool matchStraights(CardRun* runs, int u, int groupSize) {
    for (int i = 0; i < u; i++) {  // scan through each element one step at a time
        if (runs[i].cnt == 0) continue;
        int take = runs[i].cnt; // must start 'take' groups with runs[i].val
        for (int k = 0; k < groupSize; k++) {
            if (i + k >= u || runs[i + k].val != runs[i].val + k || runs[i + k].cnt < take) {
                return false;  // condition failed — return false
            }
            runs[i + k].cnt -= take; // subtract used cards from consecutive slots
        }
    }
    return true;
}`,
    },
  ],

  'merge-triplets-to-form-target-triplet': [
    {
      title: 'Way 1: Track 3 Target-Coordinate Matches (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool mergeTriplets(int** triplets, int n, int* colSize, int* target, int tSize) {
    bool ok0 = false, ok1 = false, ok2 = false;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int* t = triplets[i];
        if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue; // poison triplet
        if (t[0] == target[0]) ok0 = true;
        if (t[1] == target[1]) ok1 = true;
        if (t[2] == target[2]) ok2 = true;
    }
    return ok0 && ok1 && ok2;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Simulate Running Max Merge (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool mergeTriplets(int** triplets, int n, int* colSize, int* target, int tSize) {
    int cur[3] = {0, 0, 0};
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int* t = triplets[i];
        if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) {
            if (t[0] > cur[0]) cur[0] = t[0]; // merge safe triplet via elementwise max
            if (t[1] > cur[1]) cur[1] = t[1];
            if (t[2] > cur[2]) cur[2] = t[2];
        }
    }
    // return final computed answer
    return cur[0] == target[0] && cur[1] == target[1] && cur[2] == target[2];
}`,
    },
  ],

  'partition-labels': [
    {
      title: 'Way 1: Last-Seen Index Greedy Cut (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

int* partitionLabels(const char* s, int* returnSize) {
    int last[26] = {0}, n = 0;  // initialize counts or DP table with starting zeros
    for (int i = 0; s[i]; i++) { last[s[i] - 'a'] = i; n++; }
    int* res = malloc(26 * sizeof(int));  // allocate dynamic array storage on the heap
    int start = 0, end = 0, count = 0;
    for (int i = 0; i < n; i++) {
        if (last[s[i] - 'a'] > end) end = last[s[i] - 'a']; // extend partition end
        if (i == end) {
            res[count++] = end - start + 1; // cut partition safely
            start = i + 1;
        }
    }
    *returnSize = count;
    return res;
}`,
    },
    {
      title: 'Way 2: Merge Character Span Intervals (Alternative)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

int* partitionLabels(const char* s, int* returnSize) {
    int last[26] = {0}, len = 0;  // initialize counts or DP table with starting zeros
    while (s[len]) { last[s[len] - 'a'] = len; len++; }
    int* res = malloc(26 * sizeof(int));  // allocate dynamic array storage on the heap
    int i = 0, cnt = 0;
    while (i < len) {  // repeat step until stopping condition is met
        int end = last[s[i] - 'a'];
        for (int j = i; j <= end; j++) {
            if (last[s[j] - 'a'] > end) end = last[s[j] - 'a']; // pull end outward
        }
        res[cnt++] = end - i + 1;
        i = end + 1;
    }
    *returnSize = cnt;
    return res;
}`,
    },
  ],

  'valid-parenthesis-string': [
    {
      title: 'Way 1: Greedy Low / High Open-Bracket Range (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool checkValidString(const char* s) {
    int lo = 0, hi = 0; // min and max possible unmatched '(' count
    for (int i = 0; s[i]; i++) {
        if (s[i] == '(') { lo++; hi++; }
        else if (s[i] == ')') { lo--; hi--; }
        else { lo--; hi++; } // '*' can act as ')', empty, or '('
        if (hi < 0) return false; // too many ')' even if all '*' are '('
        if (lo < 0) lo = 0;       // never go negative on minimum open count
    }
    return lo == 0;
}`,
    },
    {
      title: 'Way 2: Two Stacks (Open Indices + Star Indices) (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool checkValidString(const char* s) {
    int n = strlen(s), oTop = 0, sTop = 0;
    int* opens = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int* stars = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') opens[oTop++] = i;
        else if (s[i] == '*') stars[sTop++] = i;
        else if (oTop > 0) oTop--; // match ')' with '(' first
        else if (sTop > 0) sTop--; // else match ')' with '*'
        else { free(opens); free(stars); return false; }
    }
    while (oTop > 0 && sTop > 0) {
        if (opens[--oTop] > stars[--sTop]) { free(opens); free(stars); return false; } // '*' must appear after '('
    }
    free(opens); free(stars);
    return oTop == 0;
}`,
    },
  ],

  // ================= INTERVALS (6) =================
  'insert-interval': [
    {
      title: 'Way 1: 3-Phase Linear Scan (Before / Merge / After) (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int** insert(int** intervals, int n, int* colSize, int* newIv, int newSz,
             int* retSize, int** retCols) {
    int** res = malloc((n + 1) * sizeof(int*));  // allocate dynamic array storage on the heap
    int m = 0, i = 0, ns = newIv[0], ne = newIv[1];
    while (i < n && intervals[i][1] < ns) { // strictly before new interval
        res[m] = malloc(2 * sizeof(int));
        res[m][0] = intervals[i][0]; res[m][1] = intervals[i][1]; m++; i++;
    }
    while (i < n && intervals[i][0] <= ne) { // merge all overlapping intervals
        if (intervals[i][0] < ns) ns = intervals[i][0];
        if (intervals[i][1] > ne) ne = intervals[i][1];
        i++;
    }
    res[m] = malloc(2 * sizeof(int)); res[m][0] = ns; res[m][1] = ne; m++;
    while (i < n) { // remaining intervals strictly after
        res[m] = malloc(2 * sizeof(int));
        res[m][0] = intervals[i][0]; res[m][1] = intervals[i][1]; m++; i++;
    }
    *retCols = malloc(m * sizeof(int));
    for (int k = 0; k < m; k++) (*retCols)[k] = 2;
    *retSize = m;
    return res;
}`,
    },
    {
      title: 'Way 2: One-Pass Check Every Interval (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int** insertOnePass(int** ivs, int n, int* newIv, int* retSize) {
    int** res = malloc((n + 1) * sizeof(int*));  // allocate dynamic array storage on the heap
    int m = 0, s = newIv[0], e = newIv[1];
    bool placed = false;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        if (ivs[i][1] < s) { res[m++] = ivs[i]; }
        else if (ivs[i][0] > e) {
            if (!placed) { res[m] = malloc(2 * sizeof(int)); res[m][0] = s; res[m][1] = e; m++; placed = true; }
            res[m++] = ivs[i];
        } else {
            if (ivs[i][0] < s) s = ivs[i][0]; // grow merged interval
            if (ivs[i][1] > e) e = ivs[i][1];
        }
    }
    if (!placed) { res[m] = malloc(2 * sizeof(int)); res[m][0] = s; res[m][1] = e; m++; }
    *retSize = m;
    return res;  // return final computed answer
}`,
    },
  ],

  'merge-intervals': [
    {
      title: 'Way 1: Sort by Start + Merge Overlapping End (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

static int cmpStart(const void* a, const void* b) {
    int* const* x = (int* const*)a;
    int* const* y = (int* const*)b;
    return (*x)[0] - (*y)[0]; // sort ascending by start coordinate
}

int** merge(int** ivs, int n, int* colSize, int* retSize, int** retCols) {
    qsort(ivs, n, sizeof(int*), cmpStart);
    int** res = malloc(n * sizeof(int*));  // allocate dynamic array storage on the heap
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (m == 0 || ivs[i][0] > res[m - 1][1]) { // no overlap -> add new interval
            res[m] = malloc(2 * sizeof(int));
            res[m][0] = ivs[i][0]; res[m][1] = ivs[i][1]; m++;
        } else if (ivs[i][1] > res[m - 1][1]) {
            res[m - 1][1] = ivs[i][1]; // extend previous interval's end
        }
    }
    *retCols = malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) (*retCols)[i] = 2;
    *retSize = m;
    return res;
}`,
    },
    {
      title: 'Way 2: In-Place Compaction After Sort (O(1) Extra Space)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpIv(const void* a, const void* b) {
    return (*(int* const*)a)[0] - (*(int* const*)b)[0];  // return final computed answer
}

int mergeInPlace(int** ivs, int n) {
    qsort(ivs, n, sizeof(int*), cmpIv);  // sort elements so duplicates or bounds sit in order
    int write = 0;
    for (int i = 1; i < n; i++) {
        if (ivs[i][0] <= ivs[write][1]) { // overlap -> merge into ivs[write]
            if (ivs[i][1] > ivs[write][1]) ivs[write][1] = ivs[i][1];
        } else {
            ivs[++write] = ivs[i]; // advance write cursor
        }
    }
    return n == 0 ? 0 : write + 1;
}`,
    },
  ],

  'non-overlapping-intervals': [
    {
      title: 'Way 1: Sort by Start & Keep Smaller End (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpStart(const void* a, const void* b) {
    return (*(int* const*)a)[0] - (*(int* const*)b)[0];  // return final computed answer
}

int eraseOverlapIntervals(int** ivs, int n, int* colSize) {
    qsort(ivs, n, sizeof(int*), cmpStart);
    int removed = 0, prevEnd = ivs[0][1];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        if (ivs[i][0] >= prevEnd) {
            prevEnd = ivs[i][1]; // non-overlapping -> advance prevEnd
        } else {
            removed++; // overlap -> drop whichever finishes later
            if (ivs[i][1] < prevEnd) prevEnd = ivs[i][1];
        }
    }
    return removed;
}`,
    },
    {
      title: 'Way 2: Sort by End Time & Count Max Kept (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpEnd(const void* a, const void* b) {
    return (*(int* const*)a)[1] - (*(int* const*)b)[1]; // earliest ending first
}

int eraseOverlapIntervals(int** ivs, int n, int* colSize) {
    qsort(ivs, n, sizeof(int*), cmpEnd);  // sort elements so duplicates or bounds sit in order
    int kept = 1, end = ivs[0][1];
    for (int i = 1; i < n; i++) {
        if (ivs[i][0] >= end) { // compatible interval -> keep it
            kept++;
            end = ivs[i][1];
        }
    }
    return n - kept;  // return final computed answer
}`,
    },
  ],

  'meeting-rooms': [
    {
      title: 'Way 1: Sort by Start & Check Adjacent Overlap (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int cmpStart(const void* a, const void* b) {
    return (*(int* const*)a)[0] - (*(int* const*)b)[0];  // return final computed answer
}

bool canAttendMeetings(int** intervals, int n, int* colSize) {
    qsort(intervals, n, sizeof(int*), cmpStart);
    for (int i = 1; i < n; i++) {
        if (intervals[i][0] < intervals[i - 1][1]) return false; // overlap found
    }
    return true;  // all checks passed — return true
}`,
    },
    {
      title: 'Way 2: Pairwise Overlap Check (Easiest Without Sorting)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdbool.h>

bool canAttendMeetings(int** ivs, int n, int* colSize) {
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        for (int j = i + 1; j < n; j++) {
            // Two intervals overlap iff each starts before the other ends
            if (ivs[i][0] < ivs[j][1] && ivs[j][0] < ivs[i][1]) return false;
        }
    }
    return true;  // all checks passed — return true
}`,
    },
  ],

  'meeting-rooms-ii': [
    {
      title: 'Way 1: Separate Sorted Start & End Arrays (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

static int cmpInt(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

int minMeetingRooms(int** ivs, int n, int* colSize) {
    int *starts = malloc(n * sizeof(int)), *ends = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) { starts[i] = ivs[i][0]; ends[i] = ivs[i][1]; }
    qsort(starts, n, sizeof(int), cmpInt);
    qsort(ends, n, sizeof(int), cmpInt);  // sort elements so duplicates or bounds sit in order
    int rooms = 0, best = 0, s = 0, e = 0;
    while (s < n) {
        if (starts[s] < ends[e]) { rooms++; s++; if (rooms > best) best = rooms; } // need room
        else { rooms--; e++; } // meeting ended -> free room
    }
    free(starts); free(ends);  // free temporary heap memory to prevent leaks
    return best;
}`,
    },
    {
      title: 'Way 2: Event Sweep (+1 Start, -1 End) (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int t, delta; } Ev;
static int cmpEv(const void* a, const void* b) {
    const Ev *x = (const Ev*)a, *y = (const Ev*)b;
    return x->t != y->t ? x->t - y->t : x->delta - y->delta; // end (-1) before start (+1)
}

int minMeetingRooms(int** ivs, int n, int* colSize) {
    Ev* ev = malloc(2 * n * sizeof(Ev));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) { ev[2 * i] = (Ev){ivs[i][0], 1}; ev[2 * i + 1] = (Ev){ivs[i][1], -1}; }
    qsort(ev, 2 * n, sizeof(Ev), cmpEv);  // sort elements so duplicates or bounds sit in order
    int cur = 0, best = 0;
    for (int i = 0; i < 2 * n; i++) { cur += ev[i].delta; if (cur > best) best = cur; }
    free(ev);  // free temporary heap memory to prevent leaks
    return best;
}`,
    },
  ],

  'minimum-interval-to-include-each-query': [
    {
      title: 'Way 1: Sort Queries & Intervals + Min-Heap (Optimal)',
      complexity: 'Time O(n log n + q log q) · Space O(n + q)',
      code: `#include <stdlib.h>

typedef struct { int q, idx; } QItem;
typedef struct { int len, end; } HeapNode;
static int cmpIv(const void* a, const void* b) { return (*(int* const*)a)[0] - (*(int* const*)b)[0]; }
static int cmpQ(const void* a, const void* b) { return ((const QItem*)a)->q - ((const QItem*)b)->q; }

int* minInterval(int** ivs, int n, int* colSize, int* queries, int qn, int* retSize) {
    qsort(ivs, n, sizeof(int*), cmpIv);  // sort elements so duplicates or bounds sit in order
    QItem* qs = malloc(qn * sizeof(QItem));
    for (int i = 0; i < qn; i++) qs[i] = (QItem){queries[i], i};
    qsort(qs, qn, sizeof(QItem), cmpQ);  // sort elements so duplicates or bounds sit in order
    HeapNode* h = malloc((n + 1) * sizeof(HeapNode));
    int* res = malloc(qn * sizeof(int));  // allocate dynamic array storage on the heap
    int hSz = 0, ivIdx = 0;
    for (int k = 0; k < qn; k++) {
        int q = qs[k].q;
        while (ivIdx < n && ivs[ivIdx][0] <= q) {
            int p = hSz++;
            h[p] = (HeapNode){ivs[ivIdx][1] - ivs[ivIdx][0] + 1, ivs[ivIdx][1]};
            while (p > 0 && h[(p - 1) / 2].len > h[p].len) {
                HeapNode t = h[p]; h[p] = h[(p - 1) / 2]; h[(p - 1) / 2] = t; p = (p - 1) / 2;
            }
            ivIdx++;
        }
        while (hSz > 0 && h[0].end < q) { // pop expired intervals
            h[0] = h[--hSz]; int p = 0;
            while (2 * p + 1 < hSz) {
                int c = 2 * p + 1;
                if (c + 1 < hSz && h[c + 1].len < h[c].len) c++;
                if (h[p].len <= h[c].len) break;
                HeapNode t = h[p]; h[p] = h[c]; h[c] = t; p = c;
            }
        }
        res[qs[k].idx] = (hSz > 0) ? h[0].len : -1;
    }
    free(qs); free(h);
    *retSize = qn;
    return res;
}`,
    },
    {
      title: 'Way 2: Direct Scan per Query (Easiest)',
      complexity: 'Time O(q · n) · Space O(q)',
      code: `#include <limits.h>
#include <stdlib.h>

int* minInterval(int** ivs, int n, int* colSize, int* queries, int qn, int* retSize) {
    int* res = malloc(qn * sizeof(int));  // allocate dynamic array storage on the heap
    for (int k = 0; k < qn; k++) {
        int best = INT_MAX, q = queries[k];
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            if (ivs[i][0] <= q && q <= ivs[i][1]) {
                int len = ivs[i][1] - ivs[i][0] + 1;
                if (len < best) best = len; // keep shortest covering interval
            }
        }
        res[k] = (best == INT_MAX) ? -1 : best;
    }
    *retSize = qn;
    return res;  // return final computed answer
}`,
    },
  ],

  // ================= MATH & GEOMETRY (8) =================
  'rotate-image': [
    {
      title: 'Way 1: Transpose + Reverse Each Row (Optimal & Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `void rotate(int** matrix, int n, int* colSize) {
    for (int r = 0; r < n; r++) {  // loop through each row or index in sequence
        for (int c = r + 1; c < n; c++) {
            int t = matrix[r][c]; matrix[r][c] = matrix[c][r]; matrix[c][r] = t; // transpose
        }
    }
    for (int r = 0; r < n; r++) {
        for (int l = 0, ri = n - 1; l < ri; l++, ri--) {
            int t = matrix[r][l]; matrix[r][l] = matrix[r][ri]; matrix[r][ri] = t; // mirror row
        }
    }
}`,
    },
    {
      title: 'Way 2: Layer-by-Layer 4-Corner Ring Rotation',
      complexity: 'Time O(n²) · Space O(1)',
      code: `void rotate(int** m, int n, int* colSize) {
    for (int l = 0, r = n - 1; l < r; l++, r--) {  // advance left pointer inward
        for (int i = 0; i < r - l; i++) {  // scan through each element one step at a time
            int topLeft = m[l][l + i]; // rotate 4 cells clockwise
            m[l][l + i] = m[r - i][l];
            m[r - i][l] = m[r][r - i];
            m[r][r - i] = m[l + i][r];
            m[l + i][r] = topLeft;
        }
    }
}`,
    },
  ],

  'spiral-matrix': [
    {
      title: 'Way 1: 4-Boundary Shrinking Box (Optimal)',
      complexity: 'Time O(R · C) · Space O(1)',
      code: `#include <stdlib.h>

int* spiralOrder(int** m, int R, int* colSize, int* retSize) {
    int C = colSize[0], *res = malloc(R * C * sizeof(int)), idx = 0;
    int top = 0, bot = R - 1, left = 0, right = C - 1;
    while (top <= bot && left <= right) {
        for (int c = left; c <= right; c++) res[idx++] = m[top][c]; top++; // top row
        for (int r = top; r <= bot; r++) res[idx++] = m[r][right]; right--; // right col
        if (top <= bot) { for (int c = right; c >= left; c--) res[idx++] = m[bot][c]; bot--; } // bottom row
        if (left <= right) { for (int r = bot; r >= top; r--) res[idx++] = m[r][left]; left++; } // left col
    }
    *retSize = idx;
    return res;
}`,
    },
    {
      title: 'Way 2: Direction Turning Simulation (Easiest to Trace)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int* spiralOrder(int** m, int R, int* colSize, int* retSize) {
    int C = colSize[0], total = R * C;
    int* res = malloc(total * sizeof(int));  // allocate dynamic array storage on the heap
    bool* vis = calloc(total, sizeof(bool));
    int dr[4] = {0, 1, 0, -1}, dc[4] = {1, 0, -1, 0}; // right, down, left, up
    int r = 0, c = 0, d = 0;
    for (int k = 0; k < total; k++) {  // scan through each element one step at a time
        res[k] = m[r][c]; vis[r * C + c] = true;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nc < 0 || nr >= R || nc >= C || vis[nr * C + nc]) d = (d + 1) % 4; // turn right
        r += dr[d]; c += dc[d];
    }
    free(vis);
    *retSize = total;
    return res;
}`,
    },
  ],

  'set-matrix-zeroes': [
    {
      title: 'Way 1: Row & Col Flag Arrays (Easiest)',
      complexity: 'Time O(R · C) · Space O(R + C)',
      code: `#include <stdbool.h>
#include <stdlib.h>

void setZeroes(int** m, int R, int* colSize) {
    int C = colSize[0];
    bool* zRow = calloc(R, sizeof(bool));  // allocate dynamic array storage on the heap
    bool* zCol = calloc(C, sizeof(bool));
    for (int r = 0; r < R; r++)  // loop through each row or index in sequence
        for (int c = 0; c < C; c++)
            if (m[r][c] == 0) { zRow[r] = true; zCol[c] = true; } // mark row and col
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            if (zRow[r] || zCol[c]) m[r][c] = 0;
    free(zRow); free(zCol);
}`,
    },
    {
      title: 'Way 2: First Row & Col as In-Place Markers (Optimal O(1) Space)',
      complexity: 'Time O(R · C) · Space O(1)',
      code: `#include <stdbool.h>

void setZeroes(int** m, int R, int* colSize) {
    int C = colSize[0];
    bool row0Zero = false;
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {  // scan through each element one step at a time
            if (m[r][c] == 0) {
                m[0][c] = 0; // mark column c in top row
                if (r > 0) m[r][0] = 0; else row0Zero = true;
            }
        }
    }
    for (int r = 1; r < R; r++)  // loop through each row or index in sequence
        for (int c = 1; c < C; c++)
            if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0;
    if (m[0][0] == 0) for (int r = 0; r < R; r++) m[r][0] = 0;
    if (row0Zero) for (int c = 0; c < C; c++) m[0][c] = 0;
}`,
    },
  ],

  'happy-number': [
    {
      title: 'Way 1: Floyd Fast & Slow Cycle Detection (Optimal O(1) Space)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <stdbool.h>

static int nextNum(int n) {
    int sum = 0;
    while (n > 0) { int d = n % 10; sum += d * d; n /= 10; } // sum of squared digits
    return sum;  // return final computed answer
}

bool isHappy(int n) {
    int slow = n, fast = nextNum(n);  // slow/fast pointers move at 1x and 2x speed
    while (fast != 1 && slow != fast) {
        slow = nextNum(slow);
        fast = nextNum(nextNum(fast)); // detect cycle without hash set
    }
    return fast == 1;
}`,
    },
    {
      title: 'Way 2: Stop at Unhappy Cycle Value 4 (Easiest Math)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <stdbool.h>

bool isHappy(int n) {
    // Every unhappy number eventually enters the single 4 -> 16 -> 37 -> ... cycle
    while (n != 1 && n != 4) {  // repeat step until stopping condition is met
        int sum = 0;
        while (n > 0) { int d = n % 10; sum += d * d; n /= 10; }
        n = sum;
    }
    return n == 1;  // return final computed answer
}`,
    },
  ],

  'plus-one': [
    {
      title: 'Way 1: Reverse Walk Stopping on First < 9 (Optimal)',
      complexity: 'Time O(n) · Space O(1) avg',
      code: `#include <stdlib.h>
#include <string.h>

int* plusOne(int* digits, int n, int* returnSize) {
    for (int i = n - 1; i >= 0; i--) {  // scan through each element one step at a time
        if (digits[i] < 9) {
            digits[i]++; // simple increment, no further carry
            int* res = malloc(n * sizeof(int));
            memcpy(res, digits, n * sizeof(int));
            *returnSize = n;
            return res;
        }
        digits[i] = 0; // 9 wraps to 0 and carries 1 left
    }
    int* res = calloc(n + 1, sizeof(int)); // all 9s -> e.g. 999 -> 1000
    res[0] = 1;
    *returnSize = n + 1;
    return res;
}`,
    },
    {
      title: 'Way 2: Explicit Carry Variable Loop (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* plusOne(int* digits, int n, int* returnSize) {
    int* res = malloc((n + 1) * sizeof(int));  // allocate dynamic array storage on the heap
    int carry = 1;
    for (int i = n - 1; i >= 0; i--) {  // scan through each element one step at a time
        int sum = digits[i] + carry;
        res[i + 1] = sum % 10;
        carry = sum / 10;
    }
    if (carry) { res[0] = 1; *returnSize = n + 1; return res; }
    for (int i = 0; i < n; i++) res[i] = res[i + 1]; // shift left when no overflow
    *returnSize = n;
    return res;
}`,
    },
  ],

  'powx-n': [
    {
      title: 'Way 1: Iterative Binary Exponentiation (Optimal O(1) Space)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `double myPow(double x, int n) {
    long exp = n; // long avoids overflow when n == INT_MIN
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
    double ans = 1.0;
    while (exp > 0) {
        if (exp & 1) ans *= x; // multiply odd power bit into answer
        x *= x;                // square base
        exp >>= 1;
    }
    return ans;
}`,
    },
    {
      title: 'Way 2: Recursive Divide & Conquer Power (Easiest)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `static double fastPow(double x, long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2); // compute x^(n/2) once
    return (n % 2 == 0) ? half * half : half * half * x;  // return final computed answer
}

double myPow(double x, int n) {
    long exp = n;
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
    return fastPow(x, exp);  // return final computed answer
}`,
    },
  ],

  'multiply-strings': [
    {
      title: 'Way 1: Grade-School Position Array i + j (Optimal)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `#include <stdlib.h>
#include <string.h>

char* multiply(const char* a, const char* b) {
    if (a[0] == '0' || b[0] == '0') return strdup("0");
    int m = strlen(a), n = strlen(b);
    int* pos = calloc(m + n, sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = m - 1; i >= 0; i--) {
        for (int j = n - 1; j >= 0; j--) {
            int mul = (a[i] - '0') * (b[j] - '0');
            int sum = mul + pos[i + j + 1];
            pos[i + j + 1] = sum % 10; // low digit
            pos[i + j] += sum / 10;    // carry to higher position
        }
    }
    char* res = malloc(m + n + 1);
    int idx = 0, p = (pos[0] == 0) ? 1 : 0; // skip optional leading zero
    while (p < m + n) res[idx++] = (char)('0' + pos[p++]);
    res[idx] = '\\0';
    free(pos);
    return res;
}`,
    },
    {
      title: 'Way 2: Multiply & Defer Carry Pass Until End (Easiest)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `#include <stdlib.h>
#include <string.h>

char* multiply(const char* a, const char* b) {
    if (a[0] == '0' || b[0] == '0') return strdup("0");
    int m = strlen(a), n = strlen(b);
    int* acc = calloc(m + n, sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = m - 1; i >= 0; i--)
        for (int j = n - 1; j >= 0; j--)
            acc[i + j + 1] += (a[i] - '0') * (b[j] - '0'); // raw digit products

    for (int k = m + n - 1; k > 0; k--) { acc[k - 1] += acc[k] / 10; acc[k] %= 10; } // propagate carries
    char* out = malloc(m + n + 1);
    int k = acc[0] == 0 ? 1 : 0, p = 0;
    while (k < m + n) out[p++] = (char)('0' + acc[k++]);
    out[p] = '\\0'; free(acc); return out;  // free temporary heap memory to prevent leaks
}`,
    },
  ],

  'detect-squares': [
    {
      title: 'Way 1: 1001x1001 Grid Count + Diagonal Partner Lookup (Optimal)',
      complexity: 'Time O(1) add, O(N) count · Space O(1001²)',
      code: `#include <stdlib.h>

typedef struct {
    int cnt[1001][1001]; // frequency of each (x, y) point
    int pts[3005][2];
    int n;
} DetectSquares;

void detectSquaresAdd(DetectSquares* obj, int* p, int size) {
    obj->cnt[p[0]][p[1]]++;
    obj->pts[obj->n][0] = p[0]; obj->pts[obj->n][1] = p[1];
    obj->n++;
}

int detectSquaresCount(DetectSquares* obj, int* q, int size) {
    int qx = q[0], qy = q[1], total = 0;
    for (int i = 0; i < obj->n; i++) {  // scan through each element one step at a time
        int px = obj->pts[i][0], py = obj->pts[i][1];
        if (abs(px - qx) != abs(py - qy) || px == qx) continue; // must form non-zero square diagonal
        total += obj->cnt[qx][py] * obj->cnt[px][qy];           // multiply other two corners
    }
    return total;
}`,
    },
    {
      title: 'Way 2: Scan Unique Y-Coordinates Sharing X (Compact)',
      complexity: 'Time O(N) count · Space O(1001²)',
      code: `#include <stdlib.h>

int countSameX(int cnt[1001][1001], int qx, int qy) {
    int total = 0;
    for (int y = 0; y <= 1000; y++) {  // scan through each element one step at a time
        if (y == qy || cnt[qx][y] == 0) continue;
        int side = abs(y - qy);
        if (qx - side >= 0)   total += cnt[qx][y] * cnt[qx - side][qy] * cnt[qx - side][y]; // square left
        if (qx + side <= 1000) total += cnt[qx][y] * cnt[qx + side][qy] * cnt[qx + side][y]; // square right
    }
    return total;
}`,
    },
  ],

  // ================= BIT MANIPULATION (7) =================
  'single-number': [
    {
      title: 'Way 1: XOR Cancellation (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int singleNumber(int* nums, int n) {
    int res = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        res ^= nums[i]; // duplicate pairs cancel out (a ^ a = 0)
    }
    return res;
}`,
    },
    {
      title: 'Way 2: Sort & Check Pairs (Easiest Alternative)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

int singleNumber(int* nums, int n) {
    qsort(nums, n, sizeof(int), cmpInt);  // sort elements so duplicates or bounds sit in order
    for (int i = 0; i + 1 < n; i += 2) {
        if (nums[i] != nums[i + 1]) return nums[i]; // unpaired element
    }
    return nums[n - 1];  // return final computed answer
}`,
    },
  ],

  'number-of-1-bits': [
    {
      title: 'Way 1: Brian Kernighan Clear Lowest Bit (Optimal)',
      complexity: 'Time O(set bits) · Space O(1)',
      code: `#include <stdint.h>

int hammingWeight(uint32_t n) {
    int count = 0;
    while (n) {  // repeat step until stopping condition is met
        n &= (n - 1); // strips the lowest 1-bit in a single step
        count++;
    }
    return count;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Check Lowest Bit & Shift 32 Times (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <stdint.h>

int hammingWeight(uint32_t n) {
    int count = 0;
    for (int i = 0; i < 32; i++) {  // scan through each element one step at a time
        count += (n & 1u); // add 1 if lowest bit is set
        n >>= 1;
    }
    return count;  // return final computed answer
}`,
    },
  ],

  'counting-bits': [
    {
      title: 'Way 1: Bit-Shift DP (dp[i >> 1] + (i & 1)) (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* countBits(int n, int* returnSize) {
    int* dp = malloc((n + 1) * sizeof(int));  // allocate dynamic array storage on the heap
    dp[0] = 0;
    for (int i = 1; i <= n; i++) {
        dp[i] = dp[i >> 1] + (i & 1); // bits of i/2 plus parity bit
    }
    *returnSize = n + 1;
    return dp;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Count Bits Directly per Integer (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

int* countBits(int n, int* returnSize) {
    int* res = malloc((n + 1) * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 0; i <= n; i++) {
        int x = i, ones = 0;
        while (x) { x &= (x - 1); ones++; } // count set bits of i
        res[i] = ones;
    }
    *returnSize = n + 1;
    return res;  // return final computed answer
}`,
    },
  ],

  'reverse-bits': [
    {
      title: 'Way 1: Shift & Append Loop (Easiest & Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <stdint.h>

uint32_t reverseBits(uint32_t n) {
    uint32_t res = 0;
    for (int i = 0; i < 32; i++) {  // scan through each element one step at a time
        res = (res << 1) | (n & 1u); // push lowest bit of n onto res
        n >>= 1;
    }
    return res;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Parallel Bit Swaps in O(log 32) Steps',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <stdint.h>

uint32_t reverseBits(uint32_t n) {
    n = (n >> 16) | (n << 16);                                     // swap 16-bit halves
    n = ((n & 0xff00ff00u) >> 8) | ((n & 0x00ff00ffu) << 8);      // swap adjacent bytes
    n = ((n & 0xf0f0f0f0u) >> 4) | ((n & 0x0f0f0f0fu) << 4);      // swap 4-bit nibbles
    n = ((n & 0xccccccccu) >> 2) | ((n & 0x33333333u) << 2);      // swap 2-bit pairs
    n = ((n & 0xaaaaaaaau) >> 1) | ((n & 0x55555555u) << 1);      // swap adjacent single bits
    return n;  // return reversed 32-bit integer
}`,
    },
  ],

  'missing-number': [
    {
      title: 'Way 1: XOR With Indices 0..n (Optimal & Overflow-Free)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int missingNumber(int* nums, int n) {
    int ans = n; // include n since indices only run 0..n-1
    for (int i = 0; i < n; i++) {
        ans ^= i ^ nums[i]; // matching values cancel out
    }
    return ans;
}`,
    },
    {
      title: 'Way 2: Gauss Sum Formula (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int missingNumber(int* nums, int n) {
    long expected = (long)n * (n + 1) / 2; // sum of 0..n
    long actual = 0;
    for (int i = 0; i < n; i++) actual += nums[i];
    return (int)(expected - actual); // difference is missing value
}`,
    },
  ],

  'sum-of-two-integers': [
    {
      title: 'Way 1: Half-Adder XOR + Shifted Carry (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `int getSum(int a, int b) {
    while (b != 0) {  // repeat step until stopping condition is met
        unsigned int carry = (unsigned int)(a & b) << 1; // unsigned shift avoids UB
        a = a ^ b; // sum without carry
        b = (int)carry;
    }
    return a;
}`,
    },
    {
      title: 'Way 2: Recursive Bitwise Addition (Clean Alternative)',
      complexity: 'Time O(1) · Space O(1)',
      code: `int getSum(int a, int b) {
    if (b == 0) return a; // no carry remaining
    unsigned int carry = (unsigned int)(a & b) << 1;
    return getSum(a ^ b, (int)carry); // add sum-bits and carry-bits
}`,
    },
  ],

  'reverse-integer': [
    {
      title: 'Way 1: Pop Digit + Overflow Check Before Multiplying (Optimal)',
      complexity: 'Time O(log10 n) · Space O(1)',
      code: `#include <limits.h>

int reverse(int x) {
    int rev = 0;
    while (x != 0) {  // repeat step until stopping condition is met
        int d = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && d > 7)) return 0;  // +overflow
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && d < -8)) return 0; // -overflow
        rev = rev * 10 + d;
    }
    return rev;
}`,
    },
    {
      title: 'Way 2: Accumulate in 64-Bit Long & Bounds Check (Easiest)',
      complexity: 'Time O(log10 n) · Space O(1)',
      code: `#include <limits.h>

int reverse(int x) {
    long long rev = 0;
    while (x != 0) {  // repeat step until stopping condition is met
        rev = rev * 10 + (x % 10); // build reversed integer in 64-bit variable
        x /= 10;
    }
    return (rev > INT_MAX || rev < INT_MIN) ? 0 : (int)rev; // 0 on 32-bit overflow
}`,
    },
  ],
};
