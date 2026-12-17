import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_CPP_PART_1: Record<string, SolutionApproach[]> = {
  // ================= ARRAYS & HASHING (9) =================
  'contains-duplicate': [
    {
      title: 'Way 1: Hash Set (Optimal & Clean)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen; // O(1) average lookup
        for (int x : nums) {
            if (seen.count(x)) return true; // duplicate found
            seen.insert(x);
        }
        return false; // all numbers distinct
    }
};`,
    },
    {
      title: 'Way 2: Sort & Check Neighbors (Easiest O(1) Extra Space)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        sort(nums.begin(), nums.end()); // identical values sit together
        for (int i = 1; i < (int)nums.size(); i++) {
            if (nums[i] == nums[i - 1]) return true; // neighbor match
        }
        return false;  // condition failed — return false
    }
};`,
    },
  ],

  'valid-anagram': [
    {
      title: 'Way 1: 26-Slot Count Array (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <string>
using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        // different lengths can never match — exit early
        if (s.size() != t.size()) return false;
        int cnt[26] = {0}; // frequency balance per letter
        for (size_t i = 0; i < s.size(); i++) {
            cnt[s[i] - 'a']++;
            cnt[t[i] - 'a']--;
        }
        for (int c : cnt) {
            if (c != 0) return false; // non-zero means mismatch
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Sort & Compare (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
using namespace std;

class Solution {
public:
    bool isAnagram(string s, string t) {
        // Sorting both strings puts identical anagrams in exact order
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());  // sort elements so duplicates or bounds sit in order
        return s == t;  // return final computed answer
    }
};`,
    },
  ],

  'two-sum': [
    {
      title: 'Way 1: Hash Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen; // value -> index
        for (int i = 0; i < (int)nums.size(); i++) {
            int diff = target - nums[i]; // complement needed
            if (seen.count(diff)) return {seen[diff], i};
            seen[nums[i]] = i; // store after checking to avoid reusing index i
        }
        return {};  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Brute Force Loops (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Check every pair (i, j) where i < j
        // scan through each element one step at a time
        for (int i = 0; i < (int)nums.size(); i++) {
            for (int j = i + 1; j < (int)nums.size(); j++) {
                if (nums[i] + nums[j] == target) return {i, j};
            }
        }
        return {};  // no valid match found — return default value
    }
};`,
    },
  ],

  'group-anagrams': [
    {
      title: 'Way 1: Sorted String Key in unordered_map (Easiest)',
      complexity: 'Time O(n · k log k) · Space O(n · k)',
      code: `#include <algorithm>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> mp; // sorted word -> group
        for (const string& w : strs) {  // scan through each element one step at a time
            string key = w;
            sort(key.begin(), key.end()); // canonical anagram signature
            mp[key].push_back(w);
        }
        vector<vector<string>> res;
        for (auto& [k, group] : mp) res.push_back(move(group));
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 26-Letter Count Signature (Optimal)',
      complexity: 'Time O(n · k) · Space O(n · k)',
      code: `#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> mp;  // hash map for fast O(1) value/index lookups
        for (const string& w : strs) {
            int cnt[26] = {0};  // initialize counts or DP table with starting zeros
            for (char c : w) cnt[c - 'a']++;
            string key;
            for (int c : cnt) key += "#" + to_string(c); // delimited count key
            mp[key].push_back(w);
        }
        vector<vector<string>> res;
        for (auto& [k, group] : mp) res.push_back(move(group));
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'top-k-frequent-elements': [
    {
      title: 'Way 1: Bucket Sort by Frequency (Optimal O(n))',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> freq;  // hash map for fast O(1) value/index lookups
        for (int n : nums) freq[n]++;
        vector<vector<int>> buckets(nums.size() + 1);
        for (auto& [val, cnt] : freq) buckets[cnt].push_back(val); // group by frequency
        vector<int> res;
        for (int f = nums.size(); f >= 1 && (int)res.size() < k; f--) {
            for (int val : buckets[f]) {  // scan through each element one step at a time
                res.push_back(val);
                if ((int)res.size() == k) break;
            }
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Min-Heap of Size k (Easy & Clean)',
      complexity: 'Time O(n log k) · Space O(n)',
      code: `#include <queue>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> freq;  // hash map for fast O(1) value/index lookups
        for (int n : nums) freq[n]++;
        using P = pair<int, int>;
        priority_queue<P, vector<P>, greater<P>> pq; // min-heap by frequency
        for (auto& [val, cnt] : freq) {
            pq.push({cnt, val});
            if ((int)pq.size() > k) pq.pop(); // evict smallest frequency
        }
        vector<int> res;
        while (!pq.empty()) {  // repeat step until stopping condition is met
            res.push_back(pq.top().second);
            pq.pop();
        }
        return res;
    }
};`,
    },
  ],

  'product-of-array-except-self': [
    {
      title: 'Way 1: Two-Pass Prefix & Suffix (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> res(n, 1);
        int prefix = 1;
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            res[i] = prefix; // product of all elements strictly left of i
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            res[i] *= suffix; // multiply by product strictly right of i
            suffix *= nums[i];
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Left & Right Helper Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();
        vector<int> L(n, 1), R(n, 1), res(n);
        for (int i = 1; i < n; i++) L[i] = L[i - 1] * nums[i - 1];     // left products
        for (int i = n - 2; i >= 0; i--) R[i] = R[i + 1] * nums[i + 1]; // right products
        for (int i = 0; i < n; i++) res[i] = L[i] * R[i];
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'valid-sudoku': [
    {
      title: 'Way 1: 3 Boolean Tables (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        bool rows[9][9] = {false}, cols[9][9] = {false}, boxes[9][9] = {false};
        for (int r = 0; r < 9; r++) {  // loop through each row or index in sequence
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue; // skip empty cells
                int d = board[r][c] - '1';
                int b = (r / 3) * 3 + (c / 3);    // 3x3 sub-box index
                if (rows[r][d] || cols[c][d] || boxes[b][d]) return false;
                rows[r][d] = cols[c][d] = boxes[b][d] = true;
            }
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Bitmask per Row, Col, and Box (Compact)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        // initialize counts or DP table with starting zeros
        int rows[9] = {0}, cols[9] = {0}, boxes[9] = {0};
        for (int r = 0; r < 9; r++) {  // loop through each row or index in sequence
            for (int c = 0; c < 9; c++) {
                if (board[r][c] == '.') continue;
                int bit = 1 << (board[r][c] - '1');
                int b = (r / 3) * 3 + (c / 3);
                if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) return false;
                rows[r] |= bit; cols[c] |= bit; boxes[b] |= bit; // mark digit seen
            }
        }
        return true;  // all checks passed — return true
    }
};`,
    },
  ],

  'encode-and-decode-strings': [
    {
      title: 'Way 1: Length + "#" Framing (Optimal)',
      complexity: 'Time O(N) · Space O(N)',
      code: `#include <string>
#include <vector>
using namespace std;

class Codec {
public:
    string encode(vector<string>& strs) {
        string out;
        for (const string& s : strs) {
            out += to_string(s.size()) + "#" + s; // prefix each string with exact length
        }
        return out;  // return final computed answer
    }

    vector<string> decode(string s) {
        vector<string> res;
        size_t i = 0;
        while (i < s.size()) {
            size_t sep = s.find('#', i);
            int len = stoi(s.substr(i, sep - i)); // parse exact character count
            i = sep + 1;
            res.push_back(s.substr(i, len));      // slice exact length safely
            i += len;
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Escaped Separator (Alternative)',
      complexity: 'Time O(N) · Space O(N)',
      code: `#include <string>
#include <vector>
using namespace std;

class Codec {
public:
    string encode(vector<string>& strs) {
        string out;
        for (const string& s : strs) {  // scan through each element one step at a time
            for (char c : s) {
                if (c == '/') out += "//"; // double slashes inside text
                else out += c;
            }
            out += "/:"; // unique end-of-word marker
        }
        return out;
    }

    vector<string> decode(string s) {
        vector<string> res;
        string cur;
        for (size_t i = 0; i < s.size(); i++) {
            if (s[i] == '/') {
                if (s[i + 1] == ':') { res.push_back(cur); cur.clear(); i++; }
                else { cur += s[++i]; } // restore escaped slash
            } else cur += s[i];
        }
        return res;
    }
};`,
    },
  ],

  'longest-consecutive-sequence': [
    {
      title: 'Way 1: Hash Set Streak Starts (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        // hash set to track visited items in O(1) time
        unordered_set<int> s(nums.begin(), nums.end());
        int best = 0;
        for (int x : s) {
            if (s.count(x - 1)) continue; // only start counting at sequence beginnings
            int len = 1;
            while (s.count(x + len)) len++; // walk consecutive numbers forward
            best = max(best, len);
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Sort & Count Runs (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        if (nums.empty()) return 0;  // early return once base or match condition is met
        sort(nums.begin(), nums.end());
        int best = 1, cur = 1;
        for (size_t i = 1; i < nums.size(); i++) {
            if (nums[i] == nums[i - 1]) continue;     // skip duplicate value
            if (nums[i] == nums[i - 1] + 1) cur++;    // extend streak
            else cur = 1;                             // reset streak
            best = max(best, cur);
        }
        return best;
    }
};`,
    },
  ],

  // ================= TWO POINTERS (5) =================
  'valid-palindrome': [
    {
      title: 'Way 1: Converging Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <cctype>
#include <string>
using namespace std;

class Solution {
public:
    bool isPalindrome(string s) {
        int l = 0, r = (int)s.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            while (l < r && !isalnum(s[l])) l++; // skip punctuation/spaces
            while (l < r && !isalnum(s[r])) r--;
            if (tolower(s[l]) != tolower(s[r])) return false;
            l++; r--;  // advance left pointer inward
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Filter Clean String + Reverse Check (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <cctype>
#include <string>
using namespace std;

class Solution {
public:
    bool isPalindrome(string s) {
        string clean;
        for (char c : s) {  // scan through each element one step at a time
            if (isalnum(c)) clean += tolower(c); // keep lowercase alphanumeric chars
        }
        string rev = clean;
        reverse(rev.begin(), rev.end());
        return clean == rev; // true iff identical forward and backward
    }
};`,
    },
  ],

  'two-sum-ii': [
    {
      title: 'Way 1: Opposite Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int l = 0, r = (int)numbers.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            int sum = numbers[l] + numbers[r];
            if (sum == target) return {l + 1, r + 1}; // 1-indexed answer
            if (sum < target) l++; // increase sum
            else r--;              // decrease sum
        }
        return {};
    }
};`,
    },
    {
      title: 'Way 2: Binary Search Partner (Easy Alternative)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        // scan through each element one step at a time
        for (int i = 0; i < (int)numbers.size(); i++) {
            int need = target - numbers[i];
            auto it = lower_bound(numbers.begin() + i + 1, numbers.end(), need);
            if (it != numbers.end() && *it == need) { // found valid partner
                // return final computed answer
                return {i + 1, (int)(it - numbers.begin()) + 1};
            }
        }
        return {};  // no valid match found — return default value
    }
};`,
    },
  ],

  '3sum': [
    {
      title: 'Way 1: Sort + Two Pointers (Optimal)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());  // sort elements so duplicates or bounds sit in order
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i < n - 2; i++) {
            if (nums[i] > 0) break; // sorted positives can't sum to 0
            if (i > 0 && nums[i] == nums[i - 1]) continue; // skip duplicate anchor
            int l = i + 1, r = n - 1;
            while (l < r) {  // keep narrowing search range until pointers meet
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.push_back({nums[i], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l + 1]) l++;
                    while (l < r && nums[r] == nums[r - 1]) r--;
                    l++; r--;
                }
            }
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Sort + Binary Search 3rd Value (Easiest)',
      complexity: 'Time O(n² log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());  // sort elements so duplicates or bounds sit in order
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i < n - 2; i++) {  // scan through each element one step at a time
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            for (int j = i + 1; j < n - 1; j++) {
                if (j > i + 1 && nums[j] == nums[j - 1]) continue;
                int need = -(nums[i] + nums[j]); // check if complement exists right of j
                if (binary_search(nums.begin() + j + 1, nums.end(), need)) {
                    res.push_back({nums[i], nums[j], need});
                }
            }
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'container-with-most-water': [
    {
      title: 'Way 1: Converging Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1, best = 0;
        while (l < r) {  // keep narrowing search range until pointers meet
            // update best value seen so far
            best = max(best, min(height[l], height[r]) * (r - l));
            if (height[l] < height[r]) l++; // advance shorter wall
            else r--;
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Check Every Pair (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxArea(vector<int>& height) {
        int best = 0;
        for (int l = 0; l < (int)height.size(); l++) {  // advance left pointer inward
            // loop through each row or index in sequence
            for (int r = l + 1; r < (int)height.size(); r++) {
                best = max(best, min(height[l], height[r]) * (r - l)); // try all pairs
            }
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  'trapping-rain-water': [
    {
      title: 'Way 1: Prefix & Suffix Max Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        int n = height.size();
        vector<int> L(n), R(n);
        L[0] = height[0];
        // scan through each element one step at a time
        for (int i = 1; i < n; i++) L[i] = max(L[i - 1], height[i]);
        R[n - 1] = height[n - 1];
        // scan through each element one step at a time
        for (int i = n - 2; i >= 0; i--) R[i] = max(R[i + 1], height[i]);
        int water = 0;
        for (int i = 0; i < n; i++) {
            water += min(L[i], R[i]) - height[i]; // water level above bar i
        }
        return water;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Two Pointers (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1;
        int lMax = 0, rMax = 0, water = 0;
        while (l < r) {  // keep narrowing search range until pointers meet
            if (height[l] < height[r]) {
                lMax = max(lMax, height[l]); // taller left wall bounds water
                water += lMax - height[l++];
            } else {
                rMax = max(rMax, height[r]); // taller right wall bounds water
                water += rMax - height[r--];
            }
        }
        return water;  // return final computed answer
    }
};`,
    },
  ],

  // ================= SLIDING WINDOW (6) =================
  'best-time-to-buy-and-sell-stock': [
    {
      title: 'Way 1: Track Running Minimum Price (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minBuy = prices[0], best = 0;
        for (int p : prices) {
            minBuy = min(minBuy, p);       // cheapest day so far
            best = max(best, p - minBuy);  // best profit selling today
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Try Every Buy & Sell Pair (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int best = 0;
        // scan through each element one step at a time
        for (size_t i = 0; i < prices.size(); i++) {
            // scan through each element one step at a time
            for (size_t j = i + 1; j < prices.size(); j++) {
                best = max(best, prices[j] - prices[i]); // buy i, sell j
            }
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  'longest-substring-without-repeating-characters': [
    {
      title: 'Way 1: Sliding Window + Last Seen Jump (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        vector<int> last(256, -1); // stores last index of each char
        int l = 0, best = 0;
        for (int r = 0; r < (int)s.size(); r++) {  // loop through each row or index in sequence
            unsigned char ch = s[r];
            if (last[ch] >= l) l = last[ch] + 1; // jump past duplicate
            last[ch] = r;
            best = max(best, r - l + 1);  // update best value seen so far
        }
        return best;
    }
};`,
    },
    {
      title: 'Way 2: Shrink Left While Duplicate Exists (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
#include <unordered_set>
using namespace std;

class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_set<char> win;  // hash set to track visited items in O(1) time
        int l = 0, best = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            while (win.count(s[r])) win.erase(s[l++]); // shrink until s[r] is unique
            win.insert(s[r]);
            best = max(best, r - l + 1);  // update best value seen so far
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  'longest-repeating-character-replacement': [
    {
      title: 'Way 1: Sliding Window Tracking maxFreq (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
using namespace std;

class Solution {
public:
    int characterReplacement(string s, int k) {
        int cnt[26] = {0}, l = 0, maxFreq = 0, best = 0;
        for (int r = 0; r < (int)s.size(); r++) {
            maxFreq = max(maxFreq, ++cnt[s[r] - 'A']); // dominant letter count
            while ((r - l + 1) - maxFreq > k) {        // too many replacements
                cnt[s[l++] - 'A']--;
            }
            best = max(best, r - l + 1);  // update best value seen so far
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Explicit Window Max Scan (Easiest)',
      complexity: 'Time O(26 · n) · Space O(1)',
      code: `#include <algorithm>
#include <string>
using namespace std;

class Solution {
public:
    int characterReplacement(string s, int k) {
        int cnt[26] = {0}, l = 0, best = 0;
        for (int r = 0; r < (int)s.size(); r++) {  // loop through each row or index in sequence
            cnt[s[r] - 'A']++;
            while ((r - l + 1) - *max_element(cnt, cnt + 26) > k) {
                cnt[s[l++] - 'A']--; // evict leftmost char when > k flips needed
            }
            best = max(best, r - l + 1);  // update best value seen so far
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  'permutation-in-string': [
    {
      title: 'Way 1: Fixed-Size Sliding Array Compare (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <array>
#include <string>
using namespace std;

class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        if (s1.size() > s2.size()) return false;
        array<int, 26> need{}, win{};
        for (size_t i = 0; i < s1.size(); i++) {
            need[s1[i] - 'a']++;
            win[s2[i] - 'a']++; // initial window of length s1.size()
        }
        if (need == win) return true;  // early return once base or match condition is met
        for (size_t r = s1.size(); r < s2.size(); r++) {
            win[s2[r] - 'a']++;               // include right char
            win[s2[r - s1.size()] - 'a']--;   // remove outgoing left char
            if (need == win) return true;
        }
        return false;
    }
};`,
    },
    {
      title: 'Way 2: Track Matched Alphabet Count (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <string>
using namespace std;

class Solution {
public:
    bool checkInclusion(string s1, string s2) {
        if (s1.size() > s2.size()) return false;
        int need[26] = {0}, win[26] = {0};  // initialize counts or DP table with starting zeros
        for (size_t i = 0; i < s1.size(); i++) {
            need[s1[i] - 'a']++; win[s2[i] - 'a']++;
        }
        int matches = 0; // count of letters whose frequencies match
        for (int c = 0; c < 26; c++) if (need[c] == win[c]) matches++;
        for (size_t r = s1.size(); r < s2.size(); r++) {
            if (matches == 26) return true;
            int in = s2[r] - 'a', out = s2[r - s1.size()] - 'a'; // slide window 1 char right
            if (++win[in] == need[in]) matches++; else if (win[in] == need[in] + 1) matches--;
            if (--win[out] == need[out]) matches++; else if (win[out] == need[out] - 1) matches--;
        }
        return matches == 26;  // return final computed answer
    }
};`,
    },
  ],

  'minimum-window-substring': [
    {
      title: 'Way 1: Missing-Char Counter Window (Easiest & Clean)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <climits>
#include <string>
using namespace std;

class Solution {
public:
    string minWindow(string s, string t) {
        int need[128] = {0};  // initialize counts or DP table with starting zeros
        // scan through each element one step at a time
        for (char c : t) need[(unsigned char)c]++;
        int missing = t.size(), l = 0, bestStart = 0, bestLen = INT_MAX;
        for (int r = 0; r < (int)s.size(); r++) {
            if (need[(unsigned char)s[r]]-- > 0) missing--; // covered a needed char
            while (missing == 0) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
                if (++need[(unsigned char)s[l++]] > 0) missing++; // lost a needed char
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};`,
    },
    {
      title: 'Way 2: Unordered Map Have vs Required (Explicit)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <climits>
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
public:
    string minWindow(string s, string t) {
        unordered_map<char, int> need, have;  // hash map for fast O(1) value/index lookups
        for (char c : t) need[c]++;
        int formed = 0, req = need.size(), l = 0, bestStart = 0, bestLen = INT_MAX;
        for (int r = 0; r < (int)s.size(); r++) {  // loop through each row or index in sequence
            char c = s[r];
            if (++have[c] == need[c]) formed++; // exact target count met for c
            while (formed == req) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
                char lc = s[l++];  // advance left pointer inward
                if (have[lc]-- == need[lc]) formed--;
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};`,
    },
  ],

  'sliding-window-maximum': [
    {
      title: 'Way 1: Monotonic Decreasing Deque (Optimal)',
      complexity: 'Time O(n) · Space O(k)',
      code: `#include <deque>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        deque<int> dq; // stores indices in decreasing value order
        vector<int> res;
        for (int i = 0; i < (int)nums.size(); i++) {
            if (!dq.empty() && dq.front() <= i - k) dq.pop_front(); // out of window
            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
            dq.push_back(i);
            if (i >= k - 1) res.push_back(nums[dq.front()]); // front holds window max
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Scan Every Window (Easiest)',
      complexity: 'Time O(n · k) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        vector<int> res;
        // scan through each element one step at a time
        for (int i = 0; i + k <= (int)nums.size(); i++) {
            // Find max element inside [i .. i + k)
            res.push_back(*max_element(nums.begin() + i, nums.begin() + i + k));
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  // ================= STACK (7) =================
  'valid-parentheses': [
    {
      title: 'Way 1: Stack Expecting Closing Char (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stack>
#include <string>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        stack<char> st;  // stack tracks pending elements in LIFO order
        for (char c : s) {  // scan through each element one step at a time
            if (c == '(') st.push(')');      // push expected matching closer
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else {
                if (st.empty() || st.top() != c) return false;
                st.pop();
            }
        }
        return st.empty(); // all openers closed
    }
};`,
    },
    {
      title: 'Way 2: Map-Based Opener Lookup (Clean)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stack>
#include <string>
#include <unordered_map>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        // hash map for fast O(1) value/index lookups
        unordered_map<char, char> match = {{')', '('}, {']', '['}, {'}', '{'}};
        stack<char> st;  // stack tracks pending elements in LIFO order
        for (char c : s) {
            if (match.count(c)) {
                if (st.empty() || st.top() != match[c]) return false;
                st.pop();
            } else st.push(c); // push opener
        }
        return st.empty();  // return final computed answer
    }
};`,
    },
  ],

  'min-stack': [
    {
      title: 'Way 1: Value + Min Pair Stack (Easiest)',
      complexity: 'Time O(1) · Space O(n)',
      code: `#include <algorithm>
#include <stack>
using namespace std;

class MinStack {
    stack<pair<int, int>> st; // {value, minimum_up_to_here}
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);  // track min seen so far
        st.push({val, mn});
    }
    void pop() { st.pop(); }          // remove top pair in O(1)
    int top() { return st.top().first; }
    int getMin() { return st.top().second; }
};`,
    },
    {
      title: 'Way 2: Two Separate Stacks (Clean Alternative)',
      complexity: 'Time O(1) · Space O(n)',
      code: `#include <stack>
using namespace std;

class MinStack {
    stack<int> vals, mins; // mins.top() always tracks current minimum
public:
    void push(int val) {
        vals.push(val);
        if (mins.empty() || val <= mins.top()) mins.push(val); // push equal mins too
    }
    void pop() {
        if (vals.top() == mins.top()) mins.pop(); // keep min stack synced
        vals.pop();
    }
    int top() { return vals.top(); }
    int getMin() { return mins.top(); }
};`,
    },
  ],

  'evaluate-reverse-polish-notation': [
    {
      title: 'Way 1: Value Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stack>
#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<long> st;  // stack tracks pending elements in LIFO order
        for (const string& t : tokens) {  // scan through each element one step at a time
            if (t == "+" || t == "-" || t == "*" || t == "/") {
                long b = st.top(); st.pop(); // right operand popped first
                long a = st.top(); st.pop();
                if (t == "+") st.push(a + b);
                else if (t == "-") st.push(a - b);
                else if (t == "*") st.push(a * b);
                else st.push(a / b);
            } else st.push(stol(t));
        }
        return st.top();  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Vector as Stack (Easiest & Fast)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        vector<long> st;
        for (const string& t : tokens) {  // scan through each element one step at a time
            if (t.size() == 1 && string("+-*/").find(t[0]) != string::npos) {
                long b = st.back(); st.pop_back();
                long& a = st.back(); // modify top in-place
                if (t[0] == '+') a += b;
                else if (t[0] == '-') a -= b;
                else if (t[0] == '*') a *= b;
                else a /= b;
            } else st.push_back(stol(t));  // save current item into result/state list
        }
        return st.back();  // return final computed answer
    }
};`,
    },
  ],

  'generate-parentheses': [
    {
      title: 'Way 1: Backtracking With Open/Close Counts (Optimal)',
      complexity: 'Time O(4^n / sqrt(n)) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    void dfs(int n, int open, int close, string& cur, vector<string>& res) {
        if ((int)cur.size() == 2 * n) { res.push_back(cur); return; }
        if (open < n) {
            cur.push_back('('); // choose '('
            dfs(n, open + 1, close, cur, res);
            cur.pop_back();     // undo
        }
        if (close < open) {
            cur.push_back(')'); // choose ')' only when valid
            dfs(n, open, close + 1, cur, res);
            cur.pop_back();     // undo
        }
    }
public:
    vector<string> generateParenthesis(int n) {
        vector<string> res;
        string cur;
        dfs(n, 0, 0, cur, res);
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Build Bottom-Up DP ("(" + a + ")" + b) (Clean)',
      complexity: 'Time O(4^n / sqrt(n)) · Space O(4^n / sqrt(n))',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<vector<string>> dp(n + 1);
        dp[0] = {""};  // combine smaller subproblem answers into DP state
        // scan through each element one step at a time
        for (int total = 1; total <= n; total++) {
            for (int inside = 0; inside < total; inside++) {
                for (const string& a : dp[inside]) {
                    for (const string& b : dp[total - 1 - inside]) {
                        dp[total].push_back("(" + a + ")" + b); // combine sub-pairs
                    }
                }
            }
        }
        return dp[n];  // combine smaller subproblem answers into DP state
    }
};`,
    },
  ],

  'daily-temperatures': [
    {
      title: 'Way 1: Monotonic Decreasing Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stack>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temps) {
        int n = temps.size();
        vector<int> res(n, 0);
        stack<int> st; // indices waiting for a warmer day
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            while (!st.empty() && temps[i] > temps[st.top()]) {
                int prev = st.top(); st.pop();
                res[prev] = i - prev; // days until warmer temp
            }
            st.push(i);
        }
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Simple Nested Loop (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> dailyTemperatures(vector<int>& temps) {
        int n = temps.size();
        vector<int> res(n, 0);
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            for (int j = i + 1; j < n; j++) {  // scan through each element one step at a time
                if (temps[j] > temps[i]) { res[i] = j - i; break; } // first warmer day
            }
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'car-fleet': [
    {
      title: 'Way 1: Sort Closest-to-Target First (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int carFleet(int target, vector<int>& position, vector<int>& speed) {
        vector<pair<int, double>> cars;
        // scan through each element one step at a time
        for (size_t i = 0; i < position.size(); i++) {
            cars.push_back({position[i], (double)(target - position[i]) / speed[i]});
        }
        sort(cars.rbegin(), cars.rend()); // sort closest to target first
        int fleets = 0;
        double slowest = 0;
        for (auto& [pos, time] : cars) {
            if (time > slowest) { fleets++; slowest = time; } // starts new fleet
        }
        return fleets;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Monotonic Arrival Stack (Easy Alternative)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int carFleet(int target, vector<int>& position, vector<int>& speed) {
        vector<pair<int, int>> cars;
        // save current item into result/state list
        for (size_t i = 0; i < position.size(); i++) cars.push_back({position[i], speed[i]});
        sort(cars.begin(), cars.end());
        vector<double> st; // arrival times from back to front
        for (int i = (int)cars.size() - 1; i >= 0; i--) {
            double t = (double)(target - cars[i].first) / cars[i].second;
            if (st.empty() || t > st.back()) st.push_back(t); // cannot catch car ahead
        }
        return st.size();  // return final computed answer
    }
};`,
    },
  ],

  'largest-rectangle-in-histogram': [
    {
      title: 'Way 1: Monotonic Increasing Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <stack>
#include <vector>
using namespace std;

class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        stack<int> st;  // stack tracks pending elements in LIFO order
        int n = heights.size(), best = 0;
        for (int i = 0; i <= n; i++) {
            int curH = (i == n) ? 0 : heights[i]; // trailing 0 pops remaining bars
            while (!st.empty() && curH < heights[st.top()]) {
                int h = heights[st.top()]; st.pop();
                int w = st.empty() ? i : i - st.top() - 1;
                best = max(best, h * w);  // update best value seen so far
            }
            st.push(i);
        }
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Expand Left & Right From Each Bar (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int largestRectangleArea(vector<int>& heights) {
        int n = heights.size(), best = 0;
        for (int i = 0; i < n; i++) {  // scan through each element one step at a time
            int l = i, r = i;
            while (l > 0 && heights[l - 1] >= heights[i]) l--;     // expand left
            while (r + 1 < n && heights[r + 1] >= heights[i]) r++; // expand right
            best = max(best, heights[i] * (r - l + 1));
        }
        return best;  // return final computed answer
    }
};`,
    },
  ],

  // ================= BINARY SEARCH (7) =================
  'binary-search': [
    {
      title: 'Way 1: Iterative Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;
        while (l <= r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) l = mid + 1; // target on right
            else r = mid - 1;                    // target on left
        }
        return -1;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: STL lower_bound (Easiest Built-in)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        auto it = lower_bound(nums.begin(), nums.end(), target); // first >= target
        // early return once base or match condition is met
        if (it != nums.end() && *it == target) return it - nums.begin();
        return -1;  // no valid match found — return default value
    }
};`,
    },
  ],

  'search-a-2d-matrix': [
    {
      title: 'Way 1: Treat Matrix as Flat 1D Sorted Array (Optimal)',
      complexity: 'Time O(log(m · n)) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int rows = matrix.size(), cols = matrix[0].size();
        int l = 0, r = rows * cols - 1;
        while (l <= r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;  // pick midpoint safely without integer overflow
            int val = matrix[mid / cols][mid % cols]; // 1D -> 2D mapping
            if (val == target) return true;
            if (val < target) l = mid + 1; else r = mid - 1;
        }
        return false;  // condition failed — return false
    }
};`,
    },
    {
      title: 'Way 2: Staircase Search From Top-Right (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int r = 0, c = (int)matrix[0].size() - 1; // start at top-right corner
        while (r < (int)matrix.size() && c >= 0) {
            if (matrix[r][c] == target) return true;
            if (matrix[r][c] > target) c--; // eliminate column
            else r++;                       // eliminate row
        }
        return false;
    }
};`,
    },
  ],

  'koko-eating-bananas': [
    {
      title: 'Way 1: Binary Search Eating Speed (Optimal)',
      complexity: 'Time O(n log maxPile) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int l = 1, r = *max_element(piles.begin(), piles.end());
        while (l < r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;
            long hours = 0;
            for (int p : piles) hours += (p + mid - 1) / mid; // ceil(p / mid)
            if (hours <= h) r = mid; // feasible -> try slower
            else l = mid + 1;
        }
        return l;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Linear Speed Search (Easiest Idea)',
      complexity: 'Time O(n · maxPile) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int minEatingSpeed(vector<int>& piles, int h) {
        int maxP = *max_element(piles.begin(), piles.end());
        for (int k = 1; k <= maxP; k++) { // try speeds 1, 2, ...
            long hours = 0;
            // scan through each element one step at a time
            for (int p : piles) hours += (p + k - 1) / k;
            if (hours <= h) return k;  // early return once base or match condition is met
        }
        return maxP;  // return final computed answer
    }
};`,
    },
  ],

  'find-minimum-in-rotated-sorted-array': [
    {
      title: 'Way 1: Binary Search Comparing With Right End (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int findMin(vector<int>& nums) {
        int l = 0, r = (int)nums.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;
            if (nums[mid] > nums[r]) l = mid + 1; // pivot lies to the right
            else r = mid;                         // mid might be minimum
        }
        return nums[l];
    }
};`,
    },
    {
      title: 'Way 2: STL min_element Scan (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int findMin(vector<int>& nums) {
        // Direct linear minimum scan in one clean STL call
        // Works regardless of how many times the array was rotated
        return *min_element(nums.begin(), nums.end()); // dereference min iterator
    }
};`,
    },
  ],

  'search-in-rotated-sorted-array': [
    {
      title: 'Way 1: One-Pass Sorted-Half Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;
        while (l <= r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;
            if (nums[mid] == target) return mid;
            if (nums[l] <= nums[mid]) { // left half sorted
                if (nums[l] <= target && target < nums[mid]) r = mid - 1;
                else l = mid + 1;
            } else {                    // right half sorted
                if (nums[mid] < target && target <= nums[r]) l = mid + 1;
                else r = mid - 1;
            }
        }
        return -1;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Find Pivot + Search Half (Easiest)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            int m = l + (r - l) / 2;
            if (nums[m] > nums[r]) l = m + 1; else r = m;
        }
        int pivot = l; // smallest value index splits into two sorted halves
        auto leftIt = lower_bound(nums.begin(), nums.begin() + pivot, target);
        // early return once base or match condition is met
        if (leftIt != nums.begin() + pivot && *leftIt == target) return leftIt - nums.begin();
        auto rightIt = lower_bound(nums.begin() + pivot, nums.end(), target);
        if (rightIt != nums.end() && *rightIt == target) return rightIt - nums.begin();
        return -1;  // no valid match found — return default value
    }
};`,
    },
  ],

  'time-based-key-value-store': [
    {
      title: 'Way 1: Hash Map + Binary Search upper_bound (Optimal)',
      complexity: 'Time O(1) set, O(log n) get · Space O(n)',
      code: `#include <algorithm>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class TimeMap {
    unordered_map<string, vector<pair<int, string>>> mp;
public:
    void set(string key, string value, int timestamp) {
        mp[key].push_back({timestamp, value}); // timestamps strictly increase
    }
    string get(string key, int timestamp) {
        auto it = mp.find(key);
        if (it == mp.end()) return "";  // early return once base or match condition is met
        const auto& arr = it->second;
        int l = 0, r = (int)arr.size() - 1, ans = -1;
        while (l <= r) {  // keep narrowing search range until pointers meet
            int m = l + (r - l) / 2;
            if (arr[m].first <= timestamp) { ans = m; l = m + 1; }
            else r = m - 1;
        }
        return ans == -1 ? "" : arr[ans].second;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Ordered map + prev(upper_bound) (Easiest STL)',
      complexity: 'Time O(log n) set, O(log n) get · Space O(n)',
      code: `#include <map>
#include <string>
#include <unordered_map>
using namespace std;

class TimeMap {
    unordered_map<string, map<int, string>> mp;  // hash map for fast O(1) value/index lookups
public:
    void set(string key, string value, int timestamp) { mp[key][timestamp] = value; }
    string get(string key, int timestamp) {
        auto& tree = mp[key];
        auto it = tree.upper_bound(timestamp); // first key strictly > timestamp
        if (it == tree.begin()) return "";     // no entry <= timestamp
        return prev(it)->second;  // return final computed answer
    }
};`,
    },
  ],

  'median-of-two-sorted-arrays': [
    {
      title: 'Way 1: Merge Walk Until Middle (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
        int m = A.size(), n = B.size(), total = m + n;
        int i = 0, j = 0, prev = 0, curr = 0;
        // scan through each element one step at a time
        for (int step = 0; step <= total / 2; step++) {
            prev = curr; // save prior value for even length average
            if (i < m && (j >= n || A[i] <= B[j])) curr = A[i++];
            else curr = B[j++];
        }
        return (total % 2 == 1) ? curr : (prev + curr) / 2.0;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Binary Search Partition (Optimal)',
      complexity: 'Time O(log min(m, n)) · Space O(1)',
      code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    double findMedianSortedArrays(vector<int>& A, vector<int>& B) {
        if (A.size() > B.size()) return findMedianSortedArrays(B, A);
        int m = A.size(), n = B.size(), half = (m + n + 1) / 2;
        int l = 0, r = m;
        while (l <= r) {
            int i = l + (r - l) / 2, j = half - i; // partition cuts in A and B
            int aL = i > 0 ? A[i - 1] : INT_MIN, aR = i < m ? A[i] : INT_MAX;
            int bL = j > 0 ? B[j - 1] : INT_MIN, bR = j < n ? B[j] : INT_MAX;
            if (aL <= bR && bL <= aR) { // valid median partition found
                if ((m + n) % 2 == 1) return max(aL, bL);
                return (max(aL, bL) + min(aR, bR)) / 2.0;  // update best value seen so far
            }
            if (aL > bR) r = i - 1; else l = i + 1; // shrink or expand cut i
        }
        return 0.0;
    }
};`,
    },
  ],

  // ================= LINKED LIST (11) =================
  'reverse-linked-list': [
    {
      title: 'Way 1: Iterative Three-Pointer Reversal (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode *prev = nullptr, *curr = head;
        while (curr) {
            ListNode* nxt = curr->next; // save remaining tail
            curr->next = prev;          // reverse pointer
            prev = curr;
            curr = nxt;
        }
        return prev;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Recursive Reversal (Clean Alternative)',
      complexity: 'Time O(n) · Space O(n)',
      code: `class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        if (!head || !head->next) return head;
        ListNode* newHead = reverseList(head->next); // reverse suffix first
        head->next->next = head; // attach head at tail of suffix
        head->next = nullptr;
        return newHead;  // return final computed answer
    }
};`,
    },
  ],

  'merge-two-sorted-lists': [
    {
      title: 'Way 1: Iterative Dummy Tail (Optimal)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        ListNode dummy(0); // stable dummy head on stack
        ListNode* tail = &dummy;
        while (l1 && l2) {  // repeat step until stopping condition is met
            if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
            else { tail->next = l2; l2 = l2->next; }
            tail = tail->next;
        }
        tail->next = l1 ? l1 : l2; // attach leftover nodes
        return dummy.next;
    }
};`,
    },
    {
      title: 'Way 2: Recursive Merge (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `class Solution {
public:
    ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
        if (!l1) return l2;  // base case: stop early when input or node is empty
        if (!l2) return l1;
        if (l1->val <= l2->val) { l1->next = mergeTwoLists(l1->next, l2); return l1; }
        l2->next = mergeTwoLists(l1, l2->next); // pick smaller head
        return l2;  // return final computed answer
    }
};`,
    },
  ],

  'reorder-list': [
    {
      title: 'Way 1: Find Mid + Reverse + Weave (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    void reorderList(ListNode* head) {
        if (!head || !head->next) return;  // early return once base or match condition is met
        ListNode *slow = head, *fast = head;
        while (fast->next && fast->next->next) {  // repeat step until stopping condition is met
            slow = slow->next;
            fast = fast->next->next;
        }
        ListNode *prev = nullptr, *curr = slow->next;
        slow->next = nullptr; // split into two halves
        while (curr) {
            ListNode* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt;
        }
        ListNode *first = head, *second = prev;
        while (second) {
            ListNode *t1 = first->next, *t2 = second->next;
            first->next = second; second->next = t1; // weave alternating nodes
            first = t1; second = t2;
        }
    }
};`,
    },
    {
      title: 'Way 2: Vector of Node Pointers (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    void reorderList(ListNode* head) {
        vector<ListNode*> nodes;
        // save current item into result/state list
        for (ListNode* p = head; p; p = p->next) nodes.push_back(p);
        int l = 0, r = (int)nodes.size() - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            nodes[l++]->next = nodes[r]; // link front to back
            if (l == r) break;
            nodes[r--]->next = nodes[l]; // link back to next front
        }
        nodes[l]->next = nullptr;
    }
};`,
    },
  ],

  'remove-nth-node-from-end-of-list': [
    {
      title: 'Way 1: Fast & Slow Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);
        ListNode *slow = &dummy, *fast = head;
        for (int i = 0; i < n; i++) fast = fast->next; // advance fast by n steps
        while (fast) { slow = slow->next; fast = fast->next; }
        slow->next = slow->next->next; // bypass target node
        return dummy.next;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Count Total Length First (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        int len = 0;
        // scan through each element one step at a time
        for (ListNode* p = head; p; p = p->next) len++;
        ListNode dummy(0, head), *curr = &dummy;
        for (int i = 0; i < len - n; i++) curr = curr->next; // stop before target
        curr->next = curr->next->next;
        return dummy.next;  // return final computed answer
    }
};`,
    },
  ],

  'copy-list-with-random-pointer': [
    {
      title: 'Way 1: Hash Map Old -> Clone (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_map>
using namespace std;

class Solution {
public:
    Node* copyRandomList(Node* head) {
        unordered_map<Node*, Node*> clone;
        for (Node* c = head; c; c = c->next) clone[c] = new Node(c->val); // pass 1: allocate
        for (Node* c = head; c; c = c->next) {
            clone[c]->next = clone[c->next];     // pass 2: wire next and random
            clone[c]->random = clone[c->random];
        }
        return clone[head];  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Interleave Copies In-Place (Optimal Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    Node* copyRandomList(Node* head) {
        if (!head) return nullptr;  // base case: stop early when input or node is empty
        for (Node* c = head; c; c = c->next->next) {
            Node* copy = new Node(c->val);
            copy->next = c->next; c->next = copy; // splice clone after original
        }
        for (Node* c = head; c; c = c->next->next) {
            if (c->random) c->next->random = c->random->next;
        }
        Node dummy(0), *tail = &dummy;
        for (Node* c = head; c; c = c->next) {  // scan through each element one step at a time
            tail->next = c->next; tail = tail->next;
            c->next = c->next->next; // restore original list
        }
        return dummy.next;
    }
};`,
    },
  ],

  'add-two-numbers': [
    {
      title: 'Way 1: Digit-by-Digit Loop With Carry (Optimal)',
      complexity: 'Time O(max(m, n)) · Space O(1)',
      code: `class Solution {
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
        ListNode dummy(0), *tail = &dummy;
        int carry = 0;
        while (l1 || l2 || carry) {  // repeat step until stopping condition is met
            int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);
            carry = sum / 10;
            tail->next = new ListNode(sum % 10); // append next digit node
            tail = tail->next;
            if (l1) l1 = l1->next;
            if (l2) l2 = l2->next;
        }
        return dummy.next;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Recursive Addition With Carry',
      complexity: 'Time O(max(m, n)) · Space O(max(m, n))',
      code: `class Solution {
    ListNode* helper(ListNode* l1, ListNode* l2, int carry) {
        // early return once base or match condition is met
        if (!l1 && !l2 && carry == 0) return nullptr;
        int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);
        // Create digit node and recurse with updated carry
        // return final computed answer
        return new ListNode(sum % 10, helper(l1 ? l1->next : nullptr, l2 ? l2->next : nullptr, sum / 10));
    }
public:
    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) { return helper(l1, l2, 0); }
};`,
    },
  ],

  'linked-list-cycle': [
    {
      title: 'Way 1: Floyd Fast & Slow Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode *slow = head, *fast = head;  // slow/fast pointers move at 1x and 2x speed
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            if (slow == fast) return true; // pointers collided inside cycle
        }
        return false;  // condition failed — return false
    }
};`,
    },
    {
      title: 'Way 2: Visited Pointer Hash Set (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_set>
using namespace std;

class Solution {
public:
    bool hasCycle(ListNode* head) {
        unordered_set<ListNode*> seen;  // hash set to track visited items in O(1) time
        while (head) {
            if (seen.count(head)) return true; // revisited node -> cycle
            seen.insert(head);
            head = head->next;
        }
        return false;  // condition failed — return false
    }
};`,
    },
  ],

  'find-the-duplicate-number': [
    {
      title: 'Way 1: Floyd Cycle Detection (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        int slow = 0, fast = 0;  // slow/fast pointers move at 1x and 2x speed
        do {
            slow = nums[slow];
            fast = nums[nums[fast]];
        } while (slow != fast);  // slow/fast pointers move at 1x and 2x speed
        int head = 0;
        while (head != slow) {
            head = nums[head]; // find cycle entry = duplicate number
            slow = nums[slow];
        }
        return head;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Seen Boolean Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int findDuplicate(vector<int>& nums) {
        vector<bool> seen(nums.size(), false);
        for (int x : nums) {  // scan through each element one step at a time
            if (seen[x]) return x; // second occurrence found
            seen[x] = true;
        }
        return -1;  // no valid match found — return default value
    }
};`,
    },
  ],

  'lru-cache': [
    {
      title: 'Way 1: std::list + unordered_map (Easiest STL)',
      complexity: 'Time O(1) · Space O(capacity)',
      code: `#include <list>
#include <unordered_map>
using namespace std;

class LRUCache {
    int cap;
    list<pair<int, int>> order; // front = most recent, back = LRU
    unordered_map<int, list<pair<int, int>>::iterator> pos;
public:
    LRUCache(int capacity) : cap(capacity) {}

    int get(int key) {
        if (!pos.count(key)) return -1;
        order.splice(order.begin(), order, pos[key]); // move to front in O(1)
        return pos[key]->second;  // return final computed answer
    }

    void put(int key, int value) {
        if (pos.count(key)) {
            pos[key]->second = value;
            order.splice(order.begin(), order, pos[key]);
            return;
        }
        if ((int)order.size() == cap) {
            pos.erase(order.back().first); // evict LRU from back
            order.pop_back();
        }
        order.push_front({key, value});
        pos[key] = order.begin();
    }
};`,
    },
    {
      title: 'Way 2: Custom Doubly Linked Node Pointers',
      complexity: 'Time O(1) · Space O(capacity)',
      code: `#include <unordered_map>
using namespace std;

class LRUCache {
    struct Node { int k, v; Node *prev = nullptr, *next = nullptr; };
    int cap;
    Node *head = new Node{0, 0}, *tail = new Node{0, 0};
    unordered_map<int, Node*> mp;  // hash map for fast O(1) value/index lookups
    void remove(Node* x) { x->prev->next = x->next; x->next->prev = x->prev; }
    void insertFront(Node* x) {
        x->next = head->next; x->prev = head;
        head->next->prev = x; head->next = x;
    }
public:
    LRUCache(int capacity) : cap(capacity) { head->next = tail; tail->prev = head; }
    int get(int key) {
        if (!mp.count(key)) return -1;  // early return once base or match condition is met
        Node* x = mp[key]; remove(x); insertFront(x); // refresh recency
        return x->v;  // return final computed answer
    }
    void put(int key, int value) {
        if (mp.count(key)) { mp[key]->v = value; remove(mp[key]); insertFront(mp[key]); return; }
        if ((int)mp.size() == cap) {
            Node* lru = tail->prev; mp.erase(lru->k); remove(lru); delete lru;
        }
        insertFront(mp[key] = new Node{key, value});
    }
};`,
    },
  ],

  'merge-k-sorted-lists': [
    {
      title: 'Way 1: Min-Heap (priority_queue) (Easiest STL)',
      complexity: 'Time O(N log k) · Space O(k)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        // priority queue (heap) to always grab min/max item fast
        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);
        for (ListNode* head : lists) if (head) pq.push(head); // push k heads
        ListNode dummy(0), *tail = &dummy;
        while (!pq.empty()) {
            ListNode* node = pq.top(); pq.pop(); // smallest current node
            tail->next = node;
            tail = tail->next;
            if (node->next) pq.push(node->next);
        }
        return dummy.next;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Divide & Conquer Pairwise Merge (Optimal Space)',
      complexity: 'Time O(N log k) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
    ListNode* merge2(ListNode* a, ListNode* b) {
        ListNode dummy(0), *t = &dummy;
        while (a && b) {  // repeat step until stopping condition is met
            if (a->val <= b->val) { t->next = a; a = a->next; }
            else { t->next = b; b = b->next; }
            t = t->next;
        }
        t->next = a ? a : b;
        return dummy.next;  // return final computed answer
    }
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        if (lists.empty()) return nullptr;  // early return once base or match condition is met
        int k = lists.size();
        for (int step = 1; step < k; step *= 2) {
            for (int i = 0; i + step < k; i += step * 2) {
                lists[i] = merge2(lists[i], lists[i + step]); // merge adjacent pairs
            }
        }
        return lists[0];
    }
};`,
    },
  ],

  'reverse-nodes-in-k-group': [
    {
      title: 'Way 1: Iterative K-Group Reversal (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode dummy(0, head), *groupPrev = &dummy;
        while (true) {  // repeat step until stopping condition is met
            ListNode* kth = groupPrev;
            for (int i = 0; i < k && kth; i++) kth = kth->next;
            if (!kth) break; // fewer than k nodes remain
            ListNode *groupNext = kth->next, *prev = groupNext, *curr = groupPrev->next;
            while (curr != groupNext) {  // repeat step until stopping condition is met
                ListNode* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt;
            }
            ListNode* oldHead = groupPrev->next;
            groupPrev->next = kth; // attach reversed head
            groupPrev = oldHead;
        }
        return dummy.next;
    }
};`,
    },
    {
      title: 'Way 2: Recursive K-Group Reversal (Easiest)',
      complexity: 'Time O(n) · Space O(n / k)',
      code: `class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode* ptr = head;
        for (int i = 0; i < k; i++) {
            if (!ptr) return head; // not enough nodes left
            ptr = ptr->next;
        }
        ListNode *prev = reverseKGroup(ptr, k), *curr = head; // solve remaining groups
        for (int i = 0; i < k; i++) {
            ListNode* nxt = curr->next;
            curr->next = prev; // link reversed nodes onto suffix
            prev = curr; curr = nxt;
        }
        return prev;  // return final computed answer
    }
};`,
    },
  ],
};
