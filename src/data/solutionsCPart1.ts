import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_C_PART_1: Record<string, SolutionApproach[]> = {
  // ================= ARRAYS & HASHING (9) =================
  'contains-duplicate': [
    {
      title: 'Way 1: Compare Every Pair (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdbool.h>

bool containsDuplicate(int* nums, int numsSize) {
    // Check every pair (i, j) with i < j
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] == nums[j]) { // duplicate found
                return true;
            }
        }
    }
    return false; // all values are unique
}`,
    },
    {
      title: 'Way 2: Sort & Check Neighbors (Optimal Space)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y); // overflow-safe comparison
}

bool containsDuplicate(int* nums, int numsSize) {
    qsort(nums, numsSize, sizeof(int), cmpInt); // equal values become adjacent
    for (int i = 1; i < numsSize; i++) {
        if (nums[i] == nums[i - 1]) { // adjacent match means duplicate
            return true;  // all checks passed — return true
        }
    }
    return false;
}`,
    },
  ],

  'valid-anagram': [
    {
      title: 'Way 1: 26-Letter Count Array (Easiest & Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>
#include <string.h>

bool isAnagram(const char* s, const char* t) {
    if (strlen(s) != strlen(t)) return false; // lengths must match
    int count[26] = {0}; // frequency balance for 'a'..'z'
    for (int i = 0; s[i] != '\\0'; i++) {
        count[s[i] - 'a']++; // add character from s
        count[t[i] - 'a']--; // subtract character from t
    }
    for (int i = 0; i < 26; i++) {
        if (count[i] != 0) return false; // mismatch found
    }
    return true;
}`,
    },
    {
      title: 'Way 2: Sort Both Strings & Compare',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static int cmpChar(const void* a, const void* b) {
    return (*(const char*)a) - (*(const char*)b);  // return final computed answer
}

bool isAnagram(const char* s, const char* t) {
    int n = strlen(s);
    if (n != (int)strlen(t)) return false;
    char* a = malloc(n + 1); // copy s so we can sort safely
    char* b = malloc(n + 1);
    strcpy(a, s);
    strcpy(b, t);
    qsort(a, n, sizeof(char), cmpChar);  // sort elements so duplicates or bounds sit in order
    qsort(b, n, sizeof(char), cmpChar);
    bool same = strcmp(a, b) == 0; // sorted anagrams are identical
    free(a);
    free(b);
    return same;
}`,
    },
  ],

  'two-sum': [
    {
      title: 'Way 1: Brute Force Loops (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    int* res = malloc(2 * sizeof(int)); // allocate 2-element result
    *returnSize = 2;
    for (int i = 0; i < numsSize; i++) {  // scan through each element one step at a time
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) { // found valid pair
                res[0] = i;
                res[1] = j;
                return res;  // return final computed answer
            }
        }
    }
    *returnSize = 0;
    return res;
}`,
    },
    {
      title: 'Way 2: Sort (Val, Index) Pairs + Two Pointers',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int val; int idx; } Pair;

static int cmpPair(const void* a, const void* b) {
    const Pair* p1 = (const Pair*)a;
    const Pair* p2 = (const Pair*)b;
    return (p1->val > p2->val) - (p1->val < p2->val);
}

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    Pair* arr = malloc(numsSize * sizeof(Pair));
    for (int i = 0; i < numsSize; i++) {
        arr[i] = (Pair){nums[i], i}; // preserve original indices
    }
    qsort(arr, numsSize, sizeof(Pair), cmpPair);
    int l = 0, r = numsSize - 1;
    int* res = malloc(2 * sizeof(int));
    while (l < r) {
        int sum = arr[l].val + arr[r].val;
        if (sum == target) { // return original indices
            res[0] = arr[l].idx;
            res[1] = arr[r].idx;
            break;
        }
        if (sum < target) l++; // need larger sum
        else r--;              // need smaller sum
    }
    free(arr);
    *returnSize = 2;
    return res;
}`,
    },
  ],

  'group-anagrams': [
    {
      title: 'Way 1: Sort Word Copies & Pair Together (Easiest)',
      complexity: 'Time O(n · k log k + n log n) · Space O(n · k)',
      code: `#include <stdlib.h>
#include <string.h>

typedef struct { char* sorted; char* orig; } WordKey;

static int cmpChar(const void* a, const void* b) {
    return (*(const char*)a) - (*(const char*)b);  // return final computed answer
}
static int cmpEntry(const void* a, const void* b) {
    return strcmp(((const WordKey*)a)->sorted, ((const WordKey*)b)->sorted);
}

char*** groupAnagrams(char** strs, int n, int* retSize, int** retCols) {
    WordKey* items = malloc(n * sizeof(WordKey));
    for (int i = 0; i < n; i++) {
        int len = strlen(strs[i]);
        items[i].orig = strs[i];
        items[i].sorted = malloc(len + 1);
        strcpy(items[i].sorted, strs[i]);
        qsort(items[i].sorted, len, 1, cmpChar); // canonical anagram key
    }
    qsort(items, n, sizeof(WordKey), cmpEntry); // matching keys sit side-by-side
    char*** groups = malloc(n * sizeof(char**));
    *retCols = calloc(n, sizeof(int));
    int g = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || strcmp(items[i].sorted, items[i - 1].sorted) != 0) {
            groups[g] = malloc(n * sizeof(char*)); // start new bucket
            g++;
        }
        groups[g - 1][(*retCols)[g - 1]++] = items[i].orig;
    }
    for (int i = 0; i < n; i++) free(items[i].sorted);
    free(items);
    *retSize = g;
    return groups;
}`,
    },
    {
      title: 'Way 2: 26-Letter Signature Array (No Inner Sort)',
      complexity: 'Time O(n · k) · Space O(n · k)',
      code: `#include <stdlib.h>
#include <string.h>

typedef struct { char sig[27]; char* orig; } SigItem;

static int cmpSig(const void* a, const void* b) {
    return strcmp(((const SigItem*)a)->sig, ((const SigItem*)b)->sig);
}

char*** groupAnagrams(char** strs, int n, int* retSize, int** retCols) {
    SigItem* items = malloc(n * sizeof(SigItem));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        int cnt[26] = {0};  // initialize counts or DP table with starting zeros
        for (int j = 0; strs[i][j]; j++) cnt[strs[i][j] - 'a']++;
        for (int c = 0; c < 26; c++) items[i].sig[c] = (char)('0' + cnt[c]); // compact key
        items[i].sig[26] = '\\0';
        items[i].orig = strs[i];
    }
    qsort(items, n, sizeof(SigItem), cmpSig); // group identical signatures
    char*** groups = malloc(n * sizeof(char**));
    *retCols = calloc(n, sizeof(int));
    int g = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || strcmp(items[i].sig, items[i - 1].sig) != 0) {
            groups[g++] = malloc(n * sizeof(char*));
        }
        groups[g - 1][(*retCols)[g - 1]++] = items[i].orig;
    }
    free(items);
    *retSize = g;
    return groups;
}`,
    },
  ],

  'top-k-frequent-elements': [
    {
      title: 'Way 1: Sort -> Count Runs -> Sort Frequencies (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int val; int freq; } Freq;

static int cmpInt(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}
static int cmpFreqDesc(const void* a, const void* b) {
    return ((const Freq*)b)->freq - ((const Freq*)a)->freq; // higher freq first
}

int* topKFrequent(int* nums, int n, int k, int* returnSize) {
    qsort(nums, n, sizeof(int), cmpInt); // equal numbers become adjacent
    Freq* list = malloc(n * sizeof(Freq));
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (m == 0 || list[m - 1].val != nums[i]) {
            list[m++] = (Freq){nums[i], 1}; // start new run
        } else {
            list[m - 1].freq++; // increment frequency of current number
        }
    }
    qsort(list, m, sizeof(Freq), cmpFreqDesc);
    int* res = malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) res[i] = list[i].val;
    free(list);
    *returnSize = k;
    return res;
}`,
    },
    {
      title: 'Way 2: Bucket Sort by Frequency (Optimal O(n))',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* topKFrequent(int* nums, int n, int k, int* returnSize) {
    int minV = nums[0], maxV = nums[0];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        if (nums[i] < minV) minV = nums[i];
        if (nums[i] > maxV) maxV = nums[i];
    }
    int range = maxV - minV + 1;
    int* freq = calloc(range, sizeof(int));
    for (int i = 0; i < n; i++) freq[nums[i] - minV]++; // direct frequency count

    // Walk from highest possible frequency down until k items collected
    int* res = malloc(k * sizeof(int));
    int idx = 0;
    for (int f = n; f >= 1 && idx < k; f--) {
        for (int v = 0; v < range && idx < k; v++) {
            if (freq[v] == f) res[idx++] = v + minV; // restore original value
        }
    }
    free(freq);
    *returnSize = k;
    return res;
}`,
    },
  ],

  'product-of-array-except-self': [
    {
      title: 'Way 1: Separate Left & Right Product Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* productExceptSelf(int* nums, int n, int* returnSize) {
    int* left = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int* right = malloc(n * sizeof(int));
    int* res = malloc(n * sizeof(int));
    left[0] = 1;
    for (int i = 1; i < n; i++) {
        left[i] = left[i - 1] * nums[i - 1]; // product of elements left of i
    }
    right[n - 1] = 1;
    for (int i = n - 2; i >= 0; i--) {
        right[i] = right[i + 1] * nums[i + 1]; // product of elements right of i
    }
    for (int i = 0; i < n; i++) {
        res[i] = left[i] * right[i]; // combine left and right products
    }
    free(left);
    free(right);
    *returnSize = n;
    return res;
}`,
    },
    {
      title: 'Way 2: Two-Pass Prefix & Suffix in Output (Optimal Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

int* productExceptSelf(int* nums, int n, int* returnSize) {
    int* res = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int prefix = 1;
    for (int i = 0; i < n; i++) {
        res[i] = prefix;      // store left product directly in result
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suffix;     // multiply by running right product
        suffix *= nums[i];
    }
    *returnSize = n;
    return res;  // return final computed answer
}`,
    },
  ],

  'valid-sudoku': [
    {
      title: 'Way 1: 3 Boolean Tables (Easiest)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <stdbool.h>

bool isValidSudoku(char** board, int boardSize, int* boardColSize) {
    bool rows[9][9] = {false};
    bool cols[9][9] = {false};
    bool boxes[9][9] = {false};
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue; // skip empty cells
            int d = board[r][c] - '1';        // map '1'..'9' to 0..8
            int b = (r / 3) * 3 + (c / 3);    // 3x3 box index 0..8
            if (rows[r][d] || cols[c][d] || boxes[b][d]) return false;
            rows[r][d] = cols[c][d] = boxes[b][d] = true; // mark seen
        }
    }
    return true;
}`,
    },
    {
      title: 'Way 2: 9-Bit Bitmasks (Compact)',
      complexity: 'Time O(1) · Space O(1)',
      code: `#include <stdbool.h>

bool isValidSudoku(char** board, int boardSize, int* boardColSize) {
    int rows[9] = {0}, cols[9] = {0}, boxes[9] = {0};
    for (int r = 0; r < 9; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < 9; c++) {
            if (board[r][c] == '.') continue;
            int bit = 1 << (board[r][c] - '1'); // unique bit per digit
            int b = (r / 3) * 3 + (c / 3);
            if ((rows[r] & bit) || (cols[c] & bit) || (boxes[b] & bit)) {
                return false; // duplicate digit found in row, col, or box
            }
            rows[r] |= bit; // set digit bit in all 3 scopes
            cols[c] |= bit;
            boxes[b] |= bit;
        }
    }
    return true;
}`,
    },
  ],

  'encode-and-decode-strings': [
    {
      title: 'Way 1: Length + "#" Prefix (Optimal & Standard)',
      complexity: 'Time O(N) · Space O(N)',
      code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char* encode(char** strs, int n) {
    int cap = 16;
    for (int i = 0; i < n; i++) cap += strlen(strs[i]) + 16;
    char* out = malloc(cap);
    int pos = 0;
    for (int i = 0; i < n; i++) {
        int len = strlen(strs[i]);
        pos += sprintf(out + pos, "%d#%s", len, strs[i]); // write "<len>#<word>"
    }
    out[pos] = '\\0';
    return out;
}

char** decode(const char* s, int* retSize) {
    int cap = 8, count = 0;
    char** res = malloc(cap * sizeof(char*));
    int i = 0;
    while (s[i] != '\\0') {
        int len = 0;
        while (s[i] != '#') len = len * 10 + (s[i++] - '0'); // parse exact byte length
        i++; // skip '#'
        char* word = malloc(len + 1);
        memcpy(word, s + i, len); // read exact len chars regardless of '#' inside text
        word[len] = '\\0';
        if (count == cap) {
            cap *= 2;
            res = realloc(res, cap * sizeof(char*));
        }
        res[count++] = word;
        i += len;
    }
    *retSize = count;
    return res;
}`,
    },
    {
      title: 'Way 2: Escape Special Delimiter ("/" Prefix)',
      complexity: 'Time O(N) · Space O(N)',
      code: `#include <stdlib.h>
#include <string.h>

char* encodeEscaped(char** strs, int n) {
    int cap = 32;
    for (int i = 0; i < n; i++) cap += 2 * strlen(strs[i]) + 4;
    char* out = malloc(cap);  // allocate dynamic array storage on the heap
    int p = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        for (int j = 0; strs[i][j]; j++) {
            if (strs[i][j] == '/' || strs[i][j] == ':') out[p++] = '/'; // escape symbol
            out[p++] = strs[i][j];
        }
        out[p++] = '/'; // "/:" marks end of word cleanly
        out[p++] = ':';
    }
    out[p] = '\\0';
    return out;
}`,
    },
  ],

  'longest-consecutive-sequence': [
    {
      title: 'Way 1: Sort & Count Consecutive Runs (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);  // return final computed answer
}

int longestConsecutive(int* nums, int n) {
    if (n == 0) return 0;
    qsort(nums, n, sizeof(int), cmpInt);
    int best = 1, cur = 1;
    for (int i = 1; i < n; i++) {
        if (nums[i] == nums[i - 1]) continue;     // ignore duplicate numbers
        if (nums[i] == nums[i - 1] + 1) cur++;    // extend streak
        else cur = 1;                             // reset streak on gap
        if (cur > best) best = cur;
    }
    return best;
}`,
    },
    {
      title: 'Way 2: Open-Addressed Hash Set (Optimal O(n))',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int longestConsecutive(int* nums, int n) {
    if (n == 0) return 0;  // early return once base or match condition is met
    int cap = n * 2 + 7;
    int* keys = malloc(cap * sizeof(int));  // allocate dynamic array storage on the heap
    bool* used = calloc(cap, sizeof(bool));
    for (int i = 0; i < n; i++) {
        unsigned int h = (unsigned int)nums[i] * 2654435761u % cap;
        while (used[h] && keys[h] != nums[i]) h = (h + 1) % cap;
        used[h] = true;
        keys[h] = nums[i];
    }
    int best = 0;
    for (int i = 0; i < n; i++) {
        int prev = nums[i] - 1;
        unsigned int hp = (unsigned int)prev * 2654435761u % cap;
        while (used[hp] && keys[hp] != prev) hp = (hp + 1) % cap;
        if (used[hp]) continue; // not the start of a sequence
        int cur = nums[i], len = 0;
        while (true) {
            unsigned int hc = (unsigned int)cur * 2654435761u % cap;
            while (used[hc] && keys[hc] != cur) hc = (hc + 1) % cap;
            if (!used[hc]) break; // streak ended
            len++;
            cur++;
        }
        if (len > best) best = len;
    }
    free(keys);
    free(used);
    return best;
}`,
    },
  ],

  // ================= TWO POINTERS (5) =================
  'valid-palindrome': [
    {
      title: 'Way 1: In-Place Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <ctype.h>
#include <stdbool.h>
#include <string.h>

bool isPalindrome(const char* s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++; // skip non-alphanumeric left
        while (l < r && !isalnum((unsigned char)s[r])) r--; // skip non-alphanumeric right
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {
            return false; // mismatch found
        }
        l++;  // advance left pointer inward
        r--;
    }
    return true;
}`,
    },
    {
      title: 'Way 2: Clean Copy + Mirror Check (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <ctype.h>
#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isPalindrome(const char* s) {
    int n = strlen(s), m = 0;
    char* clean = malloc(n + 1);  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        if (isalnum((unsigned char)s[i])) {
            clean[m++] = (char)tolower((unsigned char)s[i]); // keep lowercase alnum
        }
    }
    for (int i = 0; i < m / 2; i++) {
        if (clean[i] != clean[m - 1 - i]) { // mirror compare
            free(clean);
            return false;  // condition failed — return false
        }
    }
    free(clean);
    return true;
}`,
    },
  ],

  'two-sum-ii': [
    {
      title: 'Way 1: Two Pointers from Ends (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

int* twoSum(int* numbers, int n, int target, int* returnSize) {
    int l = 0, r = n - 1;
    int* res = malloc(2 * sizeof(int));  // allocate dynamic array storage on the heap
    *returnSize = 2;
    while (l < r) {
        int sum = numbers[l] + numbers[r];
        if (sum == target) {
            res[0] = l + 1; // convert to 1-based indices
            res[1] = r + 1;
            return res;
        }
        if (sum < target) l++; // sum too small -> move left right
        else r--;              // sum too big -> move right left
    }
    return res;
}`,
    },
    {
      title: 'Way 2: Binary Search Partner (Easy Alternative)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

int* twoSum(int* numbers, int n, int target, int* returnSize) {
    int* res = malloc(2 * sizeof(int));  // allocate dynamic array storage on the heap
    *returnSize = 2;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int need = target - numbers[i];
        int l = i + 1, r = n - 1; // search only to the right of i
        while (l <= r) {
            int mid = l + (r - l) / 2;  // pick midpoint safely without integer overflow
            if (numbers[mid] == need) {
                res[0] = i + 1;
                res[1] = mid + 1;
                return res;
            }
            if (numbers[mid] < need) l = mid + 1;
            else r = mid - 1;
        }
    }
    return res;
}`,
    },
  ],

  '3sum': [
    {
      title: 'Way 1: Sort + Two Pointers (Optimal)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

int** threeSum(int* nums, int n, int* retSize, int** retCols) {
    qsort(nums, n, sizeof(int), cmpInt);
    int cap = 64, count = 0;
    int** res = malloc(cap * sizeof(int*));
    for (int i = 0; i < n - 2; i++) {
        if (nums[i] > 0) break; // sorted positive values cannot sum to 0
        if (i > 0 && nums[i] == nums[i - 1]) continue; // skip duplicate anchor
        int l = i + 1, r = n - 1;
        while (l < r) {
            int sum = nums[i] + nums[l] + nums[r];
            if (sum < 0) l++;
            else if (sum > 0) r--;
            else {
                if (count == cap) {
                    cap *= 2;
                    res = realloc(res, cap * sizeof(int*));
                }
                res[count] = malloc(3 * sizeof(int));
                res[count][0] = nums[i];
                res[count][1] = nums[l];
                res[count][2] = nums[r];
                count++;
                while (l < r && nums[l] == nums[l + 1]) l++; // skip duplicate left
                while (l < r && nums[r] == nums[r - 1]) r--; // skip duplicate right
                l++;
                r--;
            }
        }
    }
    *retCols = malloc(count * sizeof(int));
    for (int i = 0; i < count; i++) (*retCols)[i] = 3;
    *retSize = count;
    return res;
}`,
    },
    {
      title: 'Way 2: Sort + Binary Search 3rd Value (Easiest Logic)',
      complexity: 'Time O(n² log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpInt(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

int** threeSum(int* nums, int n, int* retSize, int** retCols) {
    qsort(nums, n, sizeof(int), cmpInt);  // sort elements so duplicates or bounds sit in order
    int cap = 64, count = 0;
    int** res = malloc(cap * sizeof(int*));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        for (int j = i + 1; j < n - 1; j++) {  // scan through each element one step at a time
            if (j > i + 1 && nums[j] == nums[j - 1]) continue;
            int need = -(nums[i] + nums[j]); // exact 3rd value needed
            int l = j + 1, r = n - 1;
            while (l <= r) {
                int mid = l + (r - l) / 2;
                if (nums[mid] == need) {
                    if (count == cap) { cap *= 2; res = realloc(res, cap * sizeof(int*)); }
                    res[count] = malloc(3 * sizeof(int));
                    res[count][0] = nums[i]; res[count][1] = nums[j]; res[count][2] = need;
                    count++;
                    break;
                }
                if (nums[mid] < need) l = mid + 1;
                else r = mid - 1;
            }
        }
    }
    *retCols = malloc(count * sizeof(int));
    for (int i = 0; i < count; i++) (*retCols)[i] = 3;
    *retSize = count;
    return res;
}`,
    },
  ],

  'container-with-most-water': [
    {
      title: 'Way 1: Converging Two Pointers (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxArea(int* height, int n) {
    int l = 0, r = n - 1, best = 0;
    while (l < r) {
        int h = height[l] < height[r] ? height[l] : height[r]; // bottleneck height
        int area = h * (r - l);
        if (area > best) best = area;
        if (height[l] < height[r]) l++; // move shorter wall inward
        else r--;
    }
    return best;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Check Every Pair (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `int maxArea(int* height, int n) {
    int best = 0;
    for (int l = 0; l < n; l++) {  // advance left pointer inward
        for (int r = l + 1; r < n; r++) {
            int h = height[l] < height[r] ? height[l] : height[r]; // shorter wall sets level
            int area = h * (r - l);
            if (area > best) best = area; // keep largest water area
        }
    }
    return best;
}`,
    },
  ],

  'trapping-rain-water': [
    {
      title: 'Way 1: Prefix & Suffix Max Arrays (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int trap(int* height, int n) {
    if (n == 0) return 0;  // early return once base or match condition is met
    int* leftMax = malloc(n * sizeof(int));
    int* rightMax = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    leftMax[0] = height[0];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        leftMax[i] = height[i] > leftMax[i - 1] ? height[i] : leftMax[i - 1];
    }
    rightMax[n - 1] = height[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        rightMax[i] = height[i] > rightMax[i + 1] ? height[i] : rightMax[i + 1];
    }
    int water = 0;
    for (int i = 0; i < n; i++) {
        int wall = leftMax[i] < rightMax[i] ? leftMax[i] : rightMax[i]; // lower bound traps water
        water += wall - height[i];
    }
    free(leftMax);
    free(rightMax);
    return water;
}`,
    },
    {
      title: 'Way 2: Two Pointers (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int trap(int* height, int n) {
    int l = 0, r = n - 1;
    int lMax = 0, rMax = 0, water = 0;
    while (l < r) {
        if (height[l] < height[r]) {
            if (height[l] >= lMax) lMax = height[l]; // update tallest left wall
            else water += lMax - height[l];          // trapped above bar l
            l++;
        } else {
            if (height[r] >= rMax) rMax = height[r]; // update tallest right wall
            else water += rMax - height[r];          // trapped above bar r
            r--;
        }
    }
    return water;
}`,
    },
  ],

  // ================= SLIDING WINDOW (6) =================
  'best-time-to-buy-and-sell-stock': [
    {
      title: 'Way 1: Track Lowest Price So Far (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int maxProfit(int* prices, int n) {
    int minBuy = prices[0]; // cheapest buying day seen so far
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (prices[i] < minBuy) minBuy = prices[i]; // found cheaper buy price
        else if (prices[i] - minBuy > best) best = prices[i] - minBuy; // better profit
    }
    return best;
}`,
    },
    {
      title: 'Way 2: Try Every Buy & Sell Day (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `int maxProfit(int* prices, int n) {
    int best = 0;
    for (int buy = 0; buy < n; buy++) {  // scan through each element one step at a time
        for (int sell = buy + 1; sell < n; sell++) {
            int profit = prices[sell] - prices[buy]; // sell must happen after buy
            if (profit > best) best = profit;
        }
    }
    return best;  // return final computed answer
}`,
    },
  ],

  'longest-substring-without-repeating-characters': [
    {
      title: 'Way 1: Last-Seen Index Jump (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <string.h>

int lengthOfLongestSubstring(const char* s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1; // -1 means unseen
    int l = 0, best = 0;
    for (int r = 0; s[r] != '\\0'; r++) {  // loop through each row or index in sequence
        unsigned char ch = (unsigned char)s[r];
        if (last[ch] >= l) l = last[ch] + 1; // jump left past previous duplicate
        last[ch] = r;
        int len = r - l + 1;
        if (len > best) best = len;
    }
    return best;
}`,
    },
    {
      title: 'Way 2: Sliding Window With Frequency Array (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int lengthOfLongestSubstring(const char* s) {
    int freq[256] = {0};  // initialize counts or DP table with starting zeros
    int l = 0, best = 0;
    for (int r = 0; s[r] != '\\0'; r++) {  // loop through each row or index in sequence
        unsigned char ch = (unsigned char)s[r];
        freq[ch]++;
        while (freq[ch] > 1) { // shrink left until duplicate clears
            freq[(unsigned char)s[l]]--;
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    return best;
}`,
    },
  ],

  'longest-repeating-character-replacement': [
    {
      title: 'Way 1: Sliding Window With maxFreq (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int characterReplacement(const char* s, int k) {
    int count[26] = {0};  // initialize counts or DP table with starting zeros
    int l = 0, maxFreq = 0, best = 0;
    for (int r = 0; s[r] != '\\0'; r++) {
        int idx = s[r] - 'A';
        count[idx]++;
        if (count[idx] > maxFreq) maxFreq = count[idx]; // peak single-letter count
        while ((r - l + 1) - maxFreq > k) { // need > k replacements -> shrink
            count[s[l] - 'A']--;
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    return best;
}`,
    },
    {
      title: 'Way 2: Recompute Window Max Explicitly (Easiest)',
      complexity: 'Time O(26 · n) · Space O(1)',
      code: `int characterReplacement(const char* s, int k) {
    int count[26] = {0};  // initialize counts or DP table with starting zeros
    int l = 0, best = 0;
    for (int r = 0; s[r] != '\\0'; r++) {  // loop through each row or index in sequence
        count[s[r] - 'A']++;
        while (1) {
            int top = 0;
            for (int c = 0; c < 26; c++) if (count[c] > top) top = count[c];
            if ((r - l + 1) - top <= k) break; // valid window reached
            count[s[l] - 'A']--;               // evict left character
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    return best;
}`,
    },
  ],

  'permutation-in-string': [
    {
      title: 'Way 1: Fixed Window + 26-Slot Array Match (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>
#include <string.h>

static bool sameCounts(const int a[26], const int b[26]) {
    for (int i = 0; i < 26; i++) if (a[i] != b[i]) return false;
    return true;  // all checks passed — return true
}

bool checkInclusion(const char* s1, const char* s2) {
    int n1 = strlen(s1), n2 = strlen(s2);
    if (n1 > n2) return false;
    int need[26] = {0}, win[26] = {0};
    for (int i = 0; i < n1; i++) {
        need[s1[i] - 'a']++;
        win[s2[i] - 'a']++; // fill initial window of size n1
    }
    if (sameCounts(need, win)) return true;
    for (int r = n1; r < n2; r++) {
        win[s2[r] - 'a']++;      // add new right letter
        win[s2[r - n1] - 'a']--; // drop outgoing left letter
        if (sameCounts(need, win)) return true;
    }
    return false;
}`,
    },
    {
      title: 'Way 2: Track Matched Letters Count (Optimal O(n))',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>
#include <string.h>

bool checkInclusion(const char* s1, const char* s2) {
    int n1 = strlen(s1), n2 = strlen(s2);
    if (n1 > n2) return false;  // early return once base or match condition is met
    int need[26] = {0}, win[26] = {0};
    for (int i = 0; i < n1; i++) {  // scan through each element one step at a time
        need[s1[i] - 'a']++;
        win[s2[i] - 'a']++;
    }
    int matches = 0;
    for (int c = 0; c < 26; c++) if (need[c] == win[c]) matches++;
    for (int r = n1; r < n2; r++) {
        if (matches == 26) return true; // all 26 frequencies match
        int in = s2[r] - 'a', out = s2[r - n1] - 'a';
        win[in]++;
        if (win[in] == need[in]) matches++;
        else if (win[in] == need[in] + 1) matches--;
        win[out]--;
        if (win[out] == need[out]) matches++;
        else if (win[out] == need[out] - 1) matches--;
    }
    return matches == 26;  // return final computed answer
}`,
    },
  ],

  'minimum-window-substring': [
    {
      title: 'Way 1: Expand Until Valid, Then Shrink (Optimal)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <limits.h>
#include <stdlib.h>
#include <string.h>

char* minWindow(const char* s, const char* t) {
    int need[128] = {0}, have[128] = {0};  // initialize counts or DP table with starting zeros
    int required = 0;
    for (int i = 0; t[i]; i++) {
        if (need[(unsigned char)t[i]]++ == 0) required++; // count distinct chars needed
    }
    int l = 0, formed = 0, bestLen = INT_MAX, bestStart = 0;
    for (int r = 0; s[r]; r++) {
        unsigned char c = (unsigned char)s[r];
        have[c]++;
        if (need[c] > 0 && have[c] == need[c]) formed++;
        while (formed == required) { // window satisfies all of t
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestStart = l;
            }
            unsigned char lc = (unsigned char)s[l++];
            have[lc]--;
            if (need[lc] > 0 && have[lc] < need[lc]) formed--;
        }
    }
    if (bestLen == INT_MAX) return calloc(1, 1); // empty string ""
    char* res = malloc(bestLen + 1);
    memcpy(res, s + bestStart, bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
    },
    {
      title: 'Way 2: Direct Missing Counter Check (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `#include <limits.h>
#include <stdlib.h>
#include <string.h>

char* minWindow(const char* s, const char* t) {
    int need[128] = {0};  // initialize counts or DP table with starting zeros
    int missing = strlen(t);
    for (int i = 0; i < missing; i++) need[(unsigned char)t[i]]++;
    int l = 0, bestStart = 0, bestLen = INT_MAX;
    for (int r = 0; s[r]; r++) {
        unsigned char rc = (unsigned char)s[r];
        if (need[rc] > 0) missing--; // satisfied one needed character
        need[rc]--;
        while (missing == 0) {       // all chars of t covered
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
            unsigned char lc = (unsigned char)s[l++];
            need[lc]++;
            if (need[lc] > 0) missing++; // lost a required char
        }
    }
    if (bestLen == INT_MAX) return calloc(1, 1);
    char* res = malloc(bestLen + 1);
    memcpy(res, s + bestStart, bestLen);
    res[bestLen] = '\\0';
    return res;
}`,
    },
  ],

  'sliding-window-maximum': [
    {
      title: 'Way 1: Scan Each Window of Size k (Easiest)',
      complexity: 'Time O(n · k) · Space O(n)',
      code: `#include <stdlib.h>

int* maxSlidingWindow(int* nums, int n, int k, int* returnSize) {
    int outLen = n - k + 1;
    int* res = malloc(outLen * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 0; i < outLen; i++) {
        int best = nums[i];
        for (int j = i + 1; j < i + k; j++) {
            if (nums[j] > best) best = nums[j]; // max inside [i .. i+k-1]
        }
        res[i] = best;
    }
    *returnSize = outLen;
    return res;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Monotonic Decreasing Deque Array (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* maxSlidingWindow(int* nums, int n, int k, int* returnSize) {
    int* dq = malloc(n * sizeof(int)); // circular/array deque storing indices
    int* res = malloc((n - k + 1) * sizeof(int));
    int head = 0, tail = 0, out = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && dq[head] <= i - k) head++; // drop index outside window
        while (head < tail && nums[dq[tail - 1]] <= nums[i]) {
            tail--; // smaller elements can never be window max again
        }
        dq[tail++] = i;
        if (i >= k - 1) res[out++] = nums[dq[head]]; // front of deque is max
    }
    free(dq);
    *returnSize = out;
    return res;
}`,
    },
  ],

  // ================= STACK (7) =================
  'valid-parentheses': [
    {
      title: 'Way 1: Char Array Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isValid(const char* s) {
    int n = strlen(s);
    char* st = malloc(n + 1);  // allocate dynamic array storage on the heap
    int top = 0;
    for (int i = 0; i < n; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') {
            st[top++] = c; // push opening bracket
        } else {
            if (top == 0) { free(st); return false; }
            char open = st[--top]; // match against latest opener
            if ((c == ')' && open != '(') ||
                (c == ']' && open != '[') ||
                (c == '}' && open != '{')) {
                free(st);
                return false;
            }
        }
    }
    free(st);
    return top == 0; // valid only if no unclosed brackets left
}`,
    },
    {
      title: 'Way 2: Push Expected Closing Char (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

bool isValid(const char* s) {
    int n = strlen(s), top = 0;
    char* st = malloc(n + 1);
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') st[top++] = ')';      // expect ')' later
        else if (s[i] == '[') st[top++] = ']'; // expect ']' later
        else if (s[i] == '{') st[top++] = '}'; // expect '}' later
        else if (top == 0 || st[--top] != s[i]) {
            free(st);
            return false; // wrong closer or empty stack
        }
    }
    free(st);
    return top == 0;
}`,
    },
  ],

  'min-stack': [
    {
      title: 'Way 1: Twin Stacks (Values + Running Min) (Easiest)',
      complexity: 'Time O(1) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct {
    int* vals;
    int* mins;
    int top;
} MinStack;

MinStack* minStackCreate(void) {
    MinStack* obj = malloc(sizeof(MinStack));  // allocate dynamic array storage on the heap
    obj->vals = malloc(30000 * sizeof(int));  // allocate dynamic array storage on the heap
    obj->mins = malloc(30000 * sizeof(int)); // mins[i] = min of vals[0..i]
    obj->top = 0;
    return obj;  // return final computed answer
}

void minStackPush(MinStack* obj, int val) {
    int curMin = (obj->top == 0 || val < obj->mins[obj->top - 1])
                     ? val : obj->mins[obj->top - 1];
    obj->vals[obj->top] = val;
    obj->mins[obj->top] = curMin;
    obj->top++;
}

void minStackPop(MinStack* obj) { obj->top--; }
int minStackTop(MinStack* obj) { return obj->vals[obj->top - 1]; }
int minStackGetMin(MinStack* obj) { return obj->mins[obj->top - 1]; }
void minStackFree(MinStack* obj) { free(obj->vals); free(obj->mins); free(obj); }`,
    },
    {
      title: 'Way 2: Linked Node Stack Carrying Local Min',
      complexity: 'Time O(1) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct StackNode {
    int val;
    int minVal;
    struct StackNode* next;
} StackNode;

typedef struct { StackNode* head; } MinStack;

MinStack* minStackCreate(void) {
    MinStack* obj = malloc(sizeof(MinStack));  // allocate dynamic array storage on the heap
    obj->head = NULL;
    return obj;  // return final computed answer
}

void minStackPush(MinStack* obj, int val) {
    StackNode* node = malloc(sizeof(StackNode));  // allocate dynamic array storage on the heap
    node->val = val;
    // Store minimum seen from this node downward
    node->minVal = (obj->head == NULL || val < obj->head->minVal) ? val : obj->head->minVal;
    node->next = obj->head;
    obj->head = node;
}

void minStackPop(MinStack* obj) {
    StackNode* old = obj->head;
    obj->head = old->next;
    free(old);
}
int minStackTop(MinStack* obj) { return obj->head->val; }
int minStackGetMin(MinStack* obj) { return obj->head->minVal; }`,
    },
  ],

  'evaluate-reverse-polish-notation': [
    {
      title: 'Way 1: Integer Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

int evalRPN(char** tokens, int n) {
    long* st = malloc(n * sizeof(long));  // allocate dynamic array storage on the heap
    int top = 0;
    for (int i = 0; i < n; i++) {
        char* t = tokens[i];
        if (strlen(t) == 1 && (t[0] == '+' || t[0] == '-' || t[0] == '*' || t[0] == '/')) {
            long b = st[--top], a = st[--top]; // pop right operand first, then left
            if (t[0] == '+') st[top++] = a + b;
            else if (t[0] == '-') st[top++] = a - b;
            else if (t[0] == '*') st[top++] = a * b;
            else st[top++] = a / b; // C integer division truncates toward zero
        } else {
            st[top++] = strtol(t, NULL, 10); // push parsed integer
        }
    }
    int ans = (int)st[0];
    free(st);
    return ans;
}`,
    },
    {
      title: 'Way 2: Recursive Evaluation From End (No Explicit Stack)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

static long evalRec(char** tokens, int* idx) {
    char* t = tokens[(*idx)--]; // consume token from right to left
    if (t[1] == '\\0' && (t[0] == '+' || t[0] == '-' || t[0] == '*' || t[0] == '/')) {
        long right = evalRec(tokens, idx); // evaluate right operand first
        long left = evalRec(tokens, idx);
        if (t[0] == '+') return left + right;
        if (t[0] == '-') return left - right;
        if (t[0] == '*') return left * right;
        return left / right;  // return final computed answer
    }
    return strtol(t, NULL, 10);  // return final computed answer
}

int evalRPN(char** tokens, int n) {
    int idx = n - 1;
    return (int)evalRec(tokens, &idx);
}`,
    },
  ],

  'generate-parentheses': [
    {
      title: 'Way 1: Backtracking With Open/Close Counts (Optimal)',
      complexity: 'Time O(4^n / sqrt(n)) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static void dfs(int n, int open, int close, char* cur, int len,
                char*** res, int* count, int* cap) {
    if (len == 2 * n) {
        if (*count == *cap) { *cap *= 2; *res = realloc(*res, *cap * sizeof(char*)); }
        cur[len] = '\\0';
        (*res)[(*count)++] = strdup(cur); // save complete valid string
        return;
    }
    if (open < n) {
        cur[len] = '('; // add '(' whenever we have openers left
        dfs(n, open + 1, close, cur, len + 1, res, count, cap);
    }
    if (close < open) {
        cur[len] = ')'; // add ')' only if an unmatched '(' exists
        dfs(n, open, close + 1, cur, len + 1, res, count, cap);
    }
}

char** generateParenthesis(int n, int* returnSize) {
    int cap = 32, count = 0;
    char** res = malloc(cap * sizeof(char*));  // allocate dynamic array storage on the heap
    char* cur = malloc(2 * n + 1);
    dfs(n, 0, 0, cur, 0, &res, &count, &cap);
    free(cur);
    *returnSize = count;
    return res;
}`,
    },
    {
      title: 'Way 2: Try All 2^(2n) Strings & Check Balance (Easiest)',
      complexity: 'Time O(n · 2^(2n)) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static bool isBalanced(const char* s, int len) {
    int bal = 0;
    for (int i = 0; i < len; i++) {  // scan through each element one step at a time
        bal += (s[i] == '(') ? 1 : -1;
        if (bal < 0) return false; // closed before opening
    }
    return bal == 0;  // return final computed answer
}

static void genAll(int pos, int total, char* buf, char*** res, int* cnt, int* cap) {
    if (pos == total) {
        if (isBalanced(buf, total)) {
            if (*cnt == *cap) { *cap *= 2; *res = realloc(*res, *cap * sizeof(char*)); }
            buf[total] = '\\0';
            (*res)[(*cnt)++] = strdup(buf);
        }
        return;
    }
    buf[pos] = '('; genAll(pos + 1, total, buf, res, cnt, cap);
    buf[pos] = ')'; genAll(pos + 1, total, buf, res, cnt, cap);
}`,
    },
  ],

  'daily-temperatures': [
    {
      title: 'Way 1: Monotonic Decreasing Index Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* dailyTemperatures(int* temps, int n, int* returnSize) {
    int* res = calloc(n, sizeof(int)); // initialized to 0 days
    int* st = malloc(n * sizeof(int)); // indices waiting for warmer day
    int top = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        while (top > 0 && temps[i] > temps[st[top - 1]]) {
            int prev = st[--top];
            res[prev] = i - prev; // days waited until warmer day i
        }
        st[top++] = i;
    }
    free(st);
    *returnSize = n;
    return res;
}`,
    },
    {
      title: 'Way 2: Simple Nested Loop (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `#include <stdlib.h>

int* dailyTemperatures(int* temps, int n, int* returnSize) {
    int* res = calloc(n, sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (temps[j] > temps[i]) { // first warmer future day
                res[i] = j - i;
                break;
            }
        }
    }
    *returnSize = n;
    return res;  // return final computed answer
}`,
    },
  ],

  'car-fleet': [
    {
      title: 'Way 1: Sort by Start Position + Compare Arrival Times (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int pos; double time; } Car;

static int cmpPosDesc(const void* a, const void* b) {
    return ((const Car*)b)->pos - ((const Car*)a)->pos; // closest to target first
}

int carFleet(int target, int* position, int n, int* speed, int speedSize) {
    Car* cars = malloc(n * sizeof(Car));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        cars[i].pos = position[i];
        cars[i].time = (double)(target - position[i]) / speed[i]; // ETA to target
    }
    qsort(cars, n, sizeof(Car), cmpPosDesc);
    int fleets = 0;
    double slowest = 0.0;
    for (int i = 0; i < n; i++) {
        if (cars[i].time > slowest) { // cannot catch car ahead -> new fleet
            fleets++;
            slowest = cars[i].time;
        }
    }
    free(cars);
    return fleets;
}`,
    },
    {
      title: 'Way 2: Sort Ascending + Monotonic Stack',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int pos; int spd; } CarInfo;

static int cmpAsc(const void* a, const void* b) {
    return ((const CarInfo*)a)->pos - ((const CarInfo*)b)->pos;  // return final computed answer
}

int carFleet(int target, int* position, int n, int* speed, int speedSize) {
    CarInfo* cars = malloc(n * sizeof(CarInfo));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) cars[i] = (CarInfo){position[i], speed[i]};
    qsort(cars, n, sizeof(CarInfo), cmpAsc);
    double* st = malloc(n * sizeof(double));
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        double t = (double)(target - cars[i].pos) / cars[i].spd;
        if (top == 0 || t > st[top - 1]) { // strictly slower than fleet ahead
            st[top++] = t;
        }
    }
    free(cars);
    free(st);
    return top; // stack size equals number of fleets
}`,
    },
  ],

  'largest-rectangle-in-histogram': [
    {
      title: 'Way 1: Monotonic Increasing Index Stack (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int largestRectangleArea(int* heights, int n) {
    int* st = malloc((n + 1) * sizeof(int));  // allocate dynamic array storage on the heap
    int top = 0, best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : heights[i]; // sentinel 0 flushes stack at end
        while (top > 0 && curH < heights[st[top - 1]]) {
            int h = heights[st[--top]];
            int width = (top == 0) ? i : (i - st[top - 1] - 1); // span between smaller bars
            if (h * width > best) best = h * width;
        }
        st[top++] = i;
    }
    free(st);  // free temporary heap memory to prevent leaks
    return best;
}`,
    },
    {
      title: 'Way 2: Expand Left & Right From Each Bar (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `int largestRectangleArea(int* heights, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        int l = i, r = i;
        while (l > 0 && heights[l - 1] >= heights[i]) l--;     // expand left while >= h[i]
        while (r + 1 < n && heights[r + 1] >= heights[i]) r++; // expand right while >= h[i]
        int area = heights[i] * (r - l + 1);
        if (area > best) best = area;
    }
    return best;
}`,
    },
  ],

  // ================= BINARY SEARCH (7) =================
  'binary-search': [
    {
      title: 'Way 1: Iterative Left/Right Pointers (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `int search(int* nums, int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2; // prevents signed integer overflow
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1; // target in right half
        else r = mid - 1;                    // target in left half
    }
    return -1;
}`,
    },
    {
      title: 'Way 2: Recursive Binary Search (Clean Alternative)',
      complexity: 'Time O(log n) · Space O(log n)',
      code: `static int binSearch(int* nums, int l, int r, int target) {
    if (l > r) return -1; // empty search range
    int mid = l + (r - l) / 2;
    if (nums[mid] == target) return mid;  // early return once base or match condition is met
    if (nums[mid] < target) return binSearch(nums, mid + 1, r, target);
    return binSearch(nums, l, mid - 1, target);  // return final computed answer
}

int search(int* nums, int n, int target) {
    return binSearch(nums, 0, n - 1, target);
}`,
    },
  ],

  'search-a-2d-matrix': [
    {
      title: 'Way 1: Treat Matrix as Flat Sorted 1D Array (Optimal)',
      complexity: 'Time O(log(m · n)) · Space O(1)',
      code: `#include <stdbool.h>

bool searchMatrix(int** matrix, int rows, int* matrixColSize, int target) {
    int cols = matrixColSize[0];
    int l = 0, r = rows * cols - 1;
    while (l <= r) {  // keep narrowing search range until pointers meet
        int mid = l + (r - l) / 2;
        int val = matrix[mid / cols][mid % cols]; // convert 1D index -> (row, col)
        if (val == target) return true;
        if (val < target) l = mid + 1;
        else r = mid - 1;
    }
    return false;  // condition failed — return false
}`,
    },
    {
      title: 'Way 2: Binary Search Row, Then Column (Easiest)',
      complexity: 'Time O(log m + log n) · Space O(1)',
      code: `#include <stdbool.h>

bool searchMatrix(int** matrix, int rows, int* matrixColSize, int target) {
    int cols = matrixColSize[0];
    int top = 0, bot = rows - 1, row = -1;  // stack tracks pending elements in LIFO order
    while (top <= bot) {
        int mid = top + (bot - top) / 2;  // pick midpoint safely without integer overflow
        if (target < matrix[mid][0]) bot = mid - 1;
        else if (target > matrix[mid][cols - 1]) top = mid + 1;
        else { row = mid; break; } // target falls inside this row's range
    }
    if (row == -1) return false;  // early return once base or match condition is met
    int l = 0, r = cols - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (matrix[row][mid] == target) return true;
        if (matrix[row][mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return false;
}`,
    },
  ],

  'koko-eating-bananas': [
    {
      title: 'Way 1: Binary Search Eating Speed (Optimal)',
      complexity: 'Time O(n log maxPile) · Space O(1)',
      code: `int minEatingSpeed(int* piles, int n, int h) {
    int l = 1, r = 1;
    for (int i = 0; i < n; i++) if (piles[i] > r) r = piles[i]; // max possible speed
    while (l < r) {
        int mid = l + (r - l) / 2;
        long hours = 0;
        for (int i = 0; i < n; i++) {
            hours += (piles[i] + mid - 1) / mid; // integer ceiling division
        }
        if (hours <= h) r = mid; // mid works -> try slower speed
        else l = mid + 1;        // too slow -> need faster speed
    }
    return l;
}`,
    },
    {
      title: 'Way 2: Linear Speed Search (Easiest Idea)',
      complexity: 'Time O(n · maxPile) · Space O(1)',
      code: `int minEatingSpeed(int* piles, int n, int h) {
    int maxPile = 1;
    for (int i = 0; i < n; i++) if (piles[i] > maxPile) maxPile = piles[i];
    for (int k = 1; k <= maxPile; k++) { // test speeds 1, 2, 3...
        long hours = 0;
        for (int i = 0; i < n; i++) hours += (piles[i] + k - 1) / k;
        if (hours <= h) return k; // first valid speed is the minimum
    }
    return maxPile;  // return final computed answer
}`,
    },
  ],

  'find-minimum-in-rotated-sorted-array': [
    {
      title: 'Way 1: Compare Mid With Right Endpoint (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `int findMin(int* nums, int n) {
    int l = 0, r = n - 1;
    while (l < r) {  // keep narrowing search range until pointers meet
        int mid = l + (r - l) / 2;
        if (nums[mid] > nums[r]) l = mid + 1; // min lies strictly right of mid
        else r = mid;                         // mid could be the minimum
    }
    return nums[l];
}`,
    },
    {
      title: 'Way 2: Simple Linear Minimum Scan (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int findMin(int* nums, int n) {
    int best = nums[0];
    for (int i = 1; i < n; i++) {
        if (nums[i] < best) return nums[i]; // first drop is the rotation pivot
    }
    return best; // array was not rotated
}`,
    },
  ],

  'search-in-rotated-sorted-array': [
    {
      title: 'Way 1: One-Pass Sorted-Half Binary Search (Optimal)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `int search(int* nums, int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {  // keep narrowing search range until pointers meet
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) { // left half [l..mid] is sorted
            if (nums[l] <= target && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {                     // right half [mid..r] is sorted
            if (nums[mid] < target && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
    },
    {
      title: 'Way 2: Find Pivot + Binary Search Side (Easiest)',
      complexity: 'Time O(log n) · Space O(1)',
      code: `static int bsearchRange(int* nums, int l, int r, int target) {
    while (l <= r) {  // keep narrowing search range until pointers meet
        int m = l + (r - l) / 2;
        if (nums[m] == target) return m;  // early return once base or match condition is met
        if (nums[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;  // no valid match found — return default value
}

int search(int* nums, int n, int target) {
    int l = 0, r = n - 1;
    while (l < r) {
        int m = l + (r - l) / 2;
        if (nums[m] > nums[r]) l = m + 1;
        else r = m;
    }
    int pivot = l; // index of smallest element
    int leftAns = bsearchRange(nums, 0, pivot - 1, target);
    return leftAns != -1 ? leftAns : bsearchRange(nums, pivot, n - 1, target);
}`,
    },
  ],

  'time-based-key-value-store': [
    {
      title: 'Way 1: Dynamic Array + Binary Search Timestamp (Optimal)',
      complexity: 'Time O(1) set, O(log n) get · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

typedef struct { int ts; char* val; } Entry;
typedef struct { char* key; Entry* arr; int size; int cap; } Bucket;
typedef struct { Bucket* buckets; int count; int cap; } TimeMap;

static Bucket* findBucket(TimeMap* obj, const char* key) {
    for (int i = 0; i < obj->count; i++) {  // scan through each element one step at a time
        if (strcmp(obj->buckets[i].key, key) == 0) return &obj->buckets[i];
    }
    return NULL;  // no valid match found — return default value
}

void timeMapSet(TimeMap* obj, const char* key, const char* val, int timestamp) {
    Bucket* b = findBucket(obj, key);
    if (!b) {
        if (obj->count == obj->cap) {
            obj->cap = obj->cap ? obj->cap * 2 : 16;
            obj->buckets = realloc(obj->buckets, obj->cap * sizeof(Bucket));
        }
        b = &obj->buckets[obj->count++];
        b->key = strdup(key); b->arr = NULL; b->size = 0; b->cap = 0;
    }
    if (b->size == b->cap) {
        b->cap = b->cap ? b->cap * 2 : 8;
        b->arr = realloc(b->arr, b->cap * sizeof(Entry));
    }
    b->arr[b->size++] = (Entry){timestamp, strdup(val)}; // timestamps strictly increase
}

const char* timeMapGet(TimeMap* obj, const char* key, int timestamp) {
    Bucket* b = findBucket(obj, key);
    if (!b) return "";
    int l = 0, r = b->size - 1, ans = -1;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (b->arr[m].ts <= timestamp) { ans = m; l = m + 1; } // try newer valid ts
        else r = m - 1;
    }
    return ans == -1 ? "" : b->arr[ans].val;
}`,
    },
    {
      title: 'Way 2: Linear Scan Reverse From Latest Entry (Easiest)',
      complexity: 'Time O(1) set, O(n) get · Space O(n)',
      code: `#include <string.h>

typedef struct { char key[32]; char val[32]; int ts; } LogItem;

const char* simpleGet(LogItem* logs, int count, const char* key, int timestamp) {
    // Walk newest-to-oldest so first matching key with ts <= timestamp wins
    for (int i = count - 1; i >= 0; i--) {
        if (logs[i].ts <= timestamp && strcmp(logs[i].key, key) == 0) {
            return logs[i].val;  // return final computed answer
        }
    }
    return ""; // no value recorded at or before timestamp
}`,
    },
  ],

  'median-of-two-sorted-arrays': [
    {
      title: 'Way 1: Merge Walk Until Middle (Easiest)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `double findMedianSortedArrays(int* A, int m, int* B, int n) {
    int total = m + n;
    int i = 0, j = 0, prev = 0, curr = 0;
    // scan through each element one step at a time
    for (int step = 0; step <= total / 2; step++) {
        prev = curr; // keep previous value for even-length average
        if (i < m && (j >= n || A[i] <= B[j])) curr = A[i++];
        else curr = B[j++];
    }
    return (total % 2 == 1) ? curr : (prev + curr) / 2.0;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Binary Search Partition on Smaller Array (Optimal)',
      complexity: 'Time O(log min(m, n)) · Space O(1)',
      code: `#include <limits.h>

double findMedianSortedArrays(int* A, int m, int* B, int n) {
    if (m > n) return findMedianSortedArrays(B, n, A, m); // always binary search smaller
    int half = (m + n + 1) / 2;
    int l = 0, r = m;
    while (l <= r) {
        int i = l + (r - l) / 2; // elements taken from A
        int j = half - i;        // elements taken from B
        int aL = (i > 0) ? A[i - 1] : INT_MIN;
        int aR = (i < m) ? A[i]     : INT_MAX;
        int bL = (j > 0) ? B[j - 1] : INT_MIN;
        int bR = (j < n) ? B[j]     : INT_MAX;
        if (aL <= bR && bL <= aR) {
            int maxLeft = aL > bL ? aL : bL;
            if ((m + n) % 2 == 1) return maxLeft;
            int minRight = aR < bR ? aR : bR;
            return (maxLeft + minRight) / 2.0;
        }
        if (aL > bR) r = i - 1; // too many from A
        else l = i + 1;         // too few from A
    }
    return 0.0;
}`,
    },
  ],

  // ================= LINKED LIST (11) =================
  'reverse-linked-list': [
    {
      title: 'Way 1: Iterative Three-Pointer Swap (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `struct ListNode* reverseList(struct ListNode* head) {
    struct ListNode* prev = NULL;
    struct ListNode* curr = head;
    while (curr != NULL) {
        struct ListNode* nxt = curr->next; // save remaining list before reversing
        curr->next = prev;                 // flip pointer backward
        prev = curr;
        curr = nxt;
    }
    return prev; // prev is the new head
}`,
    },
    {
      title: 'Way 2: Recursive Reversal (Clean Alternative)',
      complexity: 'Time O(n) · Space O(n)',
      code: `struct ListNode* reverseList(struct ListNode* head) {
    if (head == NULL || head->next == NULL) return head; // base case: 0 or 1 node
    struct ListNode* newHead = reverseList(head->next);  // reverse tail first
    head->next->next = head; // attach current node to tail's end
    head->next = NULL;       // break old forward pointer
    return newHead;
}`,
    },
  ],

  'merge-two-sorted-lists': [
    {
      title: 'Way 1: Iterative Dummy Tail (Optimal)',
      complexity: 'Time O(m + n) · Space O(1)',
      code: `struct ListNode* mergeTwoLists(struct ListNode* l1, struct ListNode* l2) {
    struct ListNode dummy = {0, NULL}; // stack-allocated anchor node
    struct ListNode* tail = &dummy;
    while (l1 && l2) {  // repeat step until stopping condition is met
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2; // append whichever list still has nodes
    return dummy.next;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Recursive Merge (Easiest)',
      complexity: 'Time O(m + n) · Space O(m + n)',
      code: `struct ListNode* mergeTwoLists(struct ListNode* l1, struct ListNode* l2) {
    if (!l1) return l2; // base cases: one list exhausted
    if (!l2) return l1;
    if (l1->val <= l2->val) {
        l1->next = mergeTwoLists(l1->next, l2); // pick smaller head l1
        return l1;
    }
    l2->next = mergeTwoLists(l1, l2->next); // pick smaller head l2
    return l2;
}`,
    },
  ],

  'reorder-list': [
    {
      title: 'Way 1: Find Middle + Reverse Half + Interleave (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `void reorderList(struct ListNode* head) {
    if (!head || !head->next) return;  // early return once base or match condition is met
    struct ListNode *slow = head, *fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next; // slow lands at end of first half
    }
    struct ListNode *prev = NULL, *curr = slow->next;
    slow->next = NULL; // split list cleanly into two halves
    while (curr) {
        struct ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    struct ListNode *first = head, *second = prev;
    while (second) {
        struct ListNode *t1 = first->next, *t2 = second->next;
        first->next = second; // weave one node from second half
        second->next = t1;
        first = t1;
        second = t2;
    }
}`,
    },
    {
      title: 'Way 2: Store Node Pointers in Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

void reorderList(struct ListNode* head) {
    if (!head) return;
    struct ListNode* nodes[50005];
    int n = 0;
    for (struct ListNode* p = head; p; p = p->next) nodes[n++] = p;
    int l = 0, r = n - 1;
    while (l < r) {
        nodes[l++]->next = nodes[r]; // connect left to right
        if (l == r) break;
        nodes[r--]->next = nodes[l]; // connect right to next left
    }
    nodes[l]->next = NULL; // terminate tail to avoid cycle
}`,
    },
  ],

  'remove-nth-node-from-end-of-list': [
    {
      title: 'Way 1: Two Pointers With Gap n (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

struct ListNode* removeNthFromEnd(struct ListNode* head, int n) {
    struct ListNode dummy = {0, head};
    struct ListNode *slow = &dummy, *fast = head;
    for (int i = 0; i < n; i++) fast = fast->next; // create gap of n nodes
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }
    struct ListNode* toDel = slow->next; // slow sits right before target
    slow->next = toDel->next;
    free(toDel);  // free temporary heap memory to prevent leaks
    return dummy.next;
}`,
    },
    {
      title: 'Way 2: Count Total Length First (Easiest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `struct ListNode* removeNthFromEnd(struct ListNode* head, int n) {
    int len = 0;
    for (struct ListNode* p = head; p; p = p->next) len++; // count nodes
    struct ListNode dummy = {0, head};
    struct ListNode* curr = &dummy;
    for (int i = 0; i < len - n; i++) curr = curr->next; // walk to parent of target
    curr->next = curr->next->next; // unlink nth-from-end node
    return dummy.next;
}`,
    },
  ],

  'copy-list-with-random-pointer': [
    {
      title: 'Way 1: Interleave Clones & Unweave (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdlib.h>

struct Node* copyRandomList(struct Node* head) {
    if (!head) return NULL;
    for (struct Node* c = head; c; c = c->next->next) {
        struct Node* copy = calloc(1, sizeof(struct Node));
        copy->val = c->val;
        copy->next = c->next; // insert copy right after original node
        c->next = copy;
    }
    for (struct Node* c = head; c; c = c->next->next) {
        if (c->random) c->next->random = c->random->next; // copy random pointer
    }
    struct Node dummy = {0};
    struct Node* tail = &dummy;
    for (struct Node* c = head; c; c = c->next) {
        tail->next = c->next;     // extract cloned node
        tail = tail->next;
        c->next = c->next->next;  // restore original list link
    }
    return dummy.next;
}`,
    },
    {
      title: 'Way 2: Parallel Old/New Pointer Arrays (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <stdlib.h>

struct Node* copyRandomList(struct Node* head) {
    if (!head) return NULL;  // base case: stop early when input or node is empty
    struct Node* oldArr[1005];
    struct Node* newArr[1005];
    int n = 0;
    for (struct Node* c = head; c; c = c->next) {
        oldArr[n] = c;
        newArr[n] = calloc(1, sizeof(struct Node));
        newArr[n]->val = c->val;
        n++;
    }
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        newArr[i]->next = (i + 1 < n) ? newArr[i + 1] : NULL;
        for (int j = 0; j < n && oldArr[i]->random; j++) {
            if (oldArr[j] == oldArr[i]->random) {
                newArr[i]->random = newArr[j]; // match random target by index
                break;
            }
        }
    }
    return newArr[0];  // return final computed answer
}`,
    },
  ],

  'add-two-numbers': [
    {
      title: 'Way 1: Iterative Digit-by-Digit With Carry (Optimal)',
      complexity: 'Time O(max(m, n)) · Space O(1)',
      code: `#include <stdlib.h>

struct ListNode* addTwoNumbers(struct ListNode* l1, struct ListNode* l2) {
    struct ListNode dummy = {0, NULL};
    struct ListNode* tail = &dummy;
    int carry = 0;
    while (l1 || l2 || carry) {  // repeat step until stopping condition is met
        int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);
        carry = sum / 10; // carry to next higher digit
        // allocate dynamic array storage on the heap
        struct ListNode* node = malloc(sizeof(struct ListNode));
        node->val = sum % 10;
        node->next = NULL;
        tail->next = node;
        tail = node;
        if (l1) l1 = l1->next;
        if (l2) l2 = l2->next;
    }
    return dummy.next;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Recursive Helper With Carry (Clean Alternative)',
      complexity: 'Time O(max(m, n)) · Space O(max(m, n))',
      code: `#include <stdlib.h>

static struct ListNode* addCarry(struct ListNode* l1, struct ListNode* l2, int carry) {
    if (!l1 && !l2 && carry == 0) return NULL; // nothing left to add
    int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);
    struct ListNode* node = malloc(sizeof(struct ListNode));
    node->val = sum % 10;
    node->next = addCarry(l1 ? l1->next : NULL, l2 ? l2->next : NULL, sum / 10);
    return node;  // return final computed answer
}

struct ListNode* addTwoNumbers(struct ListNode* l1, struct ListNode* l2) {
    return addCarry(l1, l2, 0);  // return final computed answer
}`,
    },
  ],

  'linked-list-cycle': [
    {
      title: 'Way 1: Floyd Tortoise & Hare (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool hasCycle(struct ListNode* head) {
    struct ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;       // 1 step
        fast = fast->next->next; // 2 steps
        if (slow == fast) return true; // fast lapped slow inside cycle
    }
    return false;
}`,
    },
    {
      title: 'Way 2: Step Limit Check (Easiest Constraint Trick)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <stdbool.h>

bool hasCycle(struct ListNode* head) {
    // Problem lists have at most 10^4 nodes; any longer walk implies a cycle
    int steps = 0;
    while (head) {  // repeat step until stopping condition is met
        head = head->next;
        if (++steps > 10005) return true; // exceeded max possible acyclic length
    }
    return false;
}`,
    },
  ],

  'find-the-duplicate-number': [
    {
      title: 'Way 1: Floyd Cycle Detection (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int findDuplicate(int* nums, int n) {
    int slow = 0, fast = 0;
    do {
        slow = nums[slow];       // follow 1 step
        fast = nums[nums[fast]]; // follow 2 steps
    } while (slow != fast);
    int head = 0;
    while (head != slow) {
        head = nums[head]; // both meet at cycle entrance = duplicate value
        slow = nums[slow];
    }
    return head;
}`,
    },
    {
      title: 'Way 2: Seen Boolean Array (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int findDuplicate(int* nums, int n) {
    bool* seen = calloc(n, sizeof(bool));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        if (seen[nums[i]]) { // already saw this value
            free(seen);
            return nums[i];  // return final computed answer
        }
        seen[nums[i]] = true;
    }
    free(seen);
    return -1;
}`,
    },
  ],

  'lru-cache': [
    {
      title: 'Way 1: Direct-Indexed Doubly Linked List (Optimal O(1))',
      complexity: 'Time O(1) · Space O(capacity + keyRange)',
      code: `#include <stdlib.h>

typedef struct DNode { int key, val; struct DNode *prev, *next; } DNode;
typedef struct {
    int cap, size;
    DNode *head, *tail;
    DNode* map[10001]; // direct O(1) lookup for keys 0..10000
} LRUCache;

static void unlinkNode(DNode* x) {
    x->prev->next = x->next;
    x->next->prev = x->prev;
}
static void pushFront(LRUCache* obj, DNode* x) {
    x->next = obj->head->next; x->prev = obj->head;
    obj->head->next->prev = x; obj->head->next = x;
}

int lRUCacheGet(LRUCache* obj, int key) {
    DNode* x = obj->map[key];
    if (!x) return -1;  // base case: stop early when input or node is empty
    unlinkNode(x);
    pushFront(obj, x); // mark recently used
    return x->val;
}

void lRUCachePut(LRUCache* obj, int key, int value) {
    DNode* x = obj->map[key];
    if (x) { x->val = value; unlinkNode(x); pushFront(obj, x); return; }
    if (obj->size == obj->cap) {
        DNode* lru = obj->tail->prev; // oldest item sits before tail
        unlinkNode(lru);
        obj->map[lru->key] = NULL;
        free(lru);
        obj->size--;
    }
    DNode* node = malloc(sizeof(DNode));
    node->key = key; node->val = value;
    obj->map[key] = node;
    pushFront(obj, node);
    obj->size++;
}`,
    },
    {
      title: 'Way 2: Array With Timestamp (Easiest Idea)',
      complexity: 'Time O(capacity) · Space O(capacity)',
      code: `typedef struct { int key, val, stamp; } Slot;

int lruGetSimple(Slot* arr, int cap, int* clockTick, int key) {
    for (int i = 0; i < cap; i++) {  // scan through each element one step at a time
        if (arr[i].stamp > 0 && arr[i].key == key) {
            arr[i].stamp = ++(*clockTick); // refresh recency timestamp
            return arr[i].val;
        }
    }
    return -1; // key not found
}`,
    },
  ],

  'merge-k-sorted-lists': [
    {
      title: 'Way 1: Divide & Conquer Pairwise Merge (Optimal)',
      complexity: 'Time O(N log k) · Space O(log k)',
      code: `static struct ListNode* merge2(struct ListNode* a, struct ListNode* b) {
    struct ListNode dummy = {0, NULL}, *t = &dummy;
    while (a && b) {  // repeat step until stopping condition is met
        if (a->val <= b->val) { t->next = a; a = a->next; }
        else { t->next = b; b = b->next; }
        t = t->next;
    }
    t->next = a ? a : b;
    return dummy.next;  // return final computed answer
}

struct ListNode* mergeKLists(struct ListNode** lists, int k) {
    if (k == 0) return NULL;  // early return once base or match condition is met
    for (int step = 1; step < k; step *= 2) {
        for (int i = 0; i + step < k; i += step * 2) {
            lists[i] = merge2(lists[i], lists[i + step]); // merge adjacent pairs
        }
    }
    return lists[0];
}`,
    },
    {
      title: 'Way 2: Repeatedly Pick Minimum Head (Easiest)',
      complexity: 'Time O(N · k) · Space O(1)',
      code: `struct ListNode* mergeKLists(struct ListNode** lists, int k) {
    struct ListNode dummy = {0, NULL}, *tail = &dummy;
    while (1) {  // repeat step until stopping condition is met
        int bestIdx = -1;
        for (int i = 0; i < k; i++) {  // scan through each element one step at a time
            if (lists[i] && (bestIdx == -1 || lists[i]->val < lists[bestIdx]->val)) {
                bestIdx = i; // find smallest current head among k lists
            }
        }
        if (bestIdx == -1) break; // all lists exhausted
        tail->next = lists[bestIdx];
        tail = tail->next;
        lists[bestIdx] = lists[bestIdx]->next;
    }
    return dummy.next;
}`,
    },
  ],

  'reverse-nodes-in-k-group': [
    {
      title: 'Way 1: Iterative K-Group Reversal (Optimal O(1) Space)',
      complexity: 'Time O(n) · Space O(1)',
      code: `struct ListNode* reverseKGroup(struct ListNode* head, int k) {
    struct ListNode dummy = {0, head};
    struct ListNode* groupPrev = &dummy;
    while (1) {  // repeat step until stopping condition is met
        struct ListNode* kth = groupPrev;
        for (int i = 0; i < k && kth; i++) kth = kth->next;
        if (!kth) break; // fewer than k nodes remain -> leave as-is
        struct ListNode* groupNext = kth->next;
        struct ListNode *prev = groupNext, *curr = groupPrev->next;
        while (curr != groupNext) {
            struct ListNode* nxt = curr->next; // reverse pointers inside group
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        struct ListNode* oldHead = groupPrev->next;
        groupPrev->next = kth; // link previous group to new group head
        groupPrev = oldHead;
    }
    return dummy.next;
}`,
    },
    {
      title: 'Way 2: Recursive K-Group Reversal (Clean Alternative)',
      complexity: 'Time O(n) · Space O(n / k)',
      code: `struct ListNode* reverseKGroup(struct ListNode* head, int k) {
    struct ListNode* ptr = head;
    for (int i = 0; i < k; i++) {
        if (!ptr) return head; // fewer than k nodes -> keep original order
        ptr = ptr->next;
    }
    struct ListNode *prev = reverseKGroup(ptr, k), *curr = head; // solve rest first
    for (int i = 0; i < k; i++) {
        struct ListNode* nxt = curr->next;
        curr->next = prev; // reverse current k nodes onto solved suffix
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
    },
  ],
};
