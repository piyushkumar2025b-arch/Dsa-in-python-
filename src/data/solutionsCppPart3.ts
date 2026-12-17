import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_CPP_PART_3: Record<string, SolutionApproach[]> = {
  // ================= 1-D DYNAMIC PROGRAMMING (12) =================
  'climbing-stairs': [
    {
      title: 'Way 1: Rolling Fibonacci Variables (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;  // early return once base or match condition is met
        int prev2 = 1, prev1 = 2; // ways for step 1 and step 2
        for (int i = 3; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1; prev1 = cur;
        }
        return prev1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 1D DP Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int climbStairs(int n) {
        if (n <= 2) return n;  // early return once base or match condition is met
        vector<int> dp(n + 1);
        dp[1] = 1; dp[2] = 2;
        for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2]; // sum previous two steps
        return dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'min-cost-climbing-stairs': [
    {
      title: 'Way 1: Rolling Min Cost (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minCostClimbingStairs(vector<int>& cost) {
        int prev2 = 0, prev1 = 0; // free to start at index 0 or 1
        // scan through each element one step at a time
        for (size_t i = 2; i <= cost.size(); i++) {
            int cur = min(prev1 + cost[i - 1], prev2 + cost[i - 2]);
            prev2 = prev1; prev1 = cur;
        }
        return prev1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 1D DP Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minCostClimbingStairs(vector<int>& cost) {
        int n = cost.size();
        vector<int> dp(n + 1, 0);
        for (int i = 2; i <= n; i++) {  // scan through each element one step at a time
            dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2]); // cheaper jump
        }
        return dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'house-robber': [
    {
      title: 'Way 1: Rolling Rob vs Skip (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int rob(vector<int>& nums) {
        int prev2 = 0, prev1 = 0;
        for (int n : nums) {  // scan through each element one step at a time
            int cur = max(n + prev2, prev1); // rob current + skip neighbor vs skip current
            prev2 = prev1; prev1 = cur;
        }
        return prev1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 1D DP Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int rob(vector<int>& nums) {
        // early return once base or match condition is met
        if (nums.size() == 1) return nums[0];
        vector<int> dp(nums.size());
        dp[0] = nums[0]; dp[1] = max(nums[0], nums[1]);  // update best value seen so far
        for (size_t i = 2; i < nums.size(); i++) {
            dp[i] = max(dp[i - 1], nums[i] + dp[i - 2]); // skip or rob house i
        }
        return dp.back();  // return final computed answer
    }
};`,
    },
  ],

  'house-robber-ii': [
    {
      title: 'Way 1: Max of Linear [0..n-2] and [1..n-1] (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    int robRange(vector<int>& nums, int l, int r) {
        int p2 = 0, p1 = 0;
        // loop through each row or index in sequence
        for (int i = l; i <= r; i++) { int cur = max(nums[i] + p2, p1); p2 = p1; p1 = cur; }
        return p1;  // return final computed answer
    }
public:
    int rob(vector<int>& nums) {
        int n = nums.size();
        if (n == 1) return nums[0];  // early return once base or match condition is met
        return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1)); // never take both ends
    }
};`,
    },
    {
      title: 'Way 2: Memoized Top-Down Helper',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    int solve(vector<int>& a, int i, int end, vector<int>& memo) {
        if (i > end) return 0;  // early return once base or match condition is met
        if (memo[i] != -1) return memo[i]; // reuse cached subproblem
        return memo[i] = max(a[i] + solve(a, i + 2, end, memo), solve(a, i + 1, end, memo)); // rob vs skip
    }
public:
    int rob(vector<int>& nums) {
        int n = nums.size(); if (n == 1) return nums[0];
        vector<int> m1(n, -1), m2(n, -1);
        // update best value seen so far
        return max(solve(nums, 0, n - 2, m1), solve(nums, 1, n - 1, m2));
    }
};`,
    },
  ],

  'longest-palindromic-substring': [
    {
      title: 'Way 1: Expand Around Each Center (Optimal O(1) Space)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <string>
using namespace std;

class Solution {
public:
    string longestPalindrome(string s) {
        int n = s.size(), start = 0, bestLen = 1;
        auto expand = [&](int l, int r) {
            // repeat step until stopping condition is met
            while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
            if (r - l - 1 > bestLen) { bestLen = r - l - 1; start = l + 1; }
        };
        for (int i = 0; i < n; i++) {
            expand(i, i);     // odd-length center
            expand(i, i + 1); // even-length center
        }
        return s.substr(start, bestLen);  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 2D DP Palindrome Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string longestPalindrome(string s) {
        int n = s.size(), start = 0, bestLen = 1;
        vector<vector<bool>> dp(n, vector<bool>(n, false));
        for (int r = 0; r < n; r++) {  // loop through each row or index in sequence
            for (int l = r; l >= 0; l--) {  // scan through each element one step at a time
                if (s[l] == s[r] && (r - l <= 2 || dp[l + 1][r - 1])) { // valid palindrome
                    dp[l][r] = true;
                    if (r - l + 1 > bestLen) { bestLen = r - l + 1; start = l; }
                }
            }
        }
        return s.substr(start, bestLen);  // return final computed answer
    }
};`,
    },
  ],

  'palindromic-substrings': [
    {
      title: 'Way 1: Expand Around Center (Optimal O(1) Space)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <string>
using namespace std;

class Solution {
    int expand(const string& s, int l, int r) {
        int cnt = 0;
        // repeat step until stopping condition is met
        while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { cnt++; l--; r++; }
        return cnt;  // return final computed answer
    }
public:
    int countSubstrings(string s) {
        int total = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            total += expand(s, i, i) + expand(s, i, i + 1); // odd + even centers
        }
        return total;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 2D DP Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int countSubstrings(string s) {
        int n = s.size(), cnt = 0;
        vector<vector<bool>> dp(n, vector<bool>(n, false));
        for (int r = 0; r < n; r++)  // loop through each row or index in sequence
            for (int l = r; l >= 0; l--)
                if (s[l] == s[r] && (r - l <= 2 || dp[l + 1][r - 1])) { dp[l][r] = true; cnt++; } // count palindrome s[l..r]
        return cnt;  // return final computed answer
    }
};`,
    },
  ],

  'decode-ways': [
    {
      title: 'Way 1: Rolling DP Variables (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <string>
using namespace std;

class Solution {
public:
    int numDecodings(string s) {
        if (s[0] == '0') return 0;  // early return once base or match condition is met
        int prev2 = 1, prev1 = 1;
        for (size_t i = 1; i < s.size(); i++) {
            int cur = (s[i] != '0') ? prev1 : 0; // single digit 1..9
            int two = stoi(s.substr(i - 1, 2));
            if (two >= 10 && two <= 26) cur += prev2; // two-digit 10..26
            prev2 = prev1; prev1 = cur;
        }
        return prev1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 1D DP Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int numDecodings(string s) {
        int n = s.size();
        vector<int> dp(n + 1, 0);
        dp[n] = 1; // empty suffix has 1 way
        for (int i = n - 1; i >= 0; i--) {
            if (s[i] == '0') continue;
            dp[i] = dp[i + 1];  // combine smaller subproblem answers into DP state
            if (i + 1 < n && (s[i] == '1' || (s[i] == '2' && s[i + 1] <= '6'))) {
                dp[i] += dp[i + 2]; // valid 2-digit jump
            }
        }
        return dp[0];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'coin-change': [
    {
      title: 'Way 1: Bottom-Up 1D DP (Optimal)',
      complexity: 'Time O(amount · coins) · Space O(amount)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1); // amount + 1 acts as infinity
        dp[0] = 0;  // combine smaller subproblem answers into DP state
        for (int a = 1; a <= amount; a++) {  // scan through each element one step at a time
            for (int c : coins) if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
    },
    {
      title: 'Way 2: BFS Shortest Coin Steps (Easiest Intuition)',
      complexity: 'Time O(amount · coins) · Space O(amount)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        if (amount == 0) return 0;  // early return once base or match condition is met
        vector<bool> vis(amount + 1, false); vis[0] = true;
        queue<int> q({0});  // FIFO queue for level-by-level / BFS traversal
        int steps = 0;
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            steps++;
            for (int sz = q.size(); sz > 0; sz--) {
                int cur = q.front(); q.pop();
                for (int c : coins) {
                    if (cur + c == amount) return steps; // shortest path in coins
                    if (cur + c < amount && !vis[cur + c]) { vis[cur + c] = true; q.push(cur + c); }
                }
            }
        }
        return -1;
    }
};`,
    },
  ],

  'maximum-product-subarray': [
    {
      title: 'Way 1: Track Running Min & Max (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int curMin = nums[0], curMax = nums[0], best = nums[0];
        // scan through each element one step at a time
        for (size_t i = 1; i < nums.size(); i++) {
            int x = nums[i];
            if (x < 0) swap(curMax, curMin); // negative flips max and min
            curMax = max(x, curMax * x);
            curMin = min(x, curMin * x);  // update best value seen so far
            best = max(best, curMax);
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Prefix & Suffix Product Sweep (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int n = nums.size(), left = 1, right = 1, best = nums[0];
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            left = (left ? left : 1) * nums[i]; // restart after 0
            right = (right ? right : 1) * nums[n - 1 - i];
            best = max({best, left, right});  // update best value seen so far
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  'word-break': [
    {
      title: 'Way 1: Bottom-Up DP + unordered_set (Optimal)',
      complexity: 'Time O(n²) · Space O(n + dict)',
      code: `#include <string>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        // hash set to track visited items in O(1) time
        unordered_set<string> dict(wordDict.begin(), wordDict.end());
        int n = s.size();
        vector<bool> dp(n + 1, false);
        dp[0] = true; // empty prefix is segmentable
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) {
                if (dp[j] && dict.count(s.substr(j, i - j))) { dp[i] = true; break; } // valid split at j
            }
        }
        return dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: Match Dictionary Words Directly From End (Fast)',
      complexity: 'Time O(n · W · L) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        int n = s.size();
        vector<bool> dp(n + 1, false); dp[n] = true; // empty suffix base case
        for (int i = n - 1; i >= 0; i--) {
            for (const string& w : wordDict) {  // scan through each element one step at a time
                if (i + w.size() <= (size_t)n && dp[i + w.size()] && s.compare(i, w.size(), w) == 0) {
                    dp[i] = true; break; // word w matches at index i
                }
            }
        }
        return dp[0];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'longest-increasing-subsequence': [
    {
      title: 'Way 1: 1D DP Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        int n = nums.size(), best = 1;
        vector<int> dp(n, 1);
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) dp[i] = max(dp[i], dp[j] + 1); // extend LIS ending at j
            }
            best = max(best, dp[i]);  // update best value seen so far
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Tails + lower_bound (Optimal O(n log n))',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tails;
        for (int x : nums) {  // scan through each element one step at a time
            auto it = lower_bound(tails.begin(), tails.end(), x); // first >= x
            if (it == tails.end()) tails.push_back(x);
            else *it = x; // tighten tail value without changing length
        }
        return tails.size();  // return final computed answer
    }
};`,
    },
  ],

  'partition-equal-subset-sum': [
    {
      title: 'Way 1: 1D Subset-Sum DP (Optimal)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        if (total % 2 != 0) return false;  // early return once base or match condition is met
        int target = total / 2;
        // combine smaller subproblem answers into DP state
        vector<bool> dp(target + 1, false); dp[0] = true;
        for (int n : nums) {
            for (int s = target; s >= n; s--) { // reverse order ensures 0/1 usage
                dp[s] = dp[s] || dp[s - n];
            }
        }
        return dp[target];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: std::bitset Shift DP (Ultra-Fast C++ Trick)',
      complexity: 'Time O(n · sum / 64) · Space O(sum / 8)',
      code: `#include <bitset>
#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    bool canPartition(vector<int>& nums) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        if (total % 2 != 0) return false;
        bitset<10001> bits(1); // bit s == 1 iff sum s is reachable
        for (int n : nums) bits |= (bits << n); // shift adds n to all reachable sums
        return bits[total / 2];  // return final computed answer
    }
};`,
    },
  ],

  // ================= 2-D DYNAMIC PROGRAMMING (11) =================
  'unique-paths': [
    {
      title: 'Way 1: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<int> row(n, 1); // first row all 1s
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) row[c] += row[c - 1]; // from top + from left
        }
        return row[n - 1];  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Combinatorics Loop C(m+n-2, min(m,n)-1) (O(1) Space)',
      complexity: 'Time O(min(m, n)) · Space O(1)',
      code: `#include <algorithm>
using namespace std;

class Solution {
public:
    int uniquePaths(int m, int n) {
        int total = m + n - 2, k = min(m, n) - 1;  // update best value seen so far
        long long res = 1;
        for (int i = 1; i <= k; i++) {
            res = res * (total - k + i) / i; // compute binomial coefficient safely
        }
        return (int)res;  // return final computed answer
    }
};`,
    },
  ],

  'longest-common-subsequence': [
    {
      title: 'Way 1: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int longestCommonSubsequence(string a, string b) {
        int m = a.size(), n = b.size();
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = m - 1; i >= 0; i--) {  // scan through each element one step at a time
            for (int j = n - 1; j >= 0; j--) {  // scan through each element one step at a time
                if (a[i] == b[j]) dp[i][j] = 1 + dp[i + 1][j + 1]; // matching char
                else dp[i][j] = max(dp[i + 1][j], dp[i][j + 1]);
            }
        }
        return dp[0][0];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int longestCommonSubsequence(string a, string b) {
        int m = a.size(), n = b.size();
        vector<int> dp(n + 1, 0);
        for (int i = m - 1; i >= 0; i--) {  // scan through each element one step at a time
            int diag = 0; // tracks dp[i+1][j+1]
            for (int j = n - 1; j >= 0; j--) {
                int saved = dp[j];  // combine smaller subproblem answers into DP state
                dp[j] = (a[i] == b[j]) ? (1 + diag) : max(dp[j], dp[j + 1]);
                diag = saved;
            }
        }
        return dp[0];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'best-time-to-buy-and-sell-stock-with-cooldown': [
    {
      title: 'Way 1: 3-State Machine DP (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int hold = -prices[0], sold = 0, rest = 0;
        for (size_t i = 1; i < prices.size(); i++) {
            int prevSold = sold;
            sold = hold + prices[i];              // sell today -> cooldown tomorrow
            hold = max(hold, rest - prices[i]);   // keep holding or buy from rest
            rest = max(rest, prevSold);           // wait or finish cooldown
        }
        return max(sold, rest);  // update best value seen so far
    }
};`,
    },
    {
      title: 'Way 2: Bottom-Up 2D Table dp[day][canBuy] (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int n = prices.size();
        vector<vector<int>> dp(n + 2, vector<int>(2, 0));
        for (int i = n - 1; i >= 0; i--) {  // scan through each element one step at a time
            dp[i][1] = max(-prices[i] + dp[i + 1][0], dp[i + 1][1]); // canBuy=1
            dp[i][0] = max(prices[i] + dp[i + 2][1], dp[i + 1][0]);  // sell jumps +2 (cooldown)
        }
        return dp[0][1];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'coin-change-ii': [
    {
      title: 'Way 1: Coin-Outer 1D DP (Optimal)',
      complexity: 'Time O(coins · amount) · Space O(amount)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int change(int amount, vector<int>& coins) {
        vector<unsigned long long> dp(amount + 1, 0);
        dp[0] = 1;  // combine smaller subproblem answers into DP state
        for (int c : coins) { // outer coin loop prevents counting permutations
            for (int a = c; a <= amount; a++) dp[a] += dp[a - c];
        }
        return (int)dp[amount];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: 2D DP Grid dp[i][a] (Easiest)',
      complexity: 'Time O(coins · amount) · Space O(coins · amount)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int change(int amount, vector<int>& coins) {
        int n = coins.size();
        vector<vector<unsigned long long>> dp(n + 1, vector<unsigned long long>(amount + 1, 0));
        for (int i = 0; i <= n; i++) dp[i][0] = 1; // amount 0 has 1 empty way
        for (int i = 1; i <= n; i++) {  // scan through each element one step at a time
            for (int a = 1; a <= amount; a++) {
                // Skip coin i-1 OR reuse coin i-1
                dp[i][a] = dp[i - 1][a] + (a >= coins[i - 1] ? dp[i][a - coins[i - 1]] : 0);
            }
        }
        return (int)dp[n][amount];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'target-sum': [
    {
      title: 'Way 1: Subset-Sum Transform 1D DP (Optimal)',
      complexity: 'Time O(n · sum) · Space O(sum)',
      code: `#include <cstdlib>
#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    int findTargetSumWays(vector<int>& nums, int target) {
        int total = accumulate(nums.begin(), nums.end(), 0);
        // early return once base or match condition is met
        if (abs(target) > total || (total + target) % 2 != 0) return 0;
        int posSum = (total + target) / 2; // solve subset sum instead of +/- signs
        vector<int> dp(posSum + 1, 0); dp[0] = 1;
        for (int n : nums) {  // scan through each element one step at a time
            for (int s = posSum; s >= n; s--) dp[s] += dp[s - n];
        }
        return dp[posSum];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: Top-Down Memoized DFS (Easiest)',
      complexity: 'Time O(n · sum) · Space O(n · sum)',
      code: `#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    int findTargetSumWays(vector<int>& nums, int target) {
        unordered_map<int, int> dp{{0, 1}}; // sum -> count of expressions
        for (int n : nums) {  // scan through each element one step at a time
            unordered_map<int, int> next;  // hash map for fast O(1) value/index lookups
            for (auto& [s, cnt] : dp) { next[s + n] += cnt; next[s - n] += cnt; }
            dp = move(next);
        }
        return dp[target];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'interleaving-string': [
    {
      title: 'Way 1: 1D Rolling DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    bool isInterleave(string s1, string s2, string s3) {
        int m = s1.size(), n = s2.size();
        if (m + n != (int)s3.size()) return false;
        vector<bool> dp(n + 1, false);
        dp[0] = true;  // combine smaller subproblem answers into DP state
        for (int j = 1; j <= n; j++) dp[j] = dp[j - 1] && s2[j - 1] == s3[j - 1];
        for (int i = 1; i <= m; i++) {  // scan through each element one step at a time
            dp[0] = dp[0] && s1[i - 1] == s3[i - 1];
            for (int j = 1; j <= n; j++) {  // scan through each element one step at a time
                dp[j] = (dp[j] && s1[i - 1] == s3[i + j - 1]) ||
                        (dp[j - 1] && s2[j - 1] == s3[i + j - 1]); // extend from s1 or s2
            }
        }
        return dp[n];
    }
};`,
    },
    {
      title: 'Way 2: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    bool isInterleave(string s1, string s2, string s3) {
        int m = s1.size(), n = s2.size();
        if (m + n != (int)s3.size()) return false;
        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));
        dp[0][0] = true; // empty s1 + empty s2 = empty s3
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i > 0 && s1[i - 1] == s3[i + j - 1]) dp[i][j] = dp[i][j] || dp[i - 1][j]; // take s1
                if (j > 0 && s2[j - 1] == s3[i + j - 1]) dp[i][j] = dp[i][j] || dp[i][j - 1]; // take s2
            }
        }
        return dp[m][n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'longest-increasing-path-in-a-matrix': [
    {
      title: 'Way 1: DFS + Memoization Grid (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    int dfs(vector<vector<int>>& m, int r, int c, vector<vector<int>>& memo) {
        if (memo[r][c]) return memo[r][c]; // cached longest path from (r, c)
        int best = 1;
        for (auto& d : dirs) {  // scan through each element one step at a time
            int nr = r + d[0], nc = c + d[1];
            if (nr >= 0 && nc >= 0 && nr < (int)m.size() && nc < (int)m[0].size() && m[nr][nc] > m[r][c]) {
                best = max(best, 1 + dfs(m, nr, nc, memo));
            }
        }
        return memo[r][c] = best;  // combine smaller subproblem answers into DP state
    }
public:
    int longestIncreasingPath(vector<vector<int>>& matrix) {
        int R = matrix.size(), C = matrix[0].size(), best = 0;
        vector<vector<int>> memo(R, vector<int>(C, 0));
        for (int r = 0; r < R; r++)  // loop through each row or index in sequence
            for (int c = 0; c < C; c++) best = max(best, dfs(matrix, r, c, memo));
        return best;
    }
};`,
    },
    {
      title: 'Way 2: Kahn Topological Peel From Smallest Cells',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int longestIncreasingPath(vector<vector<int>>& m) {
        int R = m.size(), C = m[0].size(), dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        vector<vector<int>> indeg(R, vector<int>(C, 0));
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++)
            for (auto& d : dirs) {  // scan through each element one step at a time
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < R && nc < C && m[nr][nc] < m[r][c]) indeg[r][c]++;
            }
        queue<pair<int, int>> q;  // FIFO queue for level-by-level / BFS traversal
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (indeg[r][c] == 0) q.push({r, c});
        int layers = 0;
        while (!q.empty()) { // BFS layers equal longest increasing path length
            layers++;
            for (int sz = q.size(); sz > 0; sz--) {
                auto [r, c] = q.front(); q.pop();
                for (auto& d : dirs) {  // scan through each element one step at a time
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && m[nr][nc] > m[r][c] && --indeg[nr][nc] == 0)
                        q.push({nr, nc});
                }
            }
        }
        return layers;
    }
};`,
    },
  ],

  'distinct-subsequences': [
    {
      title: 'Way 1: 1D Backward DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int numDistinct(string s, string t) {
        int n = t.size();
        vector<unsigned long long> dp(n + 1, 0);
        dp[0] = 1;  // combine smaller subproblem answers into DP state
        for (char c : s) {  // scan through each element one step at a time
            for (int j = n; j >= 1; j--) {
                if (c == t[j - 1]) dp[j] += dp[j - 1]; // include match in subsequence
            }
        }
        return (int)dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: 2D DP Grid (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int numDistinct(string s, string t) {
        int m = s.size(), n = t.size();
        vector<vector<unsigned long long>> dp(m + 1, vector<unsigned long long>(n + 1, 0));
        for (int i = 0; i <= m; i++) dp[i][0] = 1; // empty target t has 1 match
        for (int i = 1; i <= m; i++) {  // scan through each element one step at a time
            for (int j = 1; j <= n; j++) {
                // Skip s[i-1] plus matching s[i-1] with t[j-1]
                dp[i][j] = dp[i - 1][j] + (s[i - 1] == t[j - 1] ? dp[i - 1][j - 1] : 0);
            }
        }
        return (int)dp[m][n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'edit-distance': [
    {
      title: 'Way 1: 2D DP Table (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int minDistance(string a, string b) {
        int m = a.size(), n = b.size();
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
        for (int i = 0; i <= m; i++) dp[i][0] = i; // delete all
        for (int j = 0; j <= n; j++) dp[0][j] = j; // insert all
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {  // scan through each element one step at a time
                if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
                else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
            }
        }
        return dp[m][n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: 1D Rolling Row DP (Optimal Space)',
      complexity: 'Time O(m · n) · Space O(n)',
      code: `#include <algorithm>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int minDistance(string a, string b) {
        int m = a.size(), n = b.size();
        vector<int> dp(n + 1); iota(dp.begin(), dp.end(), 0);
        for (int i = 1; i <= m; i++) {  // scan through each element one step at a time
            int prevDiag = dp[0]; dp[0] = i;
            for (int j = 1; j <= n; j++) {  // scan through each element one step at a time
                int saved = dp[j];
                if (a[i - 1] == b[j - 1]) dp[j] = prevDiag;
                else dp[j] = 1 + min({dp[j], dp[j - 1], prevDiag}); // delete, insert, replace
                prevDiag = saved;
            }
        }
        return dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'burst-balloons': [
    {
      title: 'Way 1: Bottom-Up Interval DP (Optimal)',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxCoins(vector<int>& nums) {
        int n = nums.size();
        vector<int> a(n + 2, 1);
        // scan through each element one step at a time
        for (int i = 0; i < n; i++) a[i + 1] = nums[i];
        vector<vector<int>> dp(n + 2, vector<int>(n + 2, 0));
        for (int len = 1; len <= n; len++) {  // scan through each element one step at a time
            for (int l = 1; l + len - 1 <= n; l++) {
                int r = l + len - 1;
                for (int k = l; k <= r; k++) { // burst balloon k LAST inside [l..r]
                    dp[l][r] = max(dp[l][r], a[l - 1] * a[k] * a[r + 1] + dp[l][k - 1] + dp[k + 1][r]);
                }
            }
        }
        return dp[1][n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: Top-Down Memoized DFS (Easiest)',
      complexity: 'Time O(n³) · Space O(n²)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    int dfs(vector<int>& a, int l, int r, vector<vector<int>>& memo) {
        if (l > r) return 0;
        if (memo[l][r] != -1) return memo[l][r]; // reuse cached interval
        int best = 0;
        for (int k = l; k <= r; k++) { // pick k as last balloon burst in [l..r]
            best = max(best, a[l - 1] * a[k] * a[r + 1] + dfs(a, l, k - 1, memo) + dfs(a, k + 1, r, memo));
        }
        return memo[l][r] = best;  // combine smaller subproblem answers into DP state
    }
public:
    int maxCoins(vector<int>& nums) {
        vector<int> a = {1}; a.insert(a.end(), nums.begin(), nums.end()); a.push_back(1);
        int n = nums.size();
        vector<vector<int>> memo(n + 2, vector<int>(n + 2, -1));
        return dfs(a, 1, n, memo);  // return final computed answer
    }
};`,
    },
  ],

  'regular-expression-matching': [
    {
      title: 'Way 1: 2D Bottom-Up DP (Optimal)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    bool isMatch(string s, string p) {
        int m = s.size(), n = p.size();
        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));
        dp[m][n] = true;  // combine smaller subproblem answers into DP state
        for (int i = m; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {  // scan through each element one step at a time
                bool first = (i < m) && (s[i] == p[j] || p[j] == '.');
                if (j + 1 < n && p[j + 1] == '*') {
                    dp[i][j] = dp[i][j + 2] || (first && dp[i + 1][j]); // 0 or more repeats
                } else {
                    dp[i][j] = first && dp[i + 1][j + 1];
                }
            }
        }
        return dp[0][0];  // combine smaller subproblem answers into DP state
    }
};`,
    },
    {
      title: 'Way 2: Top-Down Memoized Helper (Easiest)',
      complexity: 'Time O(m · n) · Space O(m · n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    int dfs(const string& s, const string& p, int i, int j, vector<vector<int>>& memo) {
        if (memo[i][j] != -1) return memo[i][j]; // cached state
        if (j == (int)p.size()) return memo[i][j] = (i == (int)s.size());
        bool first = (i < (int)s.size()) && (s[i] == p[j] || p[j] == '.');
        bool ans = (j + 1 < (int)p.size() && p[j + 1] == '*')
            ? (dfs(s, p, i, j + 2, memo) || (first && dfs(s, p, i + 1, j, memo))) // 0 or more repeats
            : (first && dfs(s, p, i + 1, j + 1, memo));
        return memo[i][j] = ans;  // combine smaller subproblem answers into DP state
    }
public:
    bool isMatch(string s, string p) {
        vector<vector<int>> memo(s.size() + 1, vector<int>(p.size() + 1, -1));
        return dfs(s, p, 0, 0, memo);  // return final computed answer
    }
};`,
    },
  ],

  // ================= GREEDY (8) =================
  'maximum-subarray': [
    {
      title: 'Way 1: Kadane Algorithm (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int cur = nums[0], best = nums[0];
        // scan through each element one step at a time
        for (size_t i = 1; i < nums.size(); i++) {
            cur = max(nums[i], cur + nums[i]); // restart fresh or extend prefix
            best = max(best, cur);
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Divide & Conquer Mid Crossing (Classic Alternative)',
      complexity: 'Time O(n log n) · Space O(log n)',
      code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
    int solve(vector<int>& a, int l, int r) {
        if (l == r) return a[l];  // early return once base or match condition is met
        int m = l + (r - l) / 2, sum = 0, lBest = INT_MIN, rBest = INT_MIN;
        // scan through each element one step at a time
        for (int i = m; i >= l; i--) { sum += a[i]; lBest = max(lBest, sum); }
        sum = 0;
        // scan through each element one step at a time
        for (int i = m + 1; i <= r; i++) { sum += a[i]; rBest = max(rBest, sum); }
        return max({solve(a, l, m), solve(a, m + 1, r), lBest + rBest}); // best left, right, or cross
    }
public:
    int maxSubArray(vector<int>& nums) { return solve(nums, 0, (int)nums.size() - 1); }
};`,
    },
  ],

  'jump-game': [
    {
      title: 'Way 1: Greedy Furthest Reach (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    bool canJump(vector<int>& nums) {
        int reach = 0;
        // scan through each element one step at a time
        for (int i = 0; i < (int)nums.size(); i++) {
            if (i > reach) return false; // stranded before index i
            reach = max(reach, i + nums[i]);
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Backward Goal Shifting (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool canJump(vector<int>& nums) {
        int goal = (int)nums.size() - 1;
        // scan through each element one step at a time
        for (int i = (int)nums.size() - 2; i >= 0; i--) {
            if (i + nums[i] >= goal) goal = i; // shift target backward
        }
        return goal == 0;  // return final computed answer
    }
};`,
    },
  ],

  'jump-game-ii': [
    {
      title: 'Way 1: Greedy BFS Window Jumps (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int jump(vector<int>& nums) {
        int jumps = 0, curEnd = 0, farthest = 0;
        // scan through each element one step at a time
        for (int i = 0; i + 1 < (int)nums.size(); i++) {
            farthest = max(farthest, i + nums[i]);
            if (i == curEnd) { jumps++; curEnd = farthest; } // commit next jump
        }
        return jumps;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 1D DP Table (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int jump(vector<int>& nums) {
        int n = nums.size();
        // combine smaller subproblem answers into DP state
        vector<int> dp(n, n + 1); dp[0] = 0;
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            for (int s = 1; s <= nums[i] && i + s < n; s++) {
                dp[i + s] = min(dp[i + s], dp[i] + 1); // relax reachable position
            }
        }
        return dp.back();  // return final computed answer
    }
};`,
    },
  ],

  'gas-station': [
    {
      title: 'Way 1: Single-Pass Tank Reset (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int total = 0, tank = 0, start = 0;
        // scan through each element one step at a time
        for (int i = 0; i < (int)gas.size(); i++) {
            int diff = gas[i] - cost[i];
            total += diff; tank += diff;
            if (tank < 0) { start = i + 1; tank = 0; } // reset candidate start
        }
        return total >= 0 ? start : -1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Brute-Force Simulation From Candidates (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {
        int n = gas.size();
        for (int s = 0; s < n; s++) {  // scan through each element one step at a time
            if (gas[s] < cost[s]) continue;
            int tank = 0, steps = 0;
            while (steps < n) {  // repeat step until stopping condition is met
                int idx = (s + steps) % n;
                tank += gas[idx] - cost[idx];
                if (tank < 0) break; // ran dry
                steps++;
            }
            if (steps == n) return s;  // early return once base or match condition is met
        }
        return -1;
    }
};`,
    },
  ],

  'hand-of-straights': [
    {
      title: 'Way 1: Ordered map Greedy Runs (Optimal & Clean)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <map>
#include <vector>
using namespace std;

class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        if ((int)hand.size() % groupSize != 0) return false;
        map<int, int> cnt; // ordered keys keep smallest remaining card at begin()
        for (int c : hand) cnt[c]++;
        while (!cnt.empty()) {  // repeat step until stopping condition is met
            int start = cnt.begin()->first;
            for (int k = 0; k < groupSize; k++) {
                if (!cnt.count(start + k)) return false; // missing consecutive card
                if (--cnt[start + k] == 0) cnt.erase(start + k);
            }
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Multiset Erase Runs (Easiest STL)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <set>
#include <vector>
using namespace std;

class Solution {
public:
    bool isNStraightHand(vector<int>& hand, int groupSize) {
        // early return once base or match condition is met
        if ((int)hand.size() % groupSize != 0) return false;
        multiset<int> cards(hand.begin(), hand.end());
        while (!cards.empty()) {  // repeat step until stopping condition is met
            int start = *cards.begin();
            for (int k = 0; k < groupSize; k++) {
                auto it = cards.find(start + k); // erase exactly one copy
                if (it == cards.end()) return false;
                cards.erase(it);
            }
        }
        return true;  // all checks passed — return true
    }
};`,
    },
  ],

  'merge-triplets-to-form-target-triplet': [
    {
      title: 'Way 1: Track 3 Target Matches (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool mergeTriplets(vector<vector<int>>& triplets, vector<int>& target) {
        bool a = false, b = false, c = false;
        for (auto& t : triplets) {  // scan through each element one step at a time
            if (t[0] > target[0] || t[1] > target[1] || t[2] > target[2]) continue; // skip oversized
            a |= (t[0] == target[0]); b |= (t[1] == target[1]); c |= (t[2] == target[2]);
        }
        return a && b && c;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Simulate Merging Safe Triplets (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    bool mergeTriplets(vector<vector<int>>& triplets, vector<int>& target) {
        vector<int> cur(3, 0); // running max triplet
        for (auto& t : triplets) {  // scan through each element one step at a time
            if (t[0] <= target[0] && t[1] <= target[1] && t[2] <= target[2]) { // safe to merge
                cur[0] = max(cur[0], t[0]); cur[1] = max(cur[1], t[1]); cur[2] = max(cur[2], t[2]);
            }
        }
        return cur == target;  // return final computed answer
    }
};`,
    },
  ],

  'partition-labels': [
    {
      title: 'Way 1: Last-Seen Index Greedy Cut (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> partitionLabels(string s) {
        int last[26] = {0};  // initialize counts or DP table with starting zeros
        // scan through each element one step at a time
        for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;
        vector<int> res;
        int start = 0, end = 0;
        for (int i = 0; i < (int)s.size(); i++) {
            end = max(end, last[s[i] - 'a']); // expand end to cover s[i]'s last spot
            if (i == end) { res.push_back(end - start + 1); start = i + 1; }
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Merge Character Span Intervals',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> partitionLabels(string s) {
        int last[26] = {0};  // initialize counts or DP table with starting zeros
        for (int i = 0; i < (int)s.size(); i++) last[s[i] - 'a'] = i;
        vector<int> res;
        for (int i = 0; i < (int)s.size();) {  // scan through each element one step at a time
            int end = last[s[i] - 'a'];
            for (int j = i; j <= end; j++) end = max(end, last[s[j] - 'a']); // stretch window
            res.push_back(end - i + 1);
            i = end + 1;
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'valid-parenthesis-string': [
    {
      title: 'Way 1: Greedy Min/Max Open Balance (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
using namespace std;

class Solution {
public:
    bool checkValidString(string s) {
        int lo = 0, hi = 0; // possible range of unmatched '(' count
        for (char c : s) {
            if (c == '(') { lo++; hi++; }
            else if (c == ')') { lo--; hi--; }
            else { lo--; hi++; } // wildcard '*'
            if (hi < 0) return false;
            lo = max(lo, 0);  // update best value seen so far
        }
        return lo == 0;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Two Stacks (Open Indices + Star Indices) (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stack>
#include <string>
using namespace std;

class Solution {
public:
    bool checkValidString(string s) {
        stack<int> opens, stars;  // stack tracks pending elements in LIFO order
        // scan through each element one step at a time
        for (int i = 0; i < (int)s.size(); i++) {
            if (s[i] == '(') opens.push(i);
            else if (s[i] == '*') stars.push(i);
            else if (!opens.empty()) opens.pop();
            else if (!stars.empty()) stars.pop();
            else return false;
        }
        while (!opens.empty() && !stars.empty()) {
            if (opens.top() > stars.top()) return false; // '*' must follow '('
            opens.pop(); stars.pop();
        }
        return opens.empty();  // return final computed answer
    }
};`,
    },
  ],

  // ================= INTERVALS (6) =================
  'insert-interval': [
    {
      title: 'Way 1: 3-Phase Linear Scan (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newIv) {
        vector<vector<int>> res;
        int i = 0, n = intervals.size();
        while (i < n && intervals[i][1] < newIv[0]) res.push_back(intervals[i++]); // before
        while (i < n && intervals[i][0] <= newIv[1]) {
            newIv[0] = min(newIv[0], intervals[i][0]); // merge overlaps
            newIv[1] = max(newIv[1], intervals[i][1]);
            i++;
        }
        res.push_back(newIv);
        while (i < n) res.push_back(intervals[i++]); // after
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Append & Delegate to Merge Intervals (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newIv) {
        intervals.push_back(newIv);
        sort(intervals.begin(), intervals.end()); // sort + merge standard pattern
        vector<vector<int>> res;
        for (auto& iv : intervals) {  // scan through each element one step at a time
            if (res.empty() || iv[0] > res.back()[1]) res.push_back(iv);
            else res.back()[1] = max(res.back()[1], iv[1]);  // update best value seen so far
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'merge-intervals': [
    {
      title: 'Way 1: Sort by Start & Merge End (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        // sort elements so duplicates or bounds sit in order
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> res;
        for (auto& iv : intervals) {
            if (res.empty() || iv[0] > res.back()[1]) res.push_back(iv); // disjoint
            else res.back()[1] = max(res.back()[1], iv[1]);             // extend end
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: In-Place Compaction After Sort (O(1) Extra Space)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& ivs) {
        sort(ivs.begin(), ivs.end());  // sort elements so duplicates or bounds sit in order
        int w = 0;
        // scan through each element one step at a time
        for (size_t i = 1; i < ivs.size(); i++) {
            if (ivs[i][0] <= ivs[w][1]) ivs[w][1] = max(ivs[w][1], ivs[i][1]);
            else ivs[++w] = ivs[i]; // write next merged interval in-place
        }
        ivs.resize(w + 1);
        return ivs;  // return final computed answer
    }
};`,
    },
  ],

  'non-overlapping-intervals': [
    {
      title: 'Way 1: Sort by Start & Keep Smaller End (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        // sort elements so duplicates or bounds sit in order
        sort(intervals.begin(), intervals.end());
        int removed = 0, prevEnd = intervals[0][1];
        // scan through each element one step at a time
        for (size_t i = 1; i < intervals.size(); i++) {
            if (intervals[i][0] >= prevEnd) prevEnd = intervals[i][1];
            else { removed++; prevEnd = min(prevEnd, intervals[i][1]); } // drop longer end
        }
        return removed;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Sort by End & Count Max Kept (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& ivs) {
        // sort elements so duplicates or bounds sit in order
        sort(ivs.begin(), ivs.end(), [](const auto& a, const auto& b) { return a[1] < b[1]; });
        int kept = 1, end = ivs[0][1];
        for (size_t i = 1; i < ivs.size(); i++) {
            if (ivs[i][0] >= end) { kept++; end = ivs[i][1]; } // greedy earliest finish
        }
        return (int)ivs.size() - kept;  // return final computed answer
    }
};`,
    },
  ],

  'meeting-rooms': [
    {
      title: 'Way 1: Sort by Start & Check Adjacent (Optimal)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& intervals) {
        // sort elements so duplicates or bounds sit in order
        sort(intervals.begin(), intervals.end());
        for (size_t i = 1; i < intervals.size(); i++) {
            if (intervals[i][0] < intervals[i - 1][1]) return false; // overlap found
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Pairwise Overlap Check (Easiest Without Sort)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& ivs) {
        for (size_t i = 0; i < ivs.size(); i++)  // scan through each element one step at a time
            for (size_t j = i + 1; j < ivs.size(); j++)
                if (ivs[i][0] < ivs[j][1] && ivs[j][0] < ivs[i][1]) return false; // overlap
        return true;  // all checks passed — return true
    }
};`,
    },
  ],

  'meeting-rooms-ii': [
    {
      title: 'Way 1: Sorted Start & End Two Pointers (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        vector<int> starts, ends;
        // save current item into result/state list
        for (auto& iv : intervals) { starts.push_back(iv[0]); ends.push_back(iv[1]); }
        // sort elements so duplicates or bounds sit in order
        sort(starts.begin(), starts.end()); sort(ends.begin(), ends.end());
        int rooms = 0, best = 0, e = 0;
        for (int s : starts) {
            if (s < ends[e]) rooms++; else e++; // reuse freed room when s >= ends[e]
            best = max(best, rooms);
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Min-Heap of Active End Times (Easiest Intuition)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        // sort elements so duplicates or bounds sit in order
        sort(intervals.begin(), intervals.end());
        priority_queue<int, vector<int>, greater<int>> ends; // earliest ending room on top
        for (auto& iv : intervals) {
            if (!ends.empty() && ends.top() <= iv[0]) ends.pop(); // reuse earliest room
            ends.push(iv[1]);
        }
        return ends.size();  // return final computed answer
    }
};`,
    },
  ],

  'minimum-interval-to-include-each-query': [
    {
      title: 'Way 1: Sort Queries & Intervals + Min-Heap (Optimal)',
      complexity: 'Time O(n log n + q log q) · Space O(n + q)',
      code: `#include <algorithm>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> minInterval(vector<vector<int>>& ivs, vector<int>& queries) {
        sort(ivs.begin(), ivs.end());  // sort elements so duplicates or bounds sit in order
        vector<pair<int, int>> qs;
        for (int i = 0; i < (int)queries.size(); i++) qs.push_back({queries[i], i});
        sort(qs.begin(), qs.end());
        using P = pair<int, int>; // {length, end}
        priority_queue<P, vector<P>, greater<P>> pq;
        vector<int> res(queries.size(), -1);
        size_t i = 0;
        for (auto [q, idx] : qs) {  // scan through each element one step at a time
            while (i < ivs.size() && ivs[i][0] <= q) {
                pq.push({ivs[i][1] - ivs[i][0] + 1, ivs[i][1]}); i++;
            }
            while (!pq.empty() && pq.top().second < q) pq.pop(); // drop expired intervals
            if (!pq.empty()) res[idx] = pq.top().first;
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Direct Scan per Query (Easiest)',
      complexity: 'Time O(q · n) · Space O(q)',
      code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> minInterval(vector<vector<int>>& ivs, vector<int>& queries) {
        vector<int> res;
        for (int q : queries) {  // scan through each element one step at a time
            int best = INT_MAX;
            for (auto& iv : ivs) {  // scan through each element one step at a time
                if (iv[0] <= q && q <= iv[1]) best = min(best, iv[1] - iv[0] + 1); // shortest match
            }
            res.push_back(best == INT_MAX ? -1 : best);
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  // ================= MATH & GEOMETRY (8) =================
  'rotate-image': [
    {
      title: 'Way 1: Transpose + Reverse Rows (Optimal & Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();
        for (int r = 0; r < n; r++)  // loop through each row or index in sequence
            for (int c = r + 1; c < n; c++) swap(matrix[r][c], matrix[c][r]); // transpose
        for (auto& row : matrix) reverse(row.begin(), row.end()); // flip horizontally
    }
};`,
    },
    {
      title: 'Way 2: Layer-by-Layer 4-Way Ring Swap',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<vector<int>>& m) {
        int l = 0, r = (int)m.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            for (int i = 0; i < r - l; i++) {  // scan through each element one step at a time
                int topLeft = m[l][l + i]; // rotate 4 corners clockwise
                m[l][l + i] = m[r - i][l]; m[r - i][l] = m[r][r - i];
                m[r][r - i] = m[l + i][r]; m[l + i][r] = topLeft;
            }
            l++; r--;  // advance left pointer inward
        }
    }
};`,
    },
  ],

  'spiral-matrix': [
    {
      title: 'Way 1: 4-Boundary Shrinking Box (Optimal)',
      complexity: 'Time O(R · C) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& m) {
        int top = 0, bot = (int)m.size() - 1, left = 0, right = (int)m[0].size() - 1;
        vector<int> res;
        while (top <= bot && left <= right) {
            for (int c = left; c <= right; c++) res.push_back(m[top][c]); top++; // top row
            for (int r = top; r <= bot; r++) res.push_back(m[r][right]); right--; // right col
            if (top <= bot) { for (int c = right; c >= left; c--) res.push_back(m[bot][c]); bot--; } // bottom row
            if (left <= right) { for (int r = bot; r >= top; r--) res.push_back(m[r][left]); left++; } // left col
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Turn-Right Direction Walk (Easiest)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& m) {
        int R = m.size(), C = m[0].size(), dr[4] = {0, 1, 0, -1}, dc[4] = {1, 0, -1, 0};
        vector<vector<bool>> vis(R, vector<bool>(C, false));
        vector<int> res;
        int r = 0, c = 0, d = 0;
        for (int k = 0; k < R * C; k++) {  // scan through each element one step at a time
            // save current item into result/state list
            res.push_back(m[r][c]); vis[r][c] = true;
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nc < 0 || nr >= R || nc >= C || vis[nr][nc]) d = (d + 1) % 4; // turn right
            r += dr[d]; c += dc[d];
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'set-matrix-zeroes': [
    {
      title: 'Way 1: Row & Col Flag Vectors (Easiest)',
      complexity: 'Time O(R · C) · Space O(R + C)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    void setZeroes(vector<vector<int>>& m) {
        int R = m.size(), C = m[0].size();
        vector<bool> zRow(R, false), zCol(C, false);
        for (int r = 0; r < R; r++)  // loop through each row or index in sequence
            for (int c = 0; c < C; c++)  // scan through each element one step at a time
                if (m[r][c] == 0) zRow[r] = zCol[c] = true; // record zero rows & cols
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)  // scan through each element one step at a time
                if (zRow[r] || zCol[c]) m[r][c] = 0;
    }
};`,
    },
    {
      title: 'Way 2: First Row & Col as In-Place Flags (Optimal Space)',
      complexity: 'Time O(R · C) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    void setZeroes(vector<vector<int>>& m) {
        int R = m.size(), C = m[0].size();
        bool row0Zero = false;
        // loop through each row or index in sequence
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
            if (m[r][c] == 0) {
                m[0][c] = 0; // mark column c in first row
                if (r > 0) m[r][0] = 0; else row0Zero = true;
            }
        }
        // loop through each row or index in sequence
        for (int r = 1; r < R; r++) for (int c = 1; c < C; c++)
            if (m[r][0] == 0 || m[0][c] == 0) m[r][c] = 0; // zero inner cells
        if (m[0][0] == 0) for (int r = 0; r < R; r++) m[r][0] = 0;
        if (row0Zero) for (int c = 0; c < C; c++) m[0][c] = 0;
    }
};`,
    },
  ],

  'happy-number': [
    {
      title: 'Way 1: Floyd Fast & Slow Cycle Detection (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `class Solution {
    int nextNum(int n) {
        int s = 0; while (n) { int d = n % 10; s += d * d; n /= 10; } return s;
    }
public:
    bool isHappy(int n) {
        int slow = n, fast = nextNum(n);  // slow/fast pointers move at 1x and 2x speed
        while (fast != 1 && slow != fast) {
            slow = nextNum(slow);
            fast = nextNum(nextNum(fast)); // catch cycle without extra memory
        }
        return fast == 1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Visited Hash Set (Easiest)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `#include <unordered_set>
using namespace std;

class Solution {
public:
    bool isHappy(int n) {
        unordered_set<int> seen;  // hash set to track visited items in O(1) time
        while (n != 1 && !seen.count(n)) {  // repeat step until stopping condition is met
            seen.insert(n); // record seen numbers to catch cycles
            int sum = 0;
            while (n) { int d = n % 10; sum += d * d; n /= 10; }
            n = sum;
        }
        return n == 1;  // return final computed answer
    }
};`,
    },
  ],

  'plus-one': [
    {
      title: 'Way 1: Reverse Walk Stopping on First < 9 (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        for (int i = (int)digits.size() - 1; i >= 0; i--) {
            if (digits[i] < 9) { digits[i]++; return digits; } // done without carry
            digits[i] = 0; // wrap 9 -> 0 and carry left
        }
        digits.insert(digits.begin(), 1); // all 9s case (e.g. 99 -> 100)
        return digits;
    }
};`,
    },
    {
      title: 'Way 2: Explicit Carry Variable Loop (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        int carry = 1; // initial +1 addend
        // scan through each element one step at a time
        for (int i = (int)digits.size() - 1; i >= 0 && carry; i--) {
            int sum = digits[i] + carry;
            digits[i] = sum % 10;
            carry = sum / 10; // carry to next digit left
        }
        if (carry) digits.insert(digits.begin(), 1);
        return digits;  // return final computed answer
    }
};`,
    },
  ],

  'powx-n': [
    {
      title: 'Way 1: Iterative Binary Exponentiation (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `class Solution {
public:
    double myPow(double x, int n) {
        long exp = n; // long handles INT_MIN safely
        if (exp < 0) { x = 1.0 / x; exp = -exp; }
        double ans = 1.0;
        while (exp > 0) {
            if (exp & 1) ans *= x; // include odd bit power
            x *= x; exp >>= 1;
        }
        return ans;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Recursive Divide & Conquer Power (Easiest)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `class Solution {
    double fastPow(double x, long n) {
        if (n == 0) return 1.0;
        double half = fastPow(x, n / 2); // compute once and square
        return (n % 2 == 0) ? half * half : half * half * x;  // return final computed answer
    }
public:
    double myPow(double x, int n) {
        long exp = n;
        if (exp < 0) { x = 1.0 / x; exp = -exp; }
        return fastPow(x, exp);  // return final computed answer
    }
};`,
    },
  ],

  'multiply-strings': [
    {
      title: 'Way 1: Grade-School Position Array i + j (Optimal)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string multiply(string a, string b) {
        if (a == "0" || b == "0") return "0";
        int m = a.size(), n = b.size();
        vector<int> pos(m + n, 0);
        for (int i = m - 1; i >= 0; i--) {  // scan through each element one step at a time
            for (int j = n - 1; j >= 0; j--) {
                int sum = (a[i] - '0') * (b[j] - '0') + pos[i + j + 1];
                pos[i + j + 1] = sum % 10; // digit at i + j + 1
                pos[i + j] += sum / 10;    // carry left
            }
        }
        string res;
        for (int d : pos) if (!(res.empty() && d == 0)) res += ('0' + d);
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Deferred Carry Accumulation (Easiest)',
      complexity: 'Time O(m · n) · Space O(m + n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    string multiply(string a, string b) {
        // early return once base or match condition is met
        if (a == "0" || b == "0") return "0";
        int m = a.size(), n = b.size();
        vector<int> acc(m + n, 0);
        for (int i = m - 1; i >= 0; i--)  // scan through each element one step at a time
            for (int j = n - 1; j >= 0; j--)
                acc[i + j + 1] += (a[i] - '0') * (b[j] - '0'); // accumulate raw products

        for (int k = m + n - 1; k > 0; k--) { acc[k - 1] += acc[k] / 10; acc[k] %= 10; }
        string out;
        for (int d : acc) if (!(out.empty() && d == 0)) out.push_back('0' + d);
        return out;  // return final computed answer
    }
};`,
    },
  ],

  'detect-squares': [
    {
      title: 'Way 1: Nested Hash Map Point Counts (Optimal)',
      complexity: 'Time O(1) add, O(N) count · Space O(N)',
      code: `#include <cstdlib>
#include <unordered_map>
#include <vector>
using namespace std;

class DetectSquares {
    // hash map for fast O(1) value/index lookups
    unordered_map<int, unordered_map<int, int>> cnt;
    vector<pair<int, int>> pts;
public:
    void add(vector<int> p) { cnt[p[0]][p[1]]++; pts.push_back({p[0], p[1]}); }
    int count(vector<int> q) {
        int qx = q[0], qy = q[1], total = 0;
        for (auto [px, py] : pts) {
            if (abs(px - qx) != abs(py - qy) || px == qx) continue; // valid non-zero diagonal
            total += cnt[qx][py] * cnt[px][qy]; // count combinations of remaining two corners
        }
        return total;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Iterate Y-Bucket Points Sharing X (Faster With Duplicates)',
      complexity: 'Time O(1) add, O(U_y) count · Space O(N)',
      code: `#include <cstdlib>
#include <unordered_map>
#include <vector>
using namespace std;

class DetectSquares {
    unordered_map<int, unordered_map<int, int>> cnt; // x -> {y -> count}
public:
    void add(vector<int> p) { cnt[p[0]][p[1]]++; }
    int count(vector<int> q) {
        int qx = q[0], qy = q[1], total = 0;
        for (auto& [py, c] : cnt[qx]) { // check points aligned vertically on x = qx
            if (py == qy) continue;
            int side = abs(py - qy);
            total += c * cnt[qx - side][qy] * cnt[qx - side][py];
            total += c * cnt[qx + side][qy] * cnt[qx + side][py];
        }
        return total;  // return final computed answer
    }
};`,
    },
  ],

  // ================= BIT MANIPULATION (7) =================
  'single-number': [
    {
      title: 'Way 1: XOR Cancellation (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int ans = 0; // x ^ 0 = x, so start accumulator at 0
        for (int n : nums) ans ^= n; // duplicate numbers cancel (x ^ x = 0)
        return ans; // lonely non-duplicated value remains
    }
};`,
    },
    {
      title: 'Way 2: Sort & Step by 2 (Easiest Alternative)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int singleNumber(vector<int>& nums) {
        sort(nums.begin(), nums.end());  // sort elements so duplicates or bounds sit in order
        for (size_t i = 0; i + 1 < nums.size(); i += 2) {
            if (nums[i] != nums[i + 1]) return nums[i]; // first mismatched pair
        }
        return nums.back();  // return final computed answer
    }
};`,
    },
  ],

  'number-of-1-bits': [
    {
      title: 'Way 1: Brian Kernighan Clear Lowest Bit (Optimal)',
      complexity: 'Time O(set bits) · Space O(1)',
      code: `#include <cstdint>

class Solution {
public:
    int hammingWeight(uint32_t n) {
        int count = 0; // track how many 1-bits we clear
        while (n) { n &= (n - 1); count++; } // drops rightmost 1-bit each loop
        return count; // total set bits
    }
};`,
    },
    {
      title: 'Way 2: STL __builtin_popcount / bitset (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <bitset>
#include <cstdint>
using namespace std;

class Solution {
public:
    int hammingWeight(uint32_t n) {
        // bitset<32> converts the integer into 32 individual bit flags
        // .count() returns the number of 1 bits directly
        return bitset<32>(n).count(); // O(1) hardware-assisted count
    }
};`,
    },
  ],

  'counting-bits': [
    {
      title: 'Way 1: Bit-Shift DP (dp[i >> 1] + (i & 1)) (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> dp(n + 1, 0);
        for (int i = 1; i <= n; i++) {  // scan through each element one step at a time
            dp[i] = dp[i >> 1] + (i & 1); // bits of i/2 + last bit
        }
        return dp;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Loop Popcount per Number (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> res(n + 1, 0);
        for (int i = 0; i <= n; i++) {  // scan through each element one step at a time
            int x = i;
            while (x) { x &= (x - 1); res[i]++; } // count 1-bits directly
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'reverse-bits': [
    {
      title: 'Way 1: 32-Step Shift & Push Loop (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <cstdint>

class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t res = 0;
        for (int i = 0; i < 32; i++) {  // scan through each element one step at a time
            res = (res << 1) | (n & 1u); // push lowest bit of n onto res
            n >>= 1;
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Divide-and-Conquer Bit Swaps (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <cstdint>

class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        n = (n >> 16) | (n << 16);                                   // swap 16-bit halves
        n = ((n & 0xff00ff00u) >> 8) | ((n & 0x00ff00ffu) << 8);    // swap bytes
        n = ((n & 0xf0f0f0f0u) >> 4) | ((n & 0x0f0f0f0fu) << 4);    // swap 4-bit groups
        n = ((n & 0xccccccccu) >> 2) | ((n & 0x33333333u) << 2);    // swap 2-bit pairs
        return ((n & 0xaaaaaaaau) >> 1) | ((n & 0x55555555u) << 1); // flip adjacent bits
    }
};`,
    },
  ],

  'missing-number': [
    {
      title: 'Way 1: XOR With 0..n (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int ans = nums.size(); // include n since indices stop at n - 1
        for (int i = 0; i < (int)nums.size(); i++) ans ^= i ^ nums[i]; // pairs cancel out
        return ans; // uncancelled value is the missing number
    }
};`,
    },
    {
      title: 'Way 2: Gauss Sum Formula (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int n = nums.size();            // n total values should be 0..n
        int expected = n * (n + 1) / 2; // sum of all integers 0..n
        return expected - accumulate(nums.begin(), nums.end(), 0); // missing = gap
    }
};`,
    },
  ],

  'sum-of-two-integers': [
    {
      title: 'Way 1: Bitwise Half-Adder Loop (Optimal)',
      complexity: 'Time O(1) · Space O(1)',
      code: `class Solution {
public:
    int getSum(int a, int b) {
        while (b != 0) {
            unsigned int carry = (unsigned int)(a & b) << 1; // unsigned avoids shift UB
            a = a ^ b; // sum bits without carry
            b = (int)carry;
        }
        return a;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Recursive Bitwise Addition (Clean Alternative)',
      complexity: 'Time O(1) · Space O(1)',
      code: `class Solution {
public:
    int getSum(int a, int b) {
        if (b == 0) return a; // base case: no carry bits left to add
        unsigned int carry = (unsigned int)(a & b) << 1; // unsigned avoids shift UB
        return getSum(a ^ b, (int)carry); // combine sum and shifted carry
    }
};`,
    },
  ],

  'reverse-integer': [
    {
      title: 'Way 1: Overflow-Checked Modulo Loop (Optimal)',
      complexity: 'Time O(log10 n) · Space O(1)',
      code: `#include <climits>

class Solution {
public:
    int reverse(int x) {
        int rev = 0;
        while (x != 0) {  // repeat step until stopping condition is met
            int d = x % 10; x /= 10;
            if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && d > 7)) return 0;  // +overflow
            if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && d < -8)) return 0; // -overflow
            rev = rev * 10 + d;
        }
        return rev;
    }
};`,
    },
    {
      title: 'Way 2: 64-Bit Long Accumulator (Easiest)',
      complexity: 'Time O(log10 n) · Space O(1)',
      code: `#include <climits>

class Solution {
public:
    int reverse(int x) {
        long long rev = 0;
        while (x != 0) {  // repeat step until stopping condition is met
            rev = rev * 10 + (x % 10); // build reversed digits in 64-bit integer
            x /= 10;
        }
        return (rev > INT_MAX || rev < INT_MIN) ? 0 : (int)rev;  // return final computed answer
    }
};`,
    },
  ],
};
