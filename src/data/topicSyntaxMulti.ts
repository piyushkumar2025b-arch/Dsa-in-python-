import type { LanguageSyntaxDetail, TopicName } from '../types/dsa';

export interface LanguageComparisonRow {
  concept: string;
  python: string;
  c: string;
  cpp: string;
}

export const LANGUAGE_BASICS_COMPARISON: LanguageComparisonRow[] = [
  {
    concept: 'Dynamic Array',
    python: 'arr = []; arr.append(x)',
    c: 'int* arr = malloc(n * sizeof(int));',
    cpp: 'vector<int> arr; arr.push_back(x);',
  },
  {
    concept: 'Hash Map',
    python: 'seen = {}; seen[k] = v',
    c: 'int freq[26] = {0}; / open-addr table',
    cpp: 'unordered_map<int, int> mp; mp[k] = v;',
  },
  {
    concept: 'Hash Set',
    python: 's = set(); x in s',
    c: 'bool seen[N] = {false};',
    cpp: 'unordered_set<int> s; s.count(x)',
  },
  {
    concept: 'Stack / Queue',
    python: 'st.append/pop; deque.popleft()',
    c: 'int st[N], top = 0; q[tail++] / q[head++]',
    cpp: 'stack<int> / queue<int> / deque<int>',
  },
  {
    concept: 'Heap (Priority Q)',
    python: 'heapq.heappush(h, x) (min-heap)',
    c: 'Manual siftUp / siftDown array heap',
    cpp: 'priority_queue<int> (max); greater<int> (min)',
  },
  {
    concept: 'Sorting',
    python: 'nums.sort() / sorted(nums, key=...)',
    c: 'qsort(nums, n, sizeof(int), cmp)',
    cpp: 'sort(nums.begin(), nums.end(), cmp);',
  },
  {
    concept: 'String Building',
    python: '"".join(chars)',
    c: 'char buf[N]; sprintf / buf[p++] = ch;',
    cpp: 'string s; s.push_back(ch); s.substr(i, len)',
  },
  {
    concept: 'Infinity / Bounds',
    python: 'float("inf"), float("-inf")',
    c: 'INT_MAX, INT_MIN, LONG_MAX (<limits.h>)',
    cpp: 'INT_MAX, INT_MIN (<climits>), numeric_limits',
  },
];

export const TOPIC_SYNTAX_MULTI: Record<
  TopicName,
  { c: LanguageSyntaxDetail; cpp: LanguageSyntaxDetail }
> = {
  'Arrays & Hashing': {
    c: {
      summary: 'Use direct frequency arrays (count[26]), qsort() with safe comparators, and open-addressed arrays in C.',
      syntaxPoints: [
        'Initialize fixed counters cleanly with `int count[26] = {0};` or zeroed heap memory via `calloc(n, sizeof(int))`.',
        'Avoid subtraction overflow in `qsort` comparators: write `(a > b) - (a < b)` instead of `a - b`.',
        'Use `strcmp(a, b) == 0` to check string equality — `a == b` only compares memory addresses.',
        'Always return array sizes through out-parameters like `*returnSize = n;`.',
      ],
      gotcha: 'Writing `return *(int*)a - *(int*)b;` inside `qsort` overflows signed `int` when subtracting `INT_MIN` from positive values.',
      code: `#include <stdlib.h>

// Overflow-safe qsort comparator + 26-letter frequency table
static int cmpInt(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);       // safe even for INT_MIN / INT_MAX
}

int count[26] = {0};                // direct hash table for 'a'..'z'
for (int i = 0; s[i] != '\\0'; i++) {
    count[s[i] - 'a']++;            // map char to slot 0..25
}
qsort(nums, n, sizeof(int), cmpInt);`,
    },
    cpp: {
      summary: 'Use unordered_map / unordered_set for O(1) lookups and range-based for loops with structured bindings.',
      syntaxPoints: [
        '`unordered_map<int, int> mp;` gives O(1) average lookup; `mp.count(k)` checks presence without inserting default `0`.',
        '`unordered_set<int> s(nums.begin(), nums.end());` builds a deduplicated hash set in one line.',
        'Use `for (auto& [key, val] : mp)` (C++17) for clean key-value iteration.',
        'Use `sort(v.begin(), v.end());` for O(n log n) in-place sorting.',
      ],
      gotcha: 'Reading `if (mp[k] > 0)` inserts `k: 0` into `unordered_map` if `k` was missing! Prefer `if (mp.count(k))` or `mp.find(k) != mp.end()`.',
      code: `#include <unordered_map>
#include <vector>
using namespace std;

// O(1) complement lookup using unordered_map
unordered_map<int, int> seen;       // value -> index
for (int i = 0; i < (int)nums.size(); i++) {
    int need = target - nums[i];    // partner value to reach target
    if (seen.count(need)) {         // safe check without creating default entry
        return {seen[need], i};
    }
    seen[nums[i]] = i;              // record value after checking
}`,
    },
  },

  'Two Pointers': {
    c: {
      summary: 'Walk integer indices l and r from array/string ends using <ctype.h> helpers and pointer comparisons.',
      syntaxPoints: [
        'Initialize `int l = 0, r = n - 1;` and loop with `while (l < r)`.',
        'Cast chars to `(unsigned char)s[l]` before calling `isalnum()` or `tolower()` from `<ctype.h>`.',
        'Always guard `l < r` inside duplicate-skipping `while` loops so pointers never cross out of bounds.',
        'Check `strlen(s)` once before loops instead of calling `strlen(s)` inside every `for` condition (which is O(n²)).',
      ],
      gotcha: 'Calling `isalnum(s[l])` without `(unsigned char)` cast is undefined behavior if `char` is signed and negative.',
      code: `#include <ctype.h>
#include <string.h>

// Converging two pointers with safe <ctype.h> cast
int l = 0, r = (int)strlen(s) - 1;
while (l < r) {
    while (l < r && !isalnum((unsigned char)s[l])) l++; // skip left junk
    while (l < r && !isalnum((unsigned char)s[r])) r--; // skip right junk
    if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) {
        return false;               // mismatch found
    }
    l++; r--;                       // move both pointers inward
}`,
    },
    cpp: {
      summary: 'Sort vectors with sort(begin, end) and walk converging l, r indices cleanly using std::min / std::max.',
      syntaxPoints: [
        '`sort(nums.begin(), nums.end());` puts values in order before running `while (l < r)`.',
        'Cast `nums.size()` to `(int)nums.size()` before subtracting `1` so empty vectors do not underflow unsigned `size_t`.',
        'Skip duplicates with `while (l < r && nums[l] == nums[l + 1]) l++;` after finding a match.',
        'Use `swap(a, b)` from `<utility>` to exchange values in-place.',
      ],
      gotcha: '`nums.size() - 1` wraps around to `18446744073709551615` (`size_t` underflow) when `nums` is empty! Cast to `(int)`.',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// Two pointers after sorting
sort(nums.begin(), nums.end());
int l = 0, r = (int)nums.size() - 1; // safe signed index bounds

while (l < r) {
    int sum = nums[l] + nums[r];
    if (sum < target) l++;          // need larger sum
    else if (sum > target) r--;     // need smaller sum
    else return {l + 1, r + 1};     // exact match found
}`,
    },
  },

  'Sliding Window': {
    c: {
      summary: 'Use fixed ASCII tables int freq[128] = {0} and array-backed circular/linear deques for O(1) window ops.',
      syntaxPoints: [
        '`int freq[256] = {0};` acts as an instant O(1) character map for sliding windows.',
        'Track `l` and `r` indices; inclusive window size is always `r - l + 1`.',
        'Build an O(1) monotonic deque with `int dq[n], head = 0, tail = 0;` — pop front with `head++` and back with `tail--`.',
        'Use `int last[256]` initialized to `-1` to jump `l` past repeating characters in one step.',
      ],
      gotcha: 'Do not forget `unsigned char` indexing `freq[(unsigned char)s[r]]` to avoid negative array index reads.',
      code: `// Fixed ASCII window frequency + shrink-left template
int freq[128] = {0};
int l = 0, best = 0;

for (int r = 0; s[r] != '\\0'; r++) {
    unsigned char ch = (unsigned char)s[r];
    freq[ch]++;                     // expand window right edge
    while (freq[ch] > 1) {          // shrink until duplicate clears
        freq[(unsigned char)s[l]]--;
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}`,
    },
    cpp: {
      summary: 'Use std::array<int, 26> for O(1) equality checks, unordered_map for general counts, and std::deque for max windows.',
      syntaxPoints: [
        '`array<int, 26> need{}, win{};` supports direct `need == win` comparison in C++.',
        '`deque<int> dq;` gives O(1) `push_back`, `pop_back`, and `pop_front` for monotonic windows.',
        '`s.substr(bestStart, bestLen)` extracts the winning window substring cleanly.',
        'Keep `int bestLen = INT_MAX;` from `<climits>` when minimizing window length.',
      ],
      gotcha: 'Always check `!dq.empty()` before calling `dq.front()` or `dq.back()` to avoid undefined behavior.',
      code: `#include <deque>
#include <vector>
using namespace std;

// Monotonic decreasing deque for sliding window maximum
deque<int> dq;                      // stores indices in decreasing value order
vector<int> res;

for (int i = 0; i < (int)nums.size(); i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front(); // evict out-of-window index
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) res.push_back(nums[dq.front()]); // front is current max
}`,
    },
  },

  Stack: {
    c: {
      summary: 'Implement stacks with zero overhead using int st[n]; int top = 0; push via st[top++] and pop via st[--top].',
      syntaxPoints: [
        'Push in O(1): `st[top++] = val;`. Pop in O(1): `int x = st[--top];`. Peek: `st[top - 1]`.',
        'Check empty state with `top == 0` and non-empty with `top > 0`.',
        'C integer `/` already truncates toward zero (e.g. `-3 / 2 == -1`), matching RPN rules automatically.',
        'Use `strtol(token, NULL, 10)` from `<stdlib.h>` to parse negative multi-digit numbers cleanly.',
      ],
      gotcha: 'Always verify `top > 0` before accessing `st[top - 1]` or `st[--top]` to prevent underflowing before index `0`.',
      code: `#include <stdlib.h>

// Monotonic decreasing index stack in pure C
int* st = malloc(n * sizeof(int));
int top = 0;

for (int i = 0; i < n; i++) {
    while (top > 0 && temps[i] > temps[st[top - 1]]) {
        int prev = st[--top];       // resolve waiting index
        res[prev] = i - prev;       // distance to warmer temperature
    }
    st[top++] = i;                  // push index onto stack
}`,
    },
    cpp: {
      summary: 'Use std::stack<T> or std::vector<T> (with .push_back(), .back(), .pop_back()) for clean LIFO and monotonic stacks.',
      syntaxPoints: [
        '`stack<int> st;` provides `.push(x)`, `.top()`, `.pop()` (note: `.pop()` returns `void`!).',
        '`vector<int> st;` works as a fast random-access stack via `.push_back()`, `.back()`, `.pop_back()`.',
        '`stol(t)` converts strings to `long` cleanly without C pointer boilerplate.',
        'Use `stack<pair<int, int>>` when pairing values with running minimums (like MinStack).',
      ],
      gotcha: 'In C++, `st.pop()` returns `void`, NOT the popped value! Always read `st.top()` first, then call `st.pop()`.',
      code: `#include <stack>
#include <vector>
using namespace std;

// Monotonic decreasing index stack using std::stack
stack<int> st;
vector<int> res(temps.size(), 0);

for (int i = 0; i < (int)temps.size(); i++) {
    while (!st.empty() && temps[i] > temps[st.top()]) {
        int prev = st.top();        // read top before popping
        st.pop();                   // pop() returns void in C++
        res[prev] = i - prev;
    }
    st.push(i);
}`,
    },
  },

  'Binary Search': {
    c: {
      summary: 'Compute overflow-safe midpoints with l + (r - l) / 2 and cast intermediate sums to long when searching answer ranges.',
      syntaxPoints: [
        'ALWAYS compute `int mid = l + (r - l) / 2;` — `(l + r) / 2` can overflow 32-bit signed `int`.',
        'Use `long` for accumulated hours/capacities during binary search on answer.',
        'Ceiling integer division for positive ints: `(pile + speed - 1) / speed`.',
        'Map 1D index to 2D matrix cell via `matrix[mid / cols][mid % cols]`.',
      ],
      gotcha: 'Writing `(l + r) / 2` overflows signed `int` when `l + r > INT_MAX`; always use `l + (r - l) / 2`.',
      code: `// Overflow-safe binary search on answer [1..maxPile]
int l = 1, r = maxPile;
while (l < r) {
    int mid = l + (r - l) / 2;      // prevents signed int overflow
    long hours = 0;
    for (int i = 0; i < n; i++) {
        hours += (piles[i] + mid - 1) / mid; // fast integer ceil(piles[i]/mid)
    }
    if (hours <= h) r = mid;        // feasible -> try smaller speed
    else l = mid + 1;               // too slow -> need larger speed
}`,
    },
    cpp: {
      summary: 'Use l + (r - l) / 2 for custom search spaces and STL lower_bound / upper_bound / binary_search for sorted containers.',
      syntaxPoints: [
        '`lower_bound(v.begin(), v.end(), x)` returns iterator to first element `>= x`.',
        '`upper_bound(v.begin(), v.end(), x)` returns iterator to first element `> x`.',
        '`std::map` has its own `.upper_bound(ts)` member method in O(log n) — great for TimeMap!',
        'Use `long long` for feasibility sums inside search-on-answer loops.',
      ],
      gotcha: 'On `std::map` or `std::set`, ALWAYS call `mp.lower_bound(x)` instead of `std::lower_bound(mp.begin(), mp.end(), x)` (the free function is O(n) on trees!).',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// Built-in STL binary search vs custom loop
auto it = lower_bound(nums.begin(), nums.end(), target); // first >= target
int idx = (it != nums.end() && *it == target) ? (int)(it - nums.begin()) : -1;

// Search-on-answer lower bound
int l = 1, r = *max_element(piles.begin(), piles.end());
while (l < r) {
    int mid = l + (r - l) / 2;      // safe midpoint
    if (canFinish(mid)) r = mid; else l = mid + 1;
}`,
    },
  },

  'Linked List': {
    c: {
      summary: 'Stack-allocate a dummy head (`struct ListNode dummy = {0, head};`) to eliminate heap cleanup and head edge cases.',
      syntaxPoints: [
        'Use `struct ListNode dummy = {0, head}; struct ListNode* tail = &dummy;` — no `malloc` needed for dummy.',
        'Save `struct ListNode* nxt = curr->next;` before flipping `curr->next = prev;`.',
        'Fast/slow runner condition: `while (fast && fast->next)`.',
        'Create nodes on heap when building new lists: `struct ListNode* node = malloc(sizeof(struct ListNode));`.',
      ],
      gotcha: 'Dereferencing `fast->next->next` without first checking `fast && fast->next` causes an immediate NULL segfault.',
      code: `// Stack-allocated dummy node + 3-pointer reversal
struct ListNode dummy = {0, head};  // no malloc/free needed for dummy
struct ListNode *prev = NULL, *curr = dummy.next;

while (curr != NULL) {
    struct ListNode* nxt = curr->next; // save remaining tail
    curr->next = prev;                 // flip link backward
    prev = curr;
    curr = nxt;
}
return prev;                        // new head of reversed list`,
    },
    cpp: {
      summary: 'Use stack-allocated ListNode dummy(0, head), nullptr, and std::list::splice for O(1) LRU Cache reordering.',
      syntaxPoints: [
        '`ListNode dummy(0, head);` creates a local sentinel with automatic lifetime.',
        'Use `nullptr` instead of `NULL` for type-safe null pointer checks.',
        '`std::list` + `splice(order.begin(), order, it)` moves any node to the front in O(1) without invalidating iterators.',
        'Two-pass `unordered_map<Node*, Node*>` clones arbitrary random-pointer graphs cleanly.',
      ],
      gotcha: 'When disconnecting a half-list (like Reorder List), always set `tail->next = nullptr;` or LeetCode’s grader hits a cycle.',
      code: `// Stack dummy + clean iterative reversal
ListNode dummy(0, head);           // sentinel keeps head swaps uniform
ListNode *prev = nullptr, *curr = dummy.next;

while (curr != nullptr) {
    ListNode* nxt = curr->next;     // save next before modifying link
    curr->next = prev;              // reverse pointer backward
    prev = curr;
    curr = nxt;
}
return prev;                        // new head of reversed list`,
    },
  },

  Trees: {
    c: {
      summary: 'Pass accumulator pointers like int* best into recursive DFS helpers and use array queues for level-order BFS.',
      syntaxPoints: [
        'Base case first: `if (!root) return 0;` (or `NULL` / `true`).',
        'Pass `int* best` to helper functions since C has no closures or class members.',
        'Use `long` bounds (`LONG_MIN`, `LONG_MAX`) when validating BST nodes so `INT_MIN` and `INT_MAX` pass cleanly.',
        'BFS queue in C: `struct TreeNode* q[10005]; int head = 0, tail = 0;` with `int sz = tail - head;`.',
      ],
      gotcha: 'Validating BST bounds with `INT_MIN`/`INT_MAX` as `int` fails when a node literally holds `-2147483648` or `2147483647`. Always use `long`.',
      code: `// Post-order DFS passing accumulator pointer in C
static int height(struct TreeNode* node, int* best) {
    if (!node) return 0;            // empty subtree height is 0
    int l = height(node->left, best);
    int r = height(node->right, best);
    if (l + r > *best) *best = l + r; // update diameter through node
    return 1 + (l > r ? l : r);     // return height to parent
}`,
    },
    cpp: {
      summary: 'Keep clean private member accumulators or lambdas inside Solution, and use std::queue for BFS level snapshots.',
      syntaxPoints: [
        'Use `swap(root->left, root->right)` to flip children in one line.',
        'Snapshot level size with `for (int sz = q.size(); sz > 0; sz--)` before pushing child nodes.',
        'Store `unordered_map<int, int> inPos;` for O(1) root splits when reconstructing trees.',
        'Use `max(0, gain(node->left))` to ignore negative sub-paths cleanly.',
      ],
      gotcha: 'Do not use `q.size()` as the loop condition (`for (int i = 0; i < q.size(); i++)`) because pushing children mutates `q.size()` mid-level!',
      code: `#include <algorithm>
#include <queue>
using namespace std;

// Level-order BFS snapshot + post-order DFS gain
queue<TreeNode*> q({root});
while (!q.empty()) {
    for (int sz = q.size(); sz > 0; sz--) { // freeze current level width
        TreeNode* n = q.front(); q.pop();   // pop node from front of wave
        if (n->left) q.push(n->left);       // enqueue children for next level
        if (n->right) q.push(n->right);
    }
}`,
    },
  },

  Tries: {
    c: {
      summary: 'Define struct Trie { struct Trie* next[26]; bool isEnd; }; and allocate nodes cleanly with calloc(1, sizeof(Trie)).',
      syntaxPoints: [
        '`calloc(1, sizeof(Trie))` automatically zeroes all 26 `next` pointers to `NULL` and `isEnd` to `false`.',
        'Index lowercase letters directly with `word[i] - \'a\'` (no hashing needed).',
        'Store `char* word` directly on terminal Trie nodes for Word Search II and clear it (`node->word = NULL;`) on match to deduplicate.',
        'Recurse over all 26 slots `for (int c = 0; c < 26; c++)` when handling wildcard `\'.\'`.',
      ],
      gotcha: 'Allocating Trie nodes with `malloc` instead of `calloc` leaves garbage non-NULL pointers in `next[0..25]` and crashes immediately.',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct Trie {
    struct Trie* next[26];          // calloc zeroes all 26 slots to NULL
    bool isEnd;
} Trie;

static void insertWord(Trie* root, const char* word) {
    for (int i = 0; word[i]; i++) {
        int c = word[i] - 'a';      // map 'a'..'z' to slot 0..25
        if (!root->next[c]) root->next[c] = calloc(1, sizeof(Trie));
        root = root->next[c];       // advance to child Trie node
    }
    root->isEnd = true;             // mark end of complete word
}`,
    },
    cpp: {
      summary: 'Use a lightweight struct Node { Node* next[26] = {}; bool end = false; }; inside your Trie class for zero-cost speed.',
      syntaxPoints: [
        'In-class member initializer `Node* next[26] = {};` automatically null-initializes every pointer.',
        'Insert cleanly with `if (!cur->next[c - \'a\']) cur->next[c - \'a\'] = new Node();`.',
        'Store `string word;` on terminal nodes to collect results directly during Word Search II DFS.',
        'Extract shared prefix-walking into a private `Node* walk(const string& s)` helper.',
      ],
      gotcha: 'Forgetting `= {}` after `Node* next[26]` leaves uninitialized pointers in C++ structs!',
      code: `#include <string>
using namespace std;

struct TrieNode {
    TrieNode* next[26] = {};        // {} value-initializes all pointers to nullptr
    bool end = false;
};

void insert(TrieNode* root, const string& word) {
    for (char c : word) {
        if (!root->next[c - 'a']) root->next[c - 'a'] = new TrieNode(); // allocate missing branch
        root = root->next[c - 'a']; // walk down child pointer
    }
    root->end = true;               // mark complete word boundary
}`,
    },
  },

  'Heap / Priority Queue': {
    c: {
      summary: 'Write a 15-line array binary heap (`siftUp` / `siftDown`) or use qsort / counting arrays for Top-K problems.',
      syntaxPoints: [
        'Parent of index `i` is `(i - 1) / 2`; children are `2 * i + 1` and `2 * i + 2`.',
        'Sift up after pushing at `h[size++]`, sift down from `0` after moving `h[--size]` to `h[0]`.',
        'Flip `<` vs `>` in `siftUp`/`siftDown` to switch between min-heap and max-heap.',
        'Use `typedef struct { int key, val; } HeapItem;` when ordering pairs or custom weights.',
      ],
      gotcha: 'Inside `siftDown`, check `c + 1 < size` BEFORE comparing `h[c + 1]` with `h[c]` so you never read past heap end.',
      code: `// Minimal min-heap push & pop helpers in C
static void pushMin(int* h, int* sz, int val) {
    int i = (*sz)++; h[i] = val;
    while (i > 0 && h[(i - 1) / 2] > h[i]) { // bubble up smaller child
        int t = h[i]; h[i] = h[(i - 1) / 2]; h[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}
static int popMin(int* h, int* sz) {
    int top = h[0]; h[0] = h[--(*sz)]; // move last element to root
    int i = 0;
    while (2 * i + 1 < *sz) {
        int c = 2 * i + 1;
        if (c + 1 < *sz && h[c + 1] < h[c]) c++; // pick smaller child
        if (h[i] <= h[c]) break;
        int t = h[i]; h[i] = h[c]; h[c] = t; i = c;
    }
    return top;
}`,
    },
    cpp: {
      summary: 'priority_queue<T> is a max-heap by default; pass greater<T> for a min-heap or custom lambdas for structs.',
      syntaxPoints: [
        'Max-heap (default): `priority_queue<int> maxH;` (`.push()`, `.top()`, `.pop()`).',
        'Min-heap: `priority_queue<int, vector<int>, greater<int>> minH;`.',
        'O(n) heapify from vector: `priority_queue<int> pq(nums.begin(), nums.end());`.',
        'Custom comparator note: comparator returns `true` if `a` should sit LOWER than `b` (`a->val > b->val` makes min-heap!).',
      ],
      gotcha: 'In `priority_queue`, custom comparators are OPPOSITE of `std::sort`! Returning `a > b` puts smaller elements at `.top()`.',
      code: `#include <queue>
#include <vector>
using namespace std;

// Min-heap of size k keeps the k largest elements seen
priority_queue<int, vector<int>, greater<int>> minH;
for (int x : nums) {
    minH.push(x);
    if ((int)minH.size() > k) minH.pop(); // evict smallest beyond top k
}
int kthLargest = minH.top();

// Max-heap constructed in O(n) from range
priority_queue<int> maxH(stones.begin(), stones.end());`,
    },
  },

  Backtracking: {
    c: {
      summary: 'Mutate a single path buffer with pLen, snapshot results with memcpy / strdup, and restore state after recursive calls.',
      syntaxPoints: [
        'Track recursion depth/length as `int pLen` instead of resizing arrays every call.',
        'Copy path into output array on base case via `memcpy(res[*cnt], path, pLen * sizeof(int));`.',
        'Sort input first (`qsort`) and skip duplicates at the same level: `if (i > start && nums[i] == nums[i - 1]) continue;`.',
        'For grid word search, overwrite `board[r][c] = \'#\'` before recursing and restore `board[r][c] = saved` afterward.',
      ],
      gotcha: 'Remember to restore `board[r][c] = saved` and `used[i] = false` on EVERY exit path after the recursive call returns.',
      code: `#include <stdlib.h>
#include <string.h>

// Choose -> Explore -> Copy on base case
static void dfs(int* nums, int n, int start, int* path, int pLen,
                int** res, int* cols, int* cnt) {
    res[*cnt] = malloc(pLen * sizeof(int));
    memcpy(res[*cnt], path, pLen * sizeof(int)); // snapshot current subset
    cols[(*cnt)++] = pLen;
    for (int i = start; i < n; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue; // skip duplicate
        path[pLen] = nums[i];       // choose
        dfs(nums, n, i + 1, path, pLen + 1, res, cols, cnt); // explore
    }
}`,
    },
    cpp: {
      summary: 'Pass vector<int>& path by reference (push_back / pop_back) and vector<vector<int>>& res for clean, fast backtracking.',
      syntaxPoints: [
        '`res.push_back(path);` copies `path` by value in C++ automatically (no aliasing bug like Python!).',
        'Always pair `path.push_back(x);` with `path.pop_back();` (or `cur.push_back(c);` / `cur.pop_back();` on `std::string`).',
        'Pass `path` and `res` by reference (`&`) so recursion does not copy the whole vector on every call.',
        '`sort(nums.begin(), nums.end());` + `if (i > start && nums[i] == nums[i - 1]) continue;` removes duplicate combinations.',
      ],
      gotcha: 'Forgetting `&` on `vector<vector<int>>& res` silently modifies a copy and returns an empty result vector!',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// Standard choose -> explore -> undo template (C++ copies path on push_back)
void dfs(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path);            // push_back makes a value copy in C++
    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) continue; // dedup sibling
        path.push_back(nums[i]);    // 1. choose
        dfs(nums, i + 1, path, res);// 2. explore
        path.pop_back();            // 3. undo
    }
}`,
    },
  },

  Graphs: {
    c: {
      summary: 'Use flat int q[MAX][2] arrays for grid BFS, in-place grid mutation for flood-fill, and parent[] arrays for Union-Find.',
      syntaxPoints: [
        '4-direction array trick: `int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};`.',
        'Mark cells visited (`grid[nr][nc] = \'0\'` or `vis[nr][nc] = true`) BEFORE pushing to `q` to prevent duplicate queue entries.',
        'Union-Find path compression in 2 lines: `while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }`.',
        'Use forward-star arrays (`head[]`, `to[]`, `next[]`) or edge-list scans for sparse adjacency lists in C.',
      ],
      gotcha: 'In BFS, marking `vis[nr][nc] = true` after popping instead of when enqueueing pushes cells multiple times and explodes memory.',
      code: `// Multi-source / grid BFS template with 4-direction offsets
int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
while (head < tail) {
    int r = q[head][0], c = q[head][1]; head++; // dequeue next coordinate
    for (int d = 0; d < 4; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == '1') {
            grid[nr][nc] = '0';     // mark visited BEFORE enqueueing
            q[tail][0] = nr; q[tail][1] = nc; tail++;
        }
    }
}`,
    },
    cpp: {
      summary: 'Build vector<vector<int>> adj(n) for graphs, queue<pair<int, int>> for BFS, and iota() + path compression for Union-Find.',
      syntaxPoints: [
        '`vector<vector<int>> adj(n);` + `adj[u].push_back(v);` builds an adjacency list in 2 lines.',
        '`vector<int> p(n); iota(p.begin(), p.end(), 0);` (from `<numeric>`) initializes Union-Find parents `0..n-1`.',
        'Dequeue grid coordinates cleanly with structured bindings: `auto [r, c] = q.front(); q.pop();`.',
        'Snapshot BFS wave size via `for (int sz = q.size(); sz > 0; sz--)` for shortest-step problems.',
      ],
      gotcha: 'Check bounds `nr >= 0 && nc >= 0 && nr < R && nc < C` BEFORE indexing `grid[nr][nc]` or `vis[nr][nc]`.',
      code: `#include <numeric>
#include <vector>
using namespace std;

// Union-Find find + merge helper
int findRoot(vector<int>& p, int x) {
    return p[x] == x ? x : (p[x] = findRoot(p, p[x])); // path compression
}

vector<int> p(n);
iota(p.begin(), p.end(), 0);        // initialize p[i] = i
for (auto& e : edges) {
    int a = findRoot(p, e[0]), b = findRoot(p, e[1]);
    if (a == b) return e;           // edge creates a cycle
    p[a] = b;                       // union two components
}`,
    },
  },

  'Advanced Graphs': {
    c: {
      summary: 'Use O(V²) array Dijkstra/Prim for dense constraints (n <= 1000) and memcpy snapshots for Bellman-Ford K-stop walks.',
      syntaxPoints: [
        'Dense Dijkstra (`n <= 200`): pick min unvisited `dist[u]` in an O(V) loop — simpler and faster than a custom heap.',
        'Guard `dist[u] != INT_MAX` before computing `dist[u] + w` so infinity never overflows to negative!',
        'For Bellman-Ford with K stops, copy `memcpy(next, dist, n * sizeof(int));` each round so edges do not chain.',
        'Sort Kruskal edges with `qsort` and merge endpoints using Union-Find.',
      ],
      gotcha: 'Adding weight `w` to `INT_MAX` overflows signed `int` into a huge negative number! Always check `dist[u] != INT_MAX` first.',
      code: `#include <limits.h>
#include <string.h>

// Bellman-Ford K-stop snapshot template
memcpy(next, dist, n * sizeof(int)); // freeze previous stop distances
for (int i = 0; i < F; i++) {
    int u = flights[i][0], v = flights[i][1], w = flights[i][2];
    if (dist[u] != INT_MAX && dist[u] + w < next[v]) { // guard INT_MAX!
        next[v] = dist[u] + w;      // relax using frozen distances
    }
}
memcpy(dist, next, n * sizeof(int));`,
    },
    cpp: {
      summary: 'Use priority_queue with greater<pair<int, int>> for Dijkstra/Prim and skip stale entries via if (d > dist[u]) continue;.',
      syntaxPoints: [
        'Dijkstra heap: `using P = pair<int, int>; priority_queue<P, vector<P>, greater<P>> pq;`.',
        'Skip stale heap entries immediately: `if (d > dist[u]) continue;`.',
        'Hierholzer Eulerian path: use `unordered_map<string, priority_queue<string, vector<string>, greater<string>>>` and `reverse(route)`.',
        'Bellman-Ford snapshot: `vector<int> next = dist;` before looping over edges.',
      ],
      gotcha: 'Push `{newDist, v}` only when `d + w < dist[v]`, and keep `if (d > dist[u]) continue;` at top of loop to avoid TLE.',
      code: `#include <queue>
#include <vector>
using namespace std;

// Standard Dijkstra shortest-path loop
using P = pair<int, int>;           // {distance, node}
priority_queue<P, vector<P>, greater<P>> pq;
pq.push({0, src});
dist[src] = 0;

while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;      // discard outdated entry
    for (auto& [v, w] : adj[u]) {
        if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
    }
}`,
    },
  },

  '1-D Dynamic Programming': {
    c: {
      summary: 'Allocate dp arrays of size n + 1, use amount + 1 as safe min-DP infinity, and compress rolling states to prev2, prev1.',
      syntaxPoints: [
        'Use `amount + 1` instead of `INT_MAX` in min-coin DP so `+ 1` never overflows.',
        'Rolling variables `prev2`, `prev1` reduce O(n) space to O(1) for Fibonacci / House Robber.',
        'Walk capacities backward (`for (int s = target; s >= num; s--)`) for 0/1 subset sums so each item counts once.',
        'Check `if (x < 0) swap(&curMax, &curMin);` in Maximum Product Subarray.',
      ],
      gotcha: 'Initializing min-DP arrays with `INT_MAX` and adding `1 + dp[i]` overflows to `INT_MIN`! Use `amount + 1` instead.',
      code: `// Safe sentinel infinity + 1D bottom-up DP
int* dp = malloc((amount + 1) * sizeof(int));
for (int i = 0; i <= amount; i++) dp[i] = amount + 1; // safe sentinel
dp[0] = 0;

for (int a = 1; a <= amount; a++) {
    for (int i = 0; i < n; i++) {
        if (coins[i] <= a && dp[a - coins[i]] + 1 < dp[a]) {
            dp[a] = dp[a - coins[i]] + 1; // transition
        }
    }
}`,
    },
    cpp: {
      summary: 'Use vector<int> dp(n + 1, 0), rolling variables, lower_bound for O(n log n) LIS, and std::bitset for fast subset sums.',
      syntaxPoints: [
        '`vector<int> dp(amount + 1, amount + 1);` initializes DP tables cleanly in one line.',
        'O(n log n) LIS uses `auto it = lower_bound(tails.begin(), tails.end(), x);`.',
        'Top-down memoization: pass `vector<int>& memo(n, -1)` into helper functions.',
        '`bitset<10001> bits(1); bits |= (bits << num);` solves 0/1 subset sums in bitwise C++ speed.',
      ],
      gotcha: 'In 0/1 knapsack (`Partition Equal Subset Sum`), looping forward `s = n..target` reuses the same element multiple times — always loop backward!',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// Rolling O(1) space DP + Patience LIS trick
int prev2 = 0, prev1 = 0;
for (int x : nums) {
    int cur = max(x + prev2, prev1); // take vs skip
    prev2 = prev1; prev1 = cur;
}

// O(n log n) LIS via lower_bound
vector<int> tails;
for (int x : nums) {
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x); else *it = x;
}`,
    },
  },

  '2-D Dynamic Programming': {
    c: {
      summary: 'Use fixed 2D tables `static int dp[M][N];` (or 1D rolling rows) with +1 border padding for clean base cases.',
      syntaxPoints: [
        'Declare large 2D DP tables `static int dp[1005][1005];` so you do not blow the call stack!',
        'Explicitly reset needed cells `for (int i = 0; i <= m; i++)` since `static` persists across test cases.',
        'Use `unsigned long long` for counting DP like Coin Change II and Distinct Subsequences when paths exceed 32-bit `int`.',
        'Pad dimensions to `(m + 1) x (n + 1)` so empty-prefix/suffix base cases need no `if (i == 0)` clutter.',
      ],
      gotcha: 'Putting `int dp[1000][1000];` directly as a local stack variable (~4 MB) can trigger stack overflow in C! Use `static` or `calloc`.',
      code: `// Safe static 2D table (zero stack risk; reset used bounds per call)
static int dp[1005][1005];
for (int i = 0; i <= m; i++) dp[i][n] = 0; // empty suffix base case
for (int j = 0; j <= n; j++) dp[m][j] = 0;

for (int i = m - 1; i >= 0; i--) {
    for (int j = n - 1; j >= 0; j--) {
        if (a[i] == b[j]) dp[i][j] = 1 + dp[i + 1][j + 1]; // matching chars
        else dp[i][j] = dp[i + 1][j] > dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
    }
}`,
    },
    cpp: {
      summary: 'Allocate vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0)) cleanly with min({a, b, c}) initializer-list helpers.',
      syntaxPoints: [
        '`vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));` allocates independent rows safely on heap.',
        '`min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]})` takes 3+ arguments via `<algorithm>` initializer list.',
        'Compress 2D DP to 1D `vector<int> dp(n + 1)` by saving `int diag = dp[j]` before overwriting.',
        'Use `unsigned long long` when intermediate combination counts can exceed `INT_MAX`.',
      ],
      gotcha: 'Remember `<algorithm>` is required for 3-argument `min({a, b, c})` and `max({a, b, c})`!',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// 2D DP allocation + 3-way min transition
vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
for (int i = 0; i <= m; i++) dp[i][0] = i; // delete all chars from prefix a
for (int j = 0; j <= n; j++) dp[0][j] = j;

for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
        if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1]; // characters match
        else dp[i][j] = 1 + min({dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]});
    }
}`,
    },
  },

  Greedy: {
    c: {
      summary: 'Track a single scalar invariant (reach, Kadane cur/best, tank balance, or lo/hi) in O(n) time and O(1) space.',
      syntaxPoints: [
        'Initialize Kadane `cur = nums[0], best = nums[0];` so all-negative arrays return the largest negative item.',
        'Store rightmost character position in `int last[26] = {0};` before scanning for partition cuts.',
        'Track `[lo, hi]` open bracket range instead of branching recursion on `\'*\'`.',
        'Reset `start = i + 1; tank = 0;` whenever `tank < 0` in Gas Station.',
      ],
      gotcha: 'Never initialize Kadane `best = 0` — if all numbers are negative (`[-3, -1]`), `best` would wrongly return `0` instead of `-1`.',
      code: `// Kadane + Greedy Furthest Reach patterns
int cur = nums[0], best = nums[0]; // handles all-negative arrays safely
for (int i = 1; i < n; i++) {
    cur = (cur + nums[i] > nums[i]) ? cur + nums[i] : nums[i]; // extend or restart
    if (cur > best) best = cur;     // update global maximum subarray
}`,
    },
    cpp: {
      summary: 'Combine max/min invariants with std::map or multiset for greedy matching like Hand of Straights.',
      syntaxPoints: [
        'Kadane one-liner: `cur = max(x, cur + x); best = max(best, cur);`.',
        'Ordered `map<int, int> cnt` always keeps the smallest available card at `cnt.begin()->first`.',
        'Compute `last[s[i] - \'a\'] = i;` in one pass for Partition Labels.',
        'Use `max(lo, 0)` to clamp minimum open-parenthesis counts.',
      ],
      gotcha: 'When erasing elements from `std::map` inside a loop, do not keep using an invalidated iterator after `erase()`.',
      code: `#include <algorithm>
#include <map>
using namespace std;

// Ordered map greedy run extraction
map<int, int> cnt;
for (int c : hand) cnt[c]++;
while (!cnt.empty()) {
    int start = cnt.begin()->first; // smallest remaining card
    for (int k = 0; k < groupSize; k++) {
        if (!cnt.count(start + k)) return false; // missing consecutive card
        if (--cnt[start + k] == 0) cnt.erase(start + k); // remove empty bucket
    }
}`,
    },
  },

  Intervals: {
    c: {
      summary: 'Sort int** intervals by start (*(int* const*)a)[0] or end [1], then merge overlaps or sweep sorted starts/ends.',
      syntaxPoints: [
        'In `qsort` on `int** intervals`, cast arguments to `*(int* const*)a` to read `[0]` (start) or `[1]` (end).',
        'Separate `starts[]` and `ends[]` arrays sorted with `qsort` solve Meeting Rooms II without needing a heap.',
        'Check overlap condition carefully: `s <= prevEnd` (merge) vs `s < prevEnd` (back-to-back meetings allowed).',
        'Allocate `res` output intervals and `*returnColumnSizes` array of `2`s.',
      ],
      gotcha: 'Writing `(const int*)a` instead of `*(int* const*)a` when sorting `int**` compares pointer addresses instead of interval values!',
      code: `#include <stdlib.h>

// Correct qsort comparator for int** intervals
static int cmpStart(const void* a, const void* b) {
    int* const* x = (int* const*)a; // dereference pointer-to-row
    int* const* y = (int* const*)b;
    return ((*x)[0] > (*y)[0]) - ((*x)[0] < (*y)[0]); // overflow-safe diff
}`,
    },
    cpp: {
      summary: 'sort(intervals.begin(), intervals.end()) sorts vector<vector<int>> lexicographically by start time automatically!',
      syntaxPoints: [
        '`sort(ivs.begin(), ivs.end());` sorts intervals by start, then end, with zero custom lambda needed.',
        'Sort by end time cleanly with `[](const auto& a, const auto& b) { return a[1] < b[1]; }`.',
        'Merge into `res.back()[1] = max(res.back()[1], iv[1]);` in-place.',
        'Track active meeting end times in `priority_queue<int, vector<int>, greater<int>>`.',
      ],
      gotcha: 'Pass `(const auto& a, const auto& b)` by `const&` in interval lambdas so `std::sort` does not copy inner `vector<int>`s every comparison.',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// Default lexicographical sort orders intervals by start time
sort(intervals.begin(), intervals.end());
vector<vector<int>> merged;

for (const auto& iv : intervals) {
    if (merged.empty() || iv[0] > merged.back()[1]) {
        merged.push_back(iv);       // disjoint interval
    } else {
        merged.back()[1] = max(merged.back()[1], iv[1]); // merge overlap
    }
}`,
    },
  },

  'Math & Geometry': {
    c: {
      summary: 'Watch signed integer overflow using long long exponents, rotate matrices via transpose + row reverse, and track 4 spiral bounds.',
      syntaxPoints: [
        'Always cast `int n` to `long exp = n;` before `exp = -exp;` so `n = INT_MIN` never overflows.',
        'Extract digits right-to-left with `int d = x % 10; x /= 10;`.',
        'In-place 90° clockwise rotation: swap `m[r][c]` with `m[c][r]` for `c > r`, then reverse each row.',
        'Multiply Strings: product of digits `a[i]` and `b[j]` lands at indices `i + j` and `i + j + 1`.',
      ],
      gotcha: 'Negating `n = INT_MIN` (`-2147483648`) in 32-bit `int` is undefined behavior in C/C++! Always widen to `long` or `long long` first.',
      code: `// Safe binary exponentiation handling n = INT_MIN
double fastPow(double x, int n) {
    long exp = n;                   // widens before negation
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
    double ans = 1.0;
    while (exp > 0) {
        if (exp & 1) ans *= x;      // multiply odd bit
        x *= x;                     // square base
        exp >>= 1;
    }
    return ans;
}`,
    },
    cpp: {
      summary: 'Combine std::swap + std::reverse for matrix transforms, vector<int> pos(m + n) for big multiplication, and long exp for Pow.',
      syntaxPoints: [
        '`swap(matrix[r][c], matrix[c][r]);` + `reverse(row.begin(), row.end());` rotates matrices cleanly in O(1) space.',
        '`long exp = n;` prevents `INT_MIN` negation overflow in `myPow`.',
        '`digits.insert(digits.begin(), 1);` handles all-9s carry overflow in Plus One.',
        'Use `unordered_map<int, unordered_map<int, int>>` for sparse 2D coordinate counts in Detect Squares.',
      ],
      gotcha: 'In Reverse Integer, check `rev > INT_MAX / 10` BEFORE computing `rev * 10 + d` to avoid signed overflow UB.',
      code: `#include <algorithm>
#include <vector>
using namespace std;

// 90-degree clockwise matrix rotation in-place
int n = matrix.size();
for (int r = 0; r < n; r++) {
    for (int c = r + 1; c < n; c++) {
        swap(matrix[r][c], matrix[c][r]); // transpose across diagonal
    }
}
for (auto& row : matrix) {
    reverse(row.begin(), row.end()); // reverse each row horizontally
}`,
    },
  },

  'Bit Manipulation': {
    c: {
      summary: 'Use uint32_t for unsigned right shifts and cast carries to unsigned int before left-shifting negative ints.',
      syntaxPoints: [
        'Use `uint32_t` from `<stdint.h>` for Hamming Weight and Reverse Bits so `>>` fills zeroes instead of sign bits.',
        'Clear lowest set bit: `n &= (n - 1);`.',
        'XOR cancellation: `ans ^= x;` finds the unique or missing number in O(1) space.',
        'Cast carry before shift in `getSum`: `(unsigned int)(a & b) << 1` avoids C signed left-shift UB.',
      ],
      gotcha: 'Left-shifting a negative signed `int` (like `(a & b) << 1` when MSB is 1) is undefined behavior in C! Cast to `unsigned int` first.',
      code: `#include <stdint.h>

// Unsigned bit ops + safe carry addition
int countOnes(uint32_t n) {
    int ones = 0;
    while (n) { n &= (n - 1); ones++; } // drop lowest 1-bit
    return ones;
}

int addNoPlus(int a, int b) {
    while (b != 0) {
        unsigned int carry = (unsigned int)(a & b) << 1; // unsigned shift is safe
        a ^= b;
        b = (int)carry;
    }
    return a;
}`,
    },
    cpp: {
      summary: 'Use uint32_t, std::bitset<32>(n).count(), and n & (n - 1) for crisp 32-bit hardware-exact operations.',
      syntaxPoints: [
        '`bitset<32>(n).count()` counts 1-bits cleanly in standard C++.',
        '`n &= (n - 1);` drops the lowest set bit in O(set bits) time.',
        '`dp[i] = dp[i >> 1] + (i & 1);` computes Counting Bits in O(n).',
        'Cast `(unsigned int)(a & b) << 1` when shifting carries in Sum of Two Integers.',
      ],
      gotcha: 'In Reverse Integer, check bounds against `INT_MAX` and `INT_MIN` from `<climits>` BEFORE multiplying `rev * 10`.',
      code: `#include <bitset>
#include <cstdint>
using namespace std;

// Bitset popcount + Counting Bits DP
int ones = bitset<32>(n).count();   // hardware popcount of set bits

vector<int> dp(n + 1, 0);           // dp[i] = number of 1s in i
for (int i = 1; i <= n; i++) {
    dp[i] = dp[i >> 1] + (i & 1);  // bits of i/2 plus parity bit
}`,
    },
  },
};
