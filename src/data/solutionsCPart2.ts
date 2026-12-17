import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_C_PART_2: Record<string, SolutionApproach[]> = {
  // ================= TREES (14) =================
  'invert-binary-tree': [
    {
      title: 'Way 1: Recursive DFS Swap (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `struct TreeNode* invertTree(struct TreeNode* root) {
    if (!root) return NULL; // base case: empty subtree
    struct TreeNode* tmp = root->left;
    root->left = invertTree(root->right); // swap & invert right into left
    root->right = invertTree(tmp);        // swap & invert left into right
    return root;
}`,
    },
    {
      title: 'Way 2: Iterative BFS Queue (No Recursion)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

struct TreeNode* invertTree(struct TreeNode* root) {
    if (!root) return NULL;  // base case: stop early when input or node is empty
    struct TreeNode* q[200];
    int head = 0, tail = 0;
    q[tail++] = root;
    while (head < tail) {  // process remaining nodes while queue is non-empty
        struct TreeNode* node = q[head++];
        struct TreeNode* tmp = node->left;
        node->left = node->right; // mirror children
        node->right = tmp;
        if (node->left) q[tail++] = node->left;
        if (node->right) q[tail++] = node->right;
    }
    return root;  // return final computed answer
}`,
    },
  ],

  'maximum-depth-of-binary-tree': [
    {
      title: 'Way 1: Recursive DFS Height (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `int maxDepth(struct TreeNode* root) {
    if (!root) return 0; // empty tree has depth 0
    int l = maxDepth(root->left);
    int r = maxDepth(root->right);
    return 1 + (l > r ? l : r); // 1 for root + deeper subtree
}`,
    },
    {
      title: 'Way 2: Iterative Level-Order BFS',
      complexity: 'Time O(n) · Space O(n)',
      code: `int maxDepth(struct TreeNode* root) {
    if (!root) return 0;  // base case: stop early when input or node is empty
    struct TreeNode* q[10005];
    int head = 0, tail = 0, depth = 0;
    q[tail++] = root;
    while (head < tail) {
        int levelSize = tail - head; // number of nodes on current level
        for (int i = 0; i < levelSize; i++) {
            struct TreeNode* node = q[head++];
            if (node->left) q[tail++] = node->left;
            if (node->right) q[tail++] = node->right;
        }
        depth++; // completed one full tree level
    }
    return depth;  // return final computed answer
}`,
    },
  ],

  'diameter-of-binary-tree': [
    {
      title: 'Way 1: Bottom-Up DFS Height + Best Pointer (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `static int height(struct TreeNode* node, int* best) {
    if (!node) return 0;  // base case: stop early when input or node is empty
    int l = height(node->left, best);
    int r = height(node->right, best);
    if (l + r > *best) *best = l + r; // longest path passing through node
    return 1 + (l > r ? l : r);       // height returned to parent
}

int diameterOfBinaryTree(struct TreeNode* root) {
    int best = 0;
    height(root, &best);
    return best;
}`,
    },
    {
      title: 'Way 2: Check Left+Right Depth at Every Node (Easiest)',
      complexity: 'Time O(n²) · Space O(h)',
      code: `static int depth(struct TreeNode* node) {
    if (!node) return 0;  // base case: stop early when input or node is empty
    int l = depth(node->left), r = depth(node->right);
    return 1 + (l > r ? l : r);  // return final computed answer
}

int diameterOfBinaryTree(struct TreeNode* root) {
    if (!root) return 0;
    int throughRoot = depth(root->left) + depth(root->right); // path through root
    int lDia = diameterOfBinaryTree(root->left);
    int rDia = diameterOfBinaryTree(root->right);
    int childBest = lDia > rDia ? lDia : rDia;
    return throughRoot > childBest ? throughRoot : childBest;
}`,
    },
  ],

  'balanced-binary-tree': [
    {
      title: 'Way 1: Bottom-Up DFS Returning -1 on Imbalance (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int checkHeight(struct TreeNode* node) {
    if (!node) return 0;  // base case: stop early when input or node is empty
    int l = checkHeight(node->left);
    if (l == -1) return -1; // left subtree already unbalanced
    int r = checkHeight(node->right);
    if (r == -1) return -1; // right subtree already unbalanced
    if (abs(l - r) > 1) return -1; // height gap exceeds 1
    return 1 + (l > r ? l : r);
}

bool isBalanced(struct TreeNode* root) {
    return checkHeight(root) != -1;
}`,
    },
    {
      title: 'Way 2: Top-Down Height Check (Easiest)',
      complexity: 'Time O(n²) · Space O(h)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int h(struct TreeNode* n) {
    if (!n) return 0;  // base case: stop early when input or node is empty
    int l = h(n->left), r = h(n->right);
    return 1 + (l > r ? l : r);  // return final computed answer
}

bool isBalanced(struct TreeNode* root) {
    if (!root) return true;
    // Current node must be balanced AND both subtrees must be balanced
    return abs(h(root->left) - h(root->right)) <= 1 &&
           isBalanced(root->left) && isBalanced(root->right);
}`,
    },
  ],

  'same-tree': [
    {
      title: 'Way 1: Recursive Structure & Value Match (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <stdbool.h>

bool isSameTree(struct TreeNode* p, struct TreeNode* q) {
    if (!p && !q) return true;  // both empty -> identical
    if (!p || !q) return false; // only one empty -> different
    return p->val == q->val &&  // return final computed answer
           isSameTree(p->left, q->left) &&
           isSameTree(p->right, q->right);
}`,
    },
    {
      title: 'Way 2: Iterative Pair Queue (BFS)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdbool.h>

bool isSameTree(struct TreeNode* p, struct TreeNode* q) {
    struct TreeNode* queue[2000][2];
    int head = 0, tail = 0;
    queue[tail][0] = p; queue[tail][1] = q; tail++;
    while (head < tail) {  // process remaining nodes while queue is non-empty
        struct TreeNode *a = queue[head][0], *b = queue[head][1];
        head++;
        if (!a && !b) continue;
        if (!a || !b || a->val != b->val) return false; // mismatch found
        queue[tail][0] = a->left;  queue[tail][1] = b->left;  tail++;
        queue[tail][0] = a->right; queue[tail][1] = b->right; tail++;
    }
    return true;  // all checks passed — return true
}`,
    },
  ],

  'subtree-of-another-tree': [
    {
      title: 'Way 1: DFS Match at Every Node (Easiest)',
      complexity: 'Time O(m · n) · Space O(h)',
      code: `#include <stdbool.h>

static bool same(struct TreeNode* a, struct TreeNode* b) {
    if (!a && !b) return true;  // base case: stop early when input or node is empty
    if (!a || !b || a->val != b->val) return false;
    return same(a->left, b->left) && same(a->right, b->right);
}

bool isSubtree(struct TreeNode* root, struct TreeNode* subRoot) {
    if (!root) return false; // reached leaf without matching subRoot
    if (same(root, subRoot)) return true; // exact match rooted here
    return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
}`,
    },
    {
      title: 'Way 2: Preorder String Serialization + strstr',
      complexity: 'Time O(m + n) average · Space O(m + n)',
      code: `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void serialize(struct TreeNode* n, char* buf, int* pos) {
    if (!n) { *pos += sprintf(buf + *pos, "#,"); return; } // null marker prevents partial matches
    *pos += sprintf(buf + *pos, "^%d,", n->val);
    serialize(n->left, buf, pos);
    serialize(n->right, buf, pos);
}

bool isSubtree(struct TreeNode* root, struct TreeNode* subRoot) {
    // allocate dynamic array storage on the heap
    char *s1 = malloc(40000), *s2 = malloc(20000);
    int p1 = 0, p2 = 0;
    serialize(root, s1, &p1);
    serialize(subRoot, s2, &p2);
    bool found = strstr(s1, s2) != NULL; // substring search on serialized trees
    free(s1); free(s2);
    return found;  // return final computed answer
}`,
    },
  ],

  'lowest-common-ancestor-of-a-bst': [
    {
      title: 'Way 1: Iterative BST Split Walk (Optimal O(1) Space)',
      complexity: 'Time O(h) · Space O(1)',
      code: `struct TreeNode* lowestCommonAncestor(struct TreeNode* root, struct TreeNode* p, struct TreeNode* q) {
    while (root) {
        if (p->val < root->val && q->val < root->val) root = root->left;       // both in left
        else if (p->val > root->val && q->val > root->val) root = root->right; // both in right
        else return root; // split point (or matches p/q) is the LCA
    }
    return NULL;
}`,
    },
    {
      title: 'Way 2: Recursive BST Split (Easiest)',
      complexity: 'Time O(h) · Space O(h)',
      code: `struct TreeNode* lowestCommonAncestor(struct TreeNode* root, struct TreeNode* p, struct TreeNode* q) {
    if (p->val < root->val && q->val < root->val) {
        return lowestCommonAncestor(root->left, p, q);  // go left
    }
    if (p->val > root->val && q->val > root->val) {
        return lowestCommonAncestor(root->right, p, q); // go right
    }
    return root; // paths diverge here
}`,
    },
  ],

  'binary-tree-level-order-traversal': [
    {
      title: 'Way 1: BFS Queue Level by Level (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int** levelOrder(struct TreeNode* root, int* retSize, int** retCols) {
    if (!root) { *retSize = 0; *retCols = NULL; return NULL; }
    struct TreeNode* q[2005];
    int head = 0, tail = 0, levels = 0;
    int** res = malloc(2005 * sizeof(int*));  // allocate dynamic array storage on the heap
    *retCols = malloc(2005 * sizeof(int));
    q[tail++] = root;
    while (head < tail) {
        int sz = tail - head; // nodes on this depth
        res[levels] = malloc(sz * sizeof(int));
        (*retCols)[levels] = sz;
        for (int i = 0; i < sz; i++) {  // scan through each element one step at a time
            struct TreeNode* node = q[head++];
            res[levels][i] = node->val;
            if (node->left) q[tail++] = node->left;
            if (node->right) q[tail++] = node->right;
        }
        levels++;
    }
    *retSize = levels;
    return res;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Pre-Order DFS With Depth Parameter (Easy Recursive)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <stdlib.h>

static void dfs(struct TreeNode* n, int depth, int** res, int* cols, int* maxD) {
    if (!n) return;  // base case: stop early when input or node is empty
    if (depth >= *maxD) { *maxD = depth + 1; res[depth] = malloc(2005 * sizeof(int)); cols[depth] = 0; }
    res[depth][cols[depth]++] = n->val; // append node to its depth row
    dfs(n->left, depth + 1, res, cols, maxD);
    dfs(n->right, depth + 1, res, cols, maxD);  // recursively explore next branch or subproblem
}`,
    },
  ],

  'binary-tree-right-side-view': [
    {
      title: 'Way 1: BFS Taking Last Node of Each Level (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

int* rightSideView(struct TreeNode* root, int* returnSize) {
    int* res = malloc(105 * sizeof(int));  // allocate dynamic array storage on the heap
    *returnSize = 0;
    if (!root) return res;  // base case: stop early when input or node is empty
    struct TreeNode* q[105];
    int head = 0, tail = 0;
    q[tail++] = root;
    while (head < tail) {  // process remaining nodes while queue is non-empty
        int sz = tail - head;
        for (int i = 0; i < sz; i++) {
            struct TreeNode* node = q[head++];
            if (i == sz - 1) res[(*returnSize)++] = node->val; // rightmost at depth
            if (node->left) q[tail++] = node->left;
            if (node->right) q[tail++] = node->right;
        }
    }
    return res;
}`,
    },
    {
      title: 'Way 2: Right-First DFS Recording First Visit per Depth',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <stdlib.h>

static void dfsRight(struct TreeNode* n, int depth, int* res, int* count) {
    if (!n) return;
    if (depth == *count) res[(*count)++] = n->val; // first node seen at this depth
    dfsRight(n->right, depth + 1, res, count);     // visit right child first
    dfsRight(n->left, depth + 1, res, count);
}

int* rightSideView(struct TreeNode* root, int* returnSize) {
    int* res = malloc(105 * sizeof(int));  // allocate dynamic array storage on the heap
    *returnSize = 0;
    dfsRight(root, 0, res, returnSize);
    return res;
}`,
    },
  ],

  'count-good-nodes-in-binary-tree': [
    {
      title: 'Way 1: Pre-Order DFS Passing Max So Far (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `static int dfs(struct TreeNode* node, int maxSoFar) {
    if (!node) return 0;  // base case: stop early when input or node is empty
    int good = (node->val >= maxSoFar) ? 1 : 0; // no ancestor strictly greater
    int nextMax = node->val > maxSoFar ? node->val : maxSoFar;
    return good + dfs(node->left, nextMax) + dfs(node->right, nextMax);
}

int goodNodes(struct TreeNode* root) {
    return dfs(root, root->val); // root is always good
}`,
    },
    {
      title: 'Way 2: Iterative Stack Carrying (Node, PathMax)',
      complexity: 'Time O(n) · Space O(n)',
      code: `typedef struct { struct TreeNode* node; int maxVal; } Frame;

int goodNodes(struct TreeNode* root) {
    Frame st[100005];
    int top = 0, count = 0;  // stack tracks pending elements in LIFO order
    st[top++] = (Frame){root, root->val};
    while (top > 0) {  // repeat step until stopping condition is met
        Frame cur = st[--top];
        if (cur.node->val >= cur.maxVal) count++;
        int nextM = cur.node->val > cur.maxVal ? cur.node->val : cur.maxVal;
        if (cur.node->left)  st[top++] = (Frame){cur.node->left, nextM};  // push child with updated max
        if (cur.node->right) st[top++] = (Frame){cur.node->right, nextM};
    }
    return count;
}`,
    },
  ],

  'validate-binary-search-tree': [
    {
      title: 'Way 1: DFS With Long Min/Max Bounds (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <limits.h>
#include <stdbool.h>

static bool valid(struct TreeNode* n, long low, long high) {
    if (!n) return true;  // base case: stop early when input or node is empty
    if (n->val <= low || n->val >= high) return false; // violates strict BST range
    return valid(n->left, low, n->val) && valid(n->right, n->val, high);
}

bool isValidBST(struct TreeNode* root) {
    return valid(root, LONG_MIN, LONG_MAX); // long bounds handle INT_MIN/INT_MAX nodes
}`,
    },
    {
      title: 'Way 2: Inorder Traversal Strictly Increasing (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <stdbool.h>

static bool inorder(struct TreeNode* n, long* prev, bool* hasPrev) {
    if (!n) return true;  // base case: stop early when input or node is empty
    if (!inorder(n->left, prev, hasPrev)) return false;
    if (*hasPrev && n->val <= *prev) return false; // BST inorder must strictly increase
    *prev = n->val;
    *hasPrev = true;
    return inorder(n->right, prev, hasPrev);  // return final computed answer
}

bool isValidBST(struct TreeNode* root) {
    long prev = 0;
    bool hasPrev = false;
    return inorder(root, &prev, &hasPrev);  // return final computed answer
}`,
    },
  ],

  'kth-smallest-element-in-a-bst': [
    {
      title: 'Way 1: Iterative Inorder Stack Stopping at k (Optimal)',
      complexity: 'Time O(h + k) · Space O(h)',
      code: `int kthSmallest(struct TreeNode* root, int k) {
    struct TreeNode* st[10005];
    int top = 0;  // stack tracks pending elements in LIFO order
    struct TreeNode* curr = root;
    while (curr || top > 0) {
        while (curr) { st[top++] = curr; curr = curr->left; } // walk leftmost branch
        curr = st[--top];
        if (--k == 0) return curr->val; // k-th smallest reached
        curr = curr->right;
    }
    return -1;
}`,
    },
    {
      title: 'Way 2: Recursive Inorder Countdown (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `static void dfs(struct TreeNode* n, int* k, int* ans) {
    if (!n || *k <= 0) return;
    dfs(n->left, k, ans); // visit smaller elements first
    if (--(*k) == 0) { *ans = n->val; return; }
    dfs(n->right, k, ans);  // recursively explore next branch or subproblem
}

int kthSmallest(struct TreeNode* root, int k) {
    int ans = -1;
    dfs(root, &k, &ans);  // recursively explore next branch or subproblem
    return ans;
}`,
    },
  ],

  'construct-binary-tree-from-preorder-and-inorder-traversal': [
    {
      title: 'Way 1: Slice Preorder/Inorder Bounds Recursively (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <stdlib.h>

static struct TreeNode* build(int* pre, int* preIdx, int* in, int inL, int inR) {
    if (inL > inR) return NULL;
    int rootVal = pre[(*preIdx)++]; // next preorder item is subtree root
    struct TreeNode* root = malloc(sizeof(struct TreeNode));
    root->val = rootVal;
    int mid = inL;
    while (in[mid] != rootVal) mid++; // split inorder into left and right subtrees
    root->left = build(pre, preIdx, in, inL, mid - 1);
    root->right = build(pre, preIdx, in, mid + 1, inR);
    return root;  // return final computed answer
}

struct TreeNode* buildTree(int* preorder, int preSize, int* inorder, int inSize) {
    int preIdx = 0;
    return build(preorder, &preIdx, inorder, 0, inSize - 1);  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Offset-Based Recursive Subtree Build (O(1) Lookup Table)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <stdlib.h>

static struct TreeNode* makeNode(int* pre, int* pIdx, int* idxMap, int l, int r) {
    if (l > r) return NULL;  // early return once base or match condition is met
    int v = pre[(*pIdx)++];
    struct TreeNode* node = malloc(sizeof(struct TreeNode));
    node->val = v;
    int mid = idxMap[v + 3000]; // O(1) lookup for values in [-3000..3000]
    node->left = makeNode(pre, pIdx, idxMap, l, mid - 1);
    node->right = makeNode(pre, pIdx, idxMap, mid + 1, r);
    return node;  // return final computed answer
}`,
    },
  ],

  'binary-tree-maximum-path-sum': [
    {
      title: 'Way 1: Post-Order Gain DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `static int maxGain(struct TreeNode* node, int* best) {
    if (!node) return 0;
    int l = maxGain(node->left, best);
    int r = maxGain(node->right, best);
    if (l < 0) l = 0; // ignore negative left branches
    if (r < 0) r = 0; // ignore negative right branches
    int arch = node->val + l + r; // path curving through current node
    if (arch > *best) *best = arch;
    return node->val + (l > r ? l : r); // best single branch upward
}

int maxPathSum(struct TreeNode* root) {
    int best = root->val;
    maxGain(root, &best);
    return best;
}`,
    },
    {
      title: 'Way 2: Explicit Max Helper Return Struct (Clear Separation)',
      complexity: 'Time O(n) · Space O(h)',
      code: `typedef struct { int branch; int bestPath; } PathRes;

static PathRes solve(struct TreeNode* n) {
    if (!n) return (PathRes){0, -1000000000};
    PathRes L = solve(n->left), R = solve(n->right);
    int lg = L.branch > 0 ? L.branch : 0; // ignore negative left branches
    int rg = R.branch > 0 ? R.branch : 0; // ignore negative right branches
    int through = n->val + lg + rg;       // split-path sum passing through n
    int childBest = L.bestPath > R.bestPath ? L.bestPath : R.bestPath;
    int best = through > childBest ? through : childBest;
    return (PathRes){n->val + (lg > rg ? lg : rg), best}; // return single upward branch + best
}`,
    },
  ],

  // ================= TRIES (3) =================
  'implement-trie': [
    {
      title: 'Way 1: Fixed 26-Child Array TrieNode (Optimal & Easiest)',
      complexity: 'Time O(L) per op · Space O(total chars)',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct Trie {
    struct Trie* child[26];
    bool isEnd;
} Trie;

Trie* trieCreate(void) {
    return calloc(1, sizeof(Trie)); // zero-initializes children to NULL and isEnd=false
}

void trieInsert(Trie* obj, const char* word) {
    for (int i = 0; word[i]; i++) {  // scan through each element one step at a time
        int idx = word[i] - 'a';
        if (!obj->child[idx]) obj->child[idx] = trieCreate();
        obj = obj->child[idx];
    }
    obj->isEnd = true; // mark complete word
}

bool trieSearch(Trie* obj, const char* word) {
    for (int i = 0; word[i]; i++) {  // scan through each element one step at a time
        obj = obj->child[word[i] - 'a'];
        if (!obj) return false;
    }
    return obj->isEnd;
}

bool trieStartsWith(Trie* obj, const char* prefix) {
    for (int i = 0; prefix[i]; i++) {
        obj = obj->child[prefix[i] - 'a'];
        if (!obj) return false;
    }
    return true;
}`,
    },
    {
      title: 'Way 2: Shared Walk Helper for Search & Prefix',
      complexity: 'Time O(L) per op · Space O(total chars)',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct TrieNode { struct TrieNode* next[26]; bool end; } TrieNode;

static TrieNode* walk(TrieNode* root, const char* s) {
    for (int i = 0; s[i] && root; i++) root = root->next[s[i] - 'a']; // step per char
    return root; // NULL if path broke early
}

bool findExact(TrieNode* root, const char* w) {
    TrieNode* node = walk(root, w);
    return node && node->end;  // return final computed answer
}`,
    },
  ],

  'design-add-and-search-words-data-structure': [
    {
      title: 'Way 1: Trie + DFS Wildcard "." Branching (Optimal)',
      complexity: 'Time O(L) exact, O(26^dots · L) wildcard · Space O(chars)',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct WordDict {
    struct WordDict* next[26];
    bool isEnd;
} WordDict;

void wordDictionaryAddWord(WordDict* obj, const char* word) {
    for (int i = 0; word[i]; i++) {  // scan through each element one step at a time
        int c = word[i] - 'a';
        if (!obj->next[c]) obj->next[c] = calloc(1, sizeof(WordDict));
        obj = obj->next[c];
    }
    obj->isEnd = true;
}

static bool dfsSearch(WordDict* node, const char* w) {
    if (!node) return false;  // base case: stop early when input or node is empty
    if (*w == '\\0') return node->isEnd;
    if (*w == '.') { // try all 26 possible letters
        for (int c = 0; c < 26; c++) {
            if (node->next[c] && dfsSearch(node->next[c], w + 1)) return true;
        }
        return false;  // condition failed — return false
    }
    return dfsSearch(node->next[*w - 'a'], w + 1);
}`,
    },
    {
      title: 'Way 2: Store Words & Match Pattern Directly (Easiest)',
      complexity: 'Time O(N · L) search · Space O(N · L)',
      code: `#include <stdbool.h>
#include <string.h>

static bool matches(const char* word, const char* pat) {
    int i = 0;
    while (word[i] && pat[i]) {  // repeat step until stopping condition is met
        if (pat[i] != '.' && word[i] != pat[i]) return false; // '.' matches any letter
        i++;
    }
    return word[i] == '\\0' && pat[i] == '\\0'; // lengths must also match
}`,
    },
  ],

  'word-search-ii': [
    {
      title: 'Way 1: Trie + Board DFS Pruning (Optimal)',
      complexity: 'Time O(M·N·4·3^(L-1)) · Space O(total word chars)',
      code: `#include <stdlib.h>
#include <string.h>

typedef struct TNode { struct TNode* next[26]; char* word; } TNode;

static void dfs(char** b, int R, int C, int r, int c, TNode* node, char** out, int* cnt) {
    if (r < 0 || c < 0 || r >= R || c >= C) return;
    char ch = b[r][c];
    if (ch == '#' || !node->next[ch - 'a']) return;
    node = node->next[ch - 'a'];
    if (node->word) {
        out[(*cnt)++] = node->word; // record found word once
        node->word = NULL;          // deduplicate future visits
    }
    b[r][c] = '#'; // mark visited on path
    dfs(b, R, C, r + 1, c, node, out, cnt);
    dfs(b, R, C, r - 1, c, node, out, cnt);
    dfs(b, R, C, r, c + 1, node, out, cnt);
    dfs(b, R, C, r, c - 1, node, out, cnt);
    b[r][c] = ch; // restore board cell
}`,
    },
    {
      title: 'Way 2: Search Each Word Individually via DFS (Easiest)',
      complexity: 'Time O(W · M · N · 4^L) · Space O(L)',
      code: `#include <stdbool.h>

static bool dfsWord(char** b, int R, int C, int r, int c, const char* w, int i) {
    if (w[i] == '\\0') return true;  // early return once base or match condition is met
    if (r < 0 || c < 0 || r >= R || c >= C || b[r][c] != w[i]) return false;
    char saved = b[r][c];
    b[r][c] = '#'; // temporarily mark cell used
    bool ok = dfsWord(b, R, C, r + 1, c, w, i + 1) ||
              dfsWord(b, R, C, r - 1, c, w, i + 1) ||
              dfsWord(b, R, C, r, c + 1, w, i + 1) ||
              dfsWord(b, R, C, r, c - 1, w, i + 1);
    b[r][c] = saved;
    return ok;  // return final computed answer
}`,
    },
  ],

  // ================= HEAP / PRIORITY QUEUE (7) =================
  'kth-largest-element-in-a-stream': [
    {
      title: 'Way 1: Min-Heap of Size k (Optimal)',
      complexity: 'Time O(log k) per add · Space O(k)',
      code: `#include <stdlib.h>

typedef struct { int* h; int size; int k; } KthLargest;

static void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }  // swap two values in place

static void heapPush(KthLargest* obj, int v) {
    int i = obj->size++;
    obj->h[i] = v;
    while (i > 0 && obj->h[(i - 1) / 2] > obj->h[i]) { // bubble up smaller value
        swap(&obj->h[(i - 1) / 2], &obj->h[i]);
        i = (i - 1) / 2;
    }
}

static void heapPop(KthLargest* obj) {
    obj->h[0] = obj->h[--obj->size];
    int i = 0;
    while (2 * i + 1 < obj->size) {
        int s = 2 * i + 1;
        if (s + 1 < obj->size && obj->h[s + 1] < obj->h[s]) s++;
        if (obj->h[i] <= obj->h[s]) break;
        swap(&obj->h[i], &obj->h[s]);
        i = s;
    }
}

int kthLargestAdd(KthLargest* obj, int val) {
    heapPush(obj, val);
    if (obj->size > obj->k) heapPop(obj); // keep only top k largest values
    return obj->h[0];                     // root of min-heap is k-th largest
}`,
    },
    {
      title: 'Way 2: Keep Sorted Top-k Array (Easiest No-Heap)',
      complexity: 'Time O(k) per add · Space O(k)',
      code: `int insertTopK(int* top, int* size, int k, int val) {
    int pos = *size;
    while (pos > 0 && top[pos - 1] < val) { // shift smaller elements right
        if (pos < k) top[pos] = top[pos - 1];
        pos--;
    }
    if (pos < k) top[pos] = val; // insert val if it belongs in top k
    if (*size < k) (*size)++;
    return top[*size - 1]; // k-th largest sits at end
}`,
    },
  ],

  'last-stone-weight': [
    {
      title: 'Way 1: Repeatedly Find Two Heaviest Stones (Easiest)',
      complexity: 'Time O(n²) · Space O(1)',
      code: `int lastStoneWeight(int* stones, int n) {
    while (1) {  // repeat step until stopping condition is met
        int i1 = -1, i2 = -1;
        for (int i = 0; i < n; i++) {
            if (stones[i] == 0) continue;
            if (i1 == -1 || stones[i] > stones[i1]) { i2 = i1; i1 = i; }
            else if (i2 == -1 || stones[i] > stones[i2]) { i2 = i; }
        }
        if (i2 == -1) return i1 == -1 ? 0 : stones[i1]; // 0 or 1 stone left
        stones[i1] -= stones[i2]; // smash two heaviest together
        stones[i2] = 0;
    }
}`,
    },
    {
      title: 'Way 2: Max-Heap Array (Optimal O(n log n))',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `static void siftDown(int* h, int n, int i) {
    while (2 * i + 1 < n) {  // repeat step until stopping condition is met
        int c = 2 * i + 1;
        if (c + 1 < n && h[c + 1] > h[c]) c++;
        if (h[i] >= h[c]) break;
        int t = h[i]; h[i] = h[c]; h[c] = t;
        i = c;
    }
}

int lastStoneWeight(int* stones, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(stones, n, i); // O(n) heapify
    while (n > 1) {
        int y = stones[0]; stones[0] = stones[--n]; siftDown(stones, n, 0);
        int x = stones[0]; stones[0] = stones[--n]; siftDown(stones, n, 0);
        if (y > x) { // push leftover fragment back onto max-heap
            stones[n++] = y - x;
            for (int i = n - 1; i > 0 && stones[(i - 1) / 2] < stones[i]; i = (i - 1) / 2) {
                int t = stones[i]; stones[i] = stones[(i - 1) / 2]; stones[(i - 1) / 2] = t;
            }
        }
    }
    return n == 1 ? stones[0] : 0;  // return final computed answer
}`,
    },
  ],

  'k-closest-points-to-origin': [
    {
      title: 'Way 1: Sort by Squared Distance (Easiest)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int x, y, dist; } Pt;

static int cmpPt(const void* a, const void* b) {
    return ((const Pt*)a)->dist - ((const Pt*)b)->dist; // closer origin first
}

int** kClosest(int** points, int n, int* colSize, int k, int* retSize, int** retCols) {
    Pt* arr = malloc(n * sizeof(Pt));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) {
        int x = points[i][0], y = points[i][1];
        arr[i] = (Pt){x, y, x * x + y * y}; // avoid sqrt since order is identical
    }
    qsort(arr, n, sizeof(Pt), cmpPt);  // sort elements so duplicates or bounds sit in order
    int** res = malloc(k * sizeof(int*));
    *retCols = malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) {
        res[i] = malloc(2 * sizeof(int));
        res[i][0] = arr[i].x; res[i][1] = arr[i].y;
        (*retCols)[i] = 2;
    }
    free(arr);
    *retSize = k;
    return res;
}`,
    },
    {
      title: 'Way 2: Quickselect Partition (Optimal O(n) Average)',
      complexity: 'Time O(n) avg · Space O(1)',
      code: `static int dist2(int* p) { return p[0] * p[0] + p[1] * p[1]; }

void quickselectK(int** pts, int l, int r, int k) {
    if (l >= r) return;  // early return once base or match condition is met
    int pivot = dist2(pts[(l + r) / 2]), i = l, j = r;
    while (i <= j) {
        while (dist2(pts[i]) < pivot) i++;
        while (dist2(pts[j]) > pivot) j--;
        if (i <= j) { int* t = pts[i]; pts[i++] = pts[j]; pts[j--] = t; }
    }
    if (k <= j) quickselectK(pts, l, j, k);     // k-th lies in left partition
    else if (k >= i) quickselectK(pts, i, r, k); // k-th lies in right partition
}`,
    },
  ],

  'kth-largest-element-in-an-array': [
    {
      title: 'Way 1: Sort Descending & Pick Index k-1 (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpDesc(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (y > x) - (y < x);  // return final computed answer
}

int findKthLargest(int* nums, int n, int k) {
    qsort(nums, n, sizeof(int), cmpDesc); // largest sits at index 0
    return nums[k - 1];                   // k-th largest is at k - 1
}`,
    },
    {
      title: 'Way 2: Counting Frequency Array (Optimal O(n + Range))',
      complexity: 'Time O(n + R) · Space O(R)',
      code: `#include <stdlib.h>

int findKthLargest(int* nums, int n, int k) {
    int mn = nums[0], mx = nums[0];
    for (int i = 1; i < n; i++) {  // scan through each element one step at a time
        if (nums[i] < mn) mn = nums[i];
        if (nums[i] > mx) mx = nums[i];
    }
    int* cnt = calloc(mx - mn + 1, sizeof(int));
    for (int i = 0; i < n; i++) cnt[nums[i] - mn]++; // count occurrences
    for (int v = mx - mn; v >= 0; v--) {
        k -= cnt[v];
        if (k <= 0) { free(cnt); return v + mn; } // found k-th largest value
    }
    free(cnt);  // free temporary heap memory to prevent leaks
    return -1;
}`,
    },
  ],

  'task-scheduler': [
    {
      title: 'Way 1: Greedy Idle Frame Formula (Optimal & Shortest)',
      complexity: 'Time O(n) · Space O(1)',
      code: `int leastInterval(char* tasks, int tasksSize, int n) {
    int freq[26] = {0}, maxF = 0, maxCount = 0;
    for (int i = 0; i < tasksSize; i++) {
        int f = ++freq[tasks[i] - 'A'];
        if (f > maxF) maxF = f; // highest frequency of any single task
    }
    for (int i = 0; i < 26; i++) {
        if (freq[i] == maxF) maxCount++; // number of tasks tied at maxF
    }
    int slots = (maxF - 1) * (n + 1) + maxCount;
    return slots > tasksSize ? slots : tasksSize; // extra tasks fill idle gaps
}`,
    },
    {
      title: 'Way 2: Round-by-Round Cooldown Simulation (Easiest Logic)',
      complexity: 'Time O(n · 26) · Space O(1)',
      code: `#include <stdlib.h>

static int cmpDesc(const void* a, const void* b) { return *(const int*)b - *(const int*)a; }

int leastInterval(char* tasks, int tasksSize, int n) {
    int freq[26] = {0};  // initialize counts or DP table with starting zeros
    for (int i = 0; i < tasksSize; i++) freq[tasks[i] - 'A']++;
    int time = 0;
    while (1) {
        qsort(freq, 26, sizeof(int), cmpDesc); // pick highest-remaining tasks first
        if (freq[0] == 0) break;
        int cycle = n + 1;
        for (int i = 0; i < 26 && cycle > 0 && freq[i] > 0; i++) {
            freq[i]--; time++; cycle--;
        }
        qsort(freq, 26, sizeof(int), cmpDesc);
        if (freq[0] > 0) time += cycle; // add remaining idle ticks if work remains
    }
    return time;  // return final computed answer
}`,
    },
  ],

  'design-twitter': [
    {
      title: 'Way 1: Global Tweet Log + Follow Matrix (Easiest)',
      complexity: 'Time O(T) newsFeed · Space O(U² + T)',
      code: `#include <stdbool.h>
#include <stdlib.h>

typedef struct { int userId; int tweetId; } Tweet;
typedef struct {
    bool follows[505][505];
    Tweet log[10005];
    int count;
} Twitter;

void twitterPostTweet(Twitter* obj, int userId, int tweetId) {
    obj->log[obj->count++] = (Tweet){userId, tweetId}; // newest tweet at end
}

void twitterFollow(Twitter* obj, int follower, int followee) {
    obj->follows[follower][followee] = true;
}

void twitterUnfollow(Twitter* obj, int follower, int followee) {
    obj->follows[follower][followee] = false;
}

int* twitterGetNewsFeed(Twitter* obj, int userId, int* retSize) {
    int* feed = malloc(10 * sizeof(int));  // allocate dynamic array storage on the heap
    int n = 0;
    for (int i = obj->count - 1; i >= 0 && n < 10; i--) { // walk newest -> oldest
        int author = obj->log[i].userId;
        if (author == userId || obj->follows[userId][author]) {
            feed[n++] = obj->log[i].tweetId;
        }
    }
    *retSize = n;
    return feed;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Per-User Linked Tweets + K-Way Merge Idea',
      complexity: 'Time O(F) per step · Space O(U + T)',
      code: `#include <stdlib.h>

typedef struct TNode { int id, time; struct TNode* next; } TNode;

static void pushTweet(TNode** head, int tweetId, int timestamp) {
    TNode* node = malloc(sizeof(TNode));  // allocate new tweet node on the heap
    node->id = tweetId;                  // store tweet id and timestamp
    node->time = timestamp;
    node->next = *head; // prepend so newest tweet is always head
    *head = node;
}`,
    },
  ],

  'find-median-from-data-stream': [
    {
      title: 'Way 1: Two Heaps (Max-Heap Left + Min-Heap Right) (Optimal)',
      complexity: 'Time O(log n) add, O(1) find · Space O(n)',
      code: `#include <stdlib.h>

typedef struct { int *lo, *hi; int loSz, hiSz; } MedianFinder;

static void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }  // swap two values in place

static void pushHeap(int* h, int* sz, int val, int isMax) {
    int i = (*sz)++; h[i] = val;
    while (i > 0) {  // repeat step until stopping condition is met
        int p = (i - 1) / 2;
        if ((isMax && h[p] >= h[i]) || (!isMax && h[p] <= h[i])) break;
        swap(&h[p], &h[i]); i = p;
    }
}

static int popHeap(int* h, int* sz, int isMax) {
    int top = h[0]; h[0] = h[--(*sz)];
    int i = 0;
    while (2 * i + 1 < *sz) {
        int c = 2 * i + 1;
        if (c + 1 < *sz && ((isMax && h[c + 1] > h[c]) || (!isMax && h[c + 1] < h[c]))) c++;
        if ((isMax && h[i] >= h[c]) || (!isMax && h[i] <= h[c])) break;
        swap(&h[i], &h[c]); i = c;
    }
    return top;
}

void medianFinderAddNum(MedianFinder* obj, int num) {
    pushHeap(obj->lo, &obj->loSz, num, 1);                      // push to max-heap
    pushHeap(obj->hi, &obj->hiSz, popHeap(obj->lo, &obj->loSz, 1), 0); // balance order
    if (obj->hiSz > obj->loSz) pushHeap(obj->lo, &obj->loSz, popHeap(obj->hi, &obj->hiSz, 0), 1);
}`,
    },
    {
      title: 'Way 2: Insertion-Sorted Array (Easiest)',
      complexity: 'Time O(n) add, O(1) find · Space O(n)',
      code: `void addSorted(int* arr, int* n, int num) {
    int i = *n;
    while (i > 0 && arr[i - 1] > num) { // shift larger items right
        arr[i] = arr[i - 1];
        i--;
    }
    arr[i] = num;
    (*n)++;
}

double medianFromSorted(const int* arr, int n) {
    if (n % 2 == 1) return arr[n / 2]; // exact middle
    return (arr[n / 2 - 1] + arr[n / 2]) / 2.0;  // return final computed answer
}`,
    },
  ],

  // ================= BACKTRACKING (9) =================
  'subsets': [
    {
      title: 'Way 1: Backtracking Include / Skip (Optimal & Easiest)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static void dfs(int* nums, int n, int start, int* path, int pLen,
                int** res, int* cols, int* cnt) {
    res[*cnt] = malloc(pLen * sizeof(int));  // allocate dynamic array storage on the heap
    memcpy(res[*cnt], path, pLen * sizeof(int)); // snapshot current subset
    cols[(*cnt)++] = pLen;
    for (int i = start; i < n; i++) {
        path[pLen] = nums[i]; // choose nums[i]
        dfs(nums, n, i + 1, path, pLen + 1, res, cols, cnt);
    }
}`,
    },
    {
      title: 'Way 2: Bitmask Loop 0 .. (2^n - 1) (No Recursion)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <stdlib.h>

int** subsets(int* nums, int n, int* retSize, int** retCols) {
    int total = 1 << n;
    int** res = malloc(total * sizeof(int*));  // allocate dynamic array storage on the heap
    *retCols = malloc(total * sizeof(int));
    for (int mask = 0; mask < total; mask++) {  // scan through each element one step at a time
        res[mask] = malloc(n * sizeof(int));
        int sz = 0;
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) res[mask][sz++] = nums[i]; // bit i selected
        }
        (*retCols)[mask] = sz;
    }
    *retSize = total;
    return res;  // return final computed answer
}`,
    },
  ],

  'combination-sum': [
    {
      title: 'Way 1: Backtracking Allowing Reuse of Current Index (Optimal)',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `#include <stdlib.h>
#include <string.h>

static void dfs(int* cands, int n, int i, int rem, int* path, int pLen,
                int** res, int* cols, int* cnt) {
    if (rem == 0) {
        res[*cnt] = malloc(pLen * sizeof(int));
        memcpy(res[*cnt], path, pLen * sizeof(int)); // found valid combination
        cols[(*cnt)++] = pLen;
        return;
    }
    if (rem < 0 || i >= n) return;  // early return once base or match condition is met
    path[pLen] = cands[i];
    dfs(cands, n, i, rem - cands[i], path, pLen + 1, res, cols, cnt); // stay at i to reuse
    dfs(cands, n, i + 1, rem, path, pLen, res, cols, cnt);            // skip to next i
}`,
    },
    {
      title: 'Way 2: Sorted Pruning Loop Backtracking',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `static void dfsLoop(int* cands, int n, int start, int rem, int* path, int pLen,
                    int** res, int* cols, int* cnt) {
    if (rem == 0) { cols[*cnt] = pLen; /* record copy of path */ (*cnt)++; return; }
    for (int i = start; i < n; i++) {  // scan through each element one step at a time
        if (cands[i] > rem) break; // sorted candidates allow early prune
        path[pLen] = cands[i];
        dfsLoop(cands, n, i, rem - cands[i], path, pLen + 1, res, cols, cnt);
    }
}`,
    },
  ],

  'permutations': [
    {
      title: 'Way 1: Swap-In-Place Backtracking (Optimal Space)',
      complexity: 'Time O(n · n!) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }  // swap two values in place

static void dfs(int* nums, int n, int idx, int** res, int* cnt) {
    if (idx == n) {
        res[*cnt] = malloc(n * sizeof(int));
        memcpy(res[(*cnt)++], nums, n * sizeof(int)); // save full permutation
        return;
    }
    for (int i = idx; i < n; i++) {
        swap(&nums[idx], &nums[i]);     // place nums[i] at position idx
        dfs(nums, n, idx + 1, res, cnt);
        swap(&nums[idx], &nums[i]);     // backtrack swap
    }
}`,
    },
    {
      title: 'Way 2: Used Boolean Array Backtracking (Easiest)',
      complexity: 'Time O(n · n!) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static void dfsUsed(int* nums, int n, bool* used, int* path, int pLen, int** res, int* cnt) {
    if (pLen == n) {
        res[*cnt] = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
        memcpy(res[(*cnt)++], path, n * sizeof(int));
        return;
    }
    for (int i = 0; i < n; i++) {  // scan through each element one step at a time
        if (used[i]) continue; // skip already chosen item
        used[i] = true; path[pLen] = nums[i];
        dfsUsed(nums, n, used, path, pLen + 1, res, cnt);
        used[i] = false; // unmark on backtrack
    }
}`,
    },
  ],

  'subsets-ii': [
    {
      title: 'Way 1: Sort + Skip Same-Depth Duplicates (Optimal)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static void dfs(int* nums, int n, int start, int* path, int pLen,
                int** res, int* cols, int* cnt) {
    res[*cnt] = malloc(pLen * sizeof(int));  // allocate dynamic array storage on the heap
    memcpy(res[*cnt], path, pLen * sizeof(int));
    cols[(*cnt)++] = pLen;
    for (int i = start; i < n; i++) {  // scan through each element one step at a time
        if (i > start && nums[i] == nums[i - 1]) continue; // skip duplicate sibling
        path[pLen] = nums[i];
        dfs(nums, n, i + 1, path, pLen + 1, res, cols, cnt);
    }
}`,
    },
    {
      title: 'Way 2: Jump Past Entire Duplicate Run in Include/Skip',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `static void dfsJump(int* nums, int n, int i, int* path, int pLen,
                    int** res, int* cols, int* cnt) {
    if (i == n) { cols[(*cnt)++] = pLen; return; } // save subset length at leaf
    path[pLen] = nums[i];
    dfsJump(nums, n, i + 1, path, pLen + 1, res, cols, cnt); // branch 1: include nums[i]
    while (i + 1 < n && nums[i] == nums[i + 1]) i++;       // branch 2: skip all equal values
    dfsJump(nums, n, i + 1, path, pLen, res, cols, cnt);
}`,
    },
  ],

  'combination-sum-ii': [
    {
      title: 'Way 1: Sort + Skip Sibling Duplicates + Prune (Optimal)',
      complexity: 'Time O(2^n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static void dfs(int* cands, int n, int start, int rem, int* path, int pLen,
                int** res, int* cols, int* cnt) {
    if (rem == 0) {
        res[*cnt] = malloc(pLen * sizeof(int));  // allocate dynamic array storage on the heap
        memcpy(res[*cnt], path, pLen * sizeof(int));
        cols[(*cnt)++] = pLen;
        return;
    }
    for (int i = start; i < n; i++) {  // scan through each element one step at a time
        if (i > start && cands[i] == cands[i - 1]) continue; // avoid duplicate combos
        if (cands[i] > rem) break;                           // sorted pruning
        path[pLen] = cands[i];
        dfs(cands, n, i + 1, rem - cands[i], path, pLen + 1, res, cols, cnt);
    }
}`,
    },
    {
      title: 'Way 2: Frequency-Bucket Backtracking (Alternative)',
      complexity: 'Time O(2^n) · Space O(n)',
      code: `static void dfsFreq(int* uniq, int* maxCnt, int uLen, int idx, int rem,
                    int* path, int pLen, int* outCount) {
    if (rem == 0) { (*outCount)++; return; }
    if (idx == uLen || rem < 0) return;  // early return once base or match condition is met
    dfsFreq(uniq, maxCnt, uLen, idx + 1, rem, path, pLen, outCount); // take 0 copies
    for (int k = 1; k <= maxCnt[idx] && k * uniq[idx] <= rem; k++) {
        path[pLen++] = uniq[idx]; // take k copies of unique value
        dfsFreq(uniq, maxCnt, uLen, idx + 1, rem - k * uniq[idx], path, pLen, outCount);
    }
}`,
    },
  ],

  'word-search': [
    {
      title: 'Way 1: In-Place Board Marking DFS (Optimal)',
      complexity: 'Time O(M · N · 4^L) · Space O(L)',
      code: `#include <stdbool.h>

static bool dfs(char** b, int R, int C, int r, int c, const char* w, int i) {
    if (w[i] == '\\0') return true; // matched entire word
    if (r < 0 || c < 0 || r >= R || c >= C || b[r][c] != w[i]) return false;
    char tmp = b[r][c];
    b[r][c] = '#'; // mark visited so cell is not reused in same path
    bool ok = dfs(b, R, C, r + 1, c, w, i + 1) ||
              dfs(b, R, C, r - 1, c, w, i + 1) ||
              dfs(b, R, C, r, c + 1, w, i + 1) ||
              dfs(b, R, C, r, c - 1, w, i + 1);
    b[r][c] = tmp; // restore original character
    return ok;  // return final computed answer
}

bool exist(char** board, int R, int* colSize, const char* word) {
    int C = colSize[0];
    for (int r = 0; r < R; r++)
        for (int c = 0; c < C; c++)
            if (dfs(board, R, C, r, c, word, 0)) return true;
    return false;
}`,
    },
    {
      title: 'Way 2: Separate Visited Matrix (No Board Mutation)',
      complexity: 'Time O(M · N · 4^L) · Space O(M · N)',
      code: `#include <stdbool.h>

static bool dfsVis(char** b, bool vis[6][6], int R, int C, int r, int c, const char* w, int i) {
    if (w[i] == '\\0') return true;  // early return once base or match condition is met
    if (r < 0 || c < 0 || r >= R || c >= C || vis[r][c] || b[r][c] != w[i]) return false;
    vis[r][c] = true; // mark cell visited without altering board
    bool ok = dfsVis(b, vis, R, C, r + 1, c, w, i + 1) ||
              dfsVis(b, vis, R, C, r - 1, c, w, i + 1) ||
              dfsVis(b, vis, R, C, r, c + 1, w, i + 1) ||
              dfsVis(b, vis, R, C, r, c - 1, w, i + 1);
    vis[r][c] = false;
    return ok;  // return final computed answer
}`,
    },
  ],

  'palindrome-partitioning': [
    {
      title: 'Way 1: Backtracking With Two-Pointer Palindrome Check (Easiest)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static bool isPal(const char* s, int l, int r) {
    while (l < r) if (s[l++] != s[r--]) return false;  // advance left pointer inward
    return true;  // all checks passed — return true
}

static void dfs(const char* s, int n, int start, char* path[], int pLen,
                char*** res[], int* cols, int* cnt) {
    if (start == n) {
        res[*cnt] = malloc(pLen * sizeof(char*));  // allocate dynamic array storage on the heap
        for (int i = 0; i < pLen; i++) res[*cnt][i] = strdup(path[i]);
        cols[(*cnt)++] = pLen;
        return;
    }
    for (int end = start; end < n; end++) {
        if (!isPal(s, start, end)) continue; // only cut palindromic prefixes
        int len = end - start + 1;
        path[pLen] = malloc(len + 1);
        memcpy(path[pLen], s + start, len); path[pLen][len] = '\\0';
        dfs(s, n, end + 1, path, pLen + 1, res, cols, cnt);
        free(path[pLen]);
    }
}`,
    },
    {
      title: 'Way 2: Precomputed DP Palindrome Table (Fast Lookup)',
      complexity: 'Time O(n · 2^n) · Space O(n²)',
      code: `#include <stdbool.h>
#include <string.h>

void precomputePal(const char* s, int n, bool pal[16][16]) {
    for (int r = 0; r < n; r++) {  // loop through each row or index in sequence
        for (int l = r; l >= 0; l--) {  // scan through each element one step at a time
            // s[l..r] is palindrome iff ends match and inner substring is palindrome
            pal[l][r] = (s[l] == s[r]) && (r - l <= 2 || pal[l + 1][r - 1]);
        }
    }
}`,
    },
  ],

  'letter-combinations-of-a-phone-number': [
    {
      title: 'Way 1: Recursive Digit-by-Digit Backtracking (Optimal)',
      complexity: 'Time O(4^n · n) · Space O(n)',
      code: `#include <stdlib.h>
#include <string.h>

static const char* MAP[10] = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

static void dfs(const char* digits, int i, char* buf, char** res, int* cnt) {
    if (digits[i] == '\\0') {
        buf[i] = '\\0';
        res[(*cnt)++] = strdup(buf); // completed full phone string
        return;
    }
    const char* letters = MAP[digits[i] - '0'];
    for (int k = 0; letters[k]; k++) {
        buf[i] = letters[k]; // choose letter for digit i
        dfs(digits, i + 1, buf, res, cnt);
    }
}

char** letterCombinations(const char* digits, int* returnSize) {
    *returnSize = 0;
    if (!digits[0]) return NULL;  // early return once base or match condition is met
    char** res = malloc(256 * sizeof(char*));
    char buf[8];
    dfs(digits, 0, buf, res, returnSize);  // recursively explore next branch or subproblem
    return res;
}`,
    },
    {
      title: 'Way 2: Iterative Expansion Loops (No Recursion)',
      complexity: 'Time O(4^n · n) · Space O(4^n)',
      code: `#include <stdlib.h>
#include <string.h>

char** letterCombinations(const char* digits, int* returnSize) {
    if (!digits[0]) { *returnSize = 0; return NULL; }
    const char* map[10] = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"}; // digit->letters
    char** res = malloc(256 * sizeof(char*));
    res[0] = strdup("");
    int count = 1;
    for (int d = 0; digits[d]; d++) {
        const char* chars = map[digits[d] - '0']; // expand each existing prefix by one digit
        char** next = malloc(256 * sizeof(char*));
        int nextCnt = 0;
        for (int i = 0; i < count; i++) {  // scan through each element one step at a time
            for (int k = 0; chars[k]; k++) {
                int len = strlen(res[i]);
                next[nextCnt] = malloc(len + 2);  // allocate dynamic array storage on the heap
                memcpy(next[nextCnt], res[i], len);
                next[nextCnt][len] = chars[k]; next[nextCnt][len + 1] = '\\0';
                nextCnt++;
            }
            free(res[i]);
        }
        free(res);
        res = next; count = nextCnt;
    }
    *returnSize = count;
    return res;
}`,
    },
  ],

  'n-queens': [
    {
      title: 'Way 1: Row-by-Row Backtracking With Col/Diag Flags (Optimal)',
      complexity: 'Time O(n!) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static void dfs(int r, int n, bool* col, bool* diag1, bool* diag2,
                char** board, char*** res, int* cnt) {
    if (r == n) {
        res[*cnt] = malloc(n * sizeof(char*));  // allocate dynamic array storage on the heap
        for (int i = 0; i < n; i++) res[*cnt][i] = strdup(board[i]); // save solved board
        (*cnt)++;
        return;
    }
    for (int c = 0; c < n; c++) {
        int d1 = r - c + n, d2 = r + c; // main & anti-diagonal indices
        if (col[c] || diag1[d1] || diag2[d2]) continue;
        col[c] = diag1[d1] = diag2[d2] = true; board[r][c] = 'Q';
        dfs(r + 1, n, col, diag1, diag2, board, res, cnt);
        col[c] = diag1[d1] = diag2[d2] = false; board[r][c] = '.'; // undo
    }
}`,
    },
    {
      title: 'Way 2: Direct Queen-Position Safety Check (Easiest)',
      complexity: 'Time O(n! · n) · Space O(n)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static bool isSafe(const int* queenCol, int row, int col) {
    for (int r = 0; r < row; r++) {  // loop through each row or index in sequence
        // Same column or equal row/col delta (diagonal attack)
        if (queenCol[r] == col || abs(queenCol[r] - col) == row - r) return false;
    }
    return true;  // all checks passed — return true
}`,
    },
  ],

  // ================= GRAPHS (13) =================
  'number-of-islands': [
    {
      title: 'Way 1: Flood-Fill DFS Sinking Land (Optimal & Easiest)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `static void sink(char** grid, int R, int C, int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] != '1') return;
    grid[r][c] = '0'; // mark land visited by turning it to water
    sink(grid, R, C, r + 1, c);
    sink(grid, R, C, r - 1, c);
    sink(grid, R, C, r, c + 1);
    sink(grid, R, C, r, c - 1);
}

int numIslands(char** grid, int R, int* colSize) {
    int C = colSize[0], count = 0;
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == '1') {
                count++;          // found a new island
                sink(grid, R, C, r, c);
            }
        }
    }
    return count;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Iterative BFS Queue (No Stack Overflow)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdlib.h>

int numIslands(char** grid, int R, int* colSize) {
    int C = colSize[0], count = 0;
    int (*q)[2] = malloc(R * C * sizeof(int[2]));  // allocate dynamic array storage on the heap
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (grid[r][c] != '1') continue;
            count++; grid[r][c] = '0';
            int head = 0, tail = 0;
            q[tail][0] = r; q[tail][1] = c; tail++;
            while (head < tail) {  // process remaining nodes while queue is non-empty
                int cr = q[head][0], cc = q[head][1]; head++;
                for (int d = 0; d < 4; d++) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == '1') {
                        grid[nr][nc] = '0'; // mark visited on enqueue
                        q[tail][0] = nr; q[tail][1] = nc; tail++;
                    }
                }
            }
        }
    }
    free(q);
    return count;
}`,
    },
  ],

  'max-area-of-island': [
    {
      title: 'Way 1: Flood-Fill DFS Returning Area (Optimal & Easiest)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `static int areaDFS(int** g, int R, int C, int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) return 0;
    g[r][c] = 0; // sink visited land cell
    return 1 + areaDFS(g, R, C, r + 1, c) + areaDFS(g, R, C, r - 1, c) +
               areaDFS(g, R, C, r, c + 1) + areaDFS(g, R, C, r, c - 1);
}

int maxAreaOfIsland(int** grid, int R, int* colSize) {
    int C = colSize[0], best = 0;
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 1) {
                int a = areaDFS(grid, R, C, r, c);
                if (a > best) best = a; // track largest island area
            }
        }
    }
    return best;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Iterative BFS Flood Fill',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdlib.h>

int maxAreaOfIsland(int** grid, int R, int* colSize) {
    int C = colSize[0], best = 0;
    int (*q)[2] = malloc(R * C * sizeof(int[2]));  // allocate dynamic array storage on the heap
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int r = 0; r < R; r++) {
        for (int c = 0; c < C; c++) {
            if (grid[r][c] != 1) continue;
            int head = 0, tail = 0, area = 0;
            grid[r][c] = 0; q[tail][0] = r; q[tail][1] = c; tail++; // start BFS at land cell
            while (head < tail) {
                int cr = q[head][0], cc = q[head][1]; head++; area++;
                for (int d = 0; d < 4; d++) {
                    int nr = cr + dr[d], nc = cc + dc[d];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 0; q[tail][0] = nr; q[tail][1] = nc; tail++; // sink neighbor
                    }
                }
            }
            if (area > best) best = area; // update max area
        }
    }
    free(q);
    return best;
}`,
    },
  ],

  'clone-graph': [
    {
      title: 'Way 1: Recursive DFS With Clone Map Array (Optimal & Easiest)',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `#include <stdlib.h>

static struct Node* dfs(struct Node* node, struct Node* clones[105]) {
    if (!node) return NULL;
    if (clones[node->val]) return clones[node->val]; // reuse already-cloned node
    struct Node* copy = malloc(sizeof(struct Node));
    copy->val = node->val;
    copy->numNeighbors = node->numNeighbors;
    copy->neighbors = malloc(node->numNeighbors * sizeof(struct Node*));
    clones[node->val] = copy; // store before recursing to handle cycles
    for (int i = 0; i < node->numNeighbors; i++) {
        copy->neighbors[i] = dfs(node->neighbors[i], clones);
    }
    return copy;  // return final computed answer
}

struct Node* cloneGraph(struct Node* s) {
    struct Node* clones[105] = {NULL};
    return dfs(s, clones);  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Iterative BFS Graph Clone',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `#include <stdlib.h>

struct Node* cloneGraph(struct Node* s) {
    if (!s) return NULL;  // base case: stop early when input or node is empty
    struct Node* clones[105] = {NULL};
    struct Node* q[105];
    int head = 0, tail = 0;
    clones[s->val] = malloc(sizeof(struct Node));  // allocate dynamic array storage on the heap
    clones[s->val]->val = s->val;
    q[tail++] = s;
    while (head < tail) {  // process remaining nodes while queue is non-empty
        struct Node* cur = q[head++];
        struct Node* c = clones[cur->val];
        c->numNeighbors = cur->numNeighbors;
        c->neighbors = malloc(c->numNeighbors * sizeof(struct Node*));
        for (int i = 0; i < cur->numNeighbors; i++) {
            struct Node* nei = cur->neighbors[i];
            if (!clones[nei->val]) { // allocate neighbor clone on first discovery
                clones[nei->val] = malloc(sizeof(struct Node));
                clones[nei->val]->val = nei->val;
                q[tail++] = nei;
            }
            c->neighbors[i] = clones[nei->val];
        }
    }
    return clones[s->val];
}`,
    },
  ],

  'walls-and-gates': [
    {
      title: 'Way 1: Multi-Source BFS From All Gates (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <limits.h>
#include <stdlib.h>

void wallsAndGates(int** rooms, int R, int* colSize) {
    int C = colSize[0];
    int (*q)[2] = malloc(R * C * sizeof(int[2]));  // allocate dynamic array storage on the heap
    int head = 0, tail = 0;
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (rooms[r][c] == 0) { q[tail][0] = r; q[tail][1] = c; tail++; } // enqueue gates
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (head < tail) {
        int r = q[head][0], c = q[head][1]; head++;
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && rooms[nr][nc] == INT_MAX) {
                rooms[nr][nc] = rooms[r][c] + 1; // first gate to reach sets min distance
                q[tail][0] = nr; q[tail][1] = nc; tail++;
            }
        }
    }
    free(q);
}`,
    },
    {
      title: 'Way 2: DFS From Each Gate Pruning Worse Distances (Easiest)',
      complexity: 'Time O(G · R · C) · Space O(R · C)',
      code: `static void dfsGate(int** rooms, int R, int C, int r, int c, int dist) {
    if (r < 0 || c < 0 || r >= R || c >= C || rooms[r][c] < dist) return; // wall or shorter path exists
    rooms[r][c] = dist; // update with strictly shorter distance
    // Spread distance + 1 to all 4 neighboring rooms
    dfsGate(rooms, R, C, r + 1, c, dist + 1);
    dfsGate(rooms, R, C, r - 1, c, dist + 1);
    dfsGate(rooms, R, C, r, c + 1, dist + 1);
    dfsGate(rooms, R, C, r, c - 1, dist + 1);
}`,
    },
  ],

  'rotting-oranges': [
    {
      title: 'Way 1: Multi-Source BFS Minute-by-Minute (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `int orangesRotting(int** grid, int R, int* colSize) {
    int C = colSize[0], fresh = 0, mins = 0;
    int q[105][2], head = 0, tail = 0;
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) { q[tail][0] = r; q[tail][1] = c; tail++; }
            else if (grid[r][c] == 1) fresh++;
        }
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (head < tail && fresh > 0) {
        int sz = tail - head; // process one full minute wave
        for (int i = 0; i < sz; i++) {
            int r = q[head][0], c = q[head][1]; head++;
            for (int d = 0; d < 4; d++) {  // scan through each element one step at a time
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; fresh--;
                    q[tail][0] = nr; q[tail][1] = nc; tail++;
                }
            }
        }
        mins++;
    }
    return fresh == 0 ? mins : -1;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Iterative Simulation Marking Next Wave (Easiest)',
      complexity: 'Time O((R · C)²) · Space O(1)',
      code: `int orangesRotting(int** grid, int R, int* colSize) {
    int C = colSize[0], mins = 0, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (1) {  // repeat step until stopping condition is met
        int changed = 0;
        for (int r = 0; r < R; r++)  // loop through each row or index in sequence
            for (int c = 0; c < C; c++)
                if (grid[r][c] == 2 + mins) // newly rotted on minute = mins
                    for (int d = 0; d < 4; d++) {
                        int nr = r + dr[d], nc = c + dc[d];
                        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                            grid[nr][nc] = 3 + mins; changed = 1;
                        }
                    }
        if (!changed) break;
        mins++;
    }
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (grid[r][c] == 1) return -1;
    return mins;  // return final computed answer
}`,
    },
  ],

  'pacific-atlantic-water-flow': [
    {
      title: 'Way 1: Reverse Uphill DFS From Both Oceans (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static void dfs(int** h, int R, int C, int r, int c, int prevH, bool vis[200][200]) {
    if (r < 0 || c < 0 || r >= R || c >= C || vis[r][c] || h[r][c] < prevH) return;
    vis[r][c] = true; // water can flow downhill from here to ocean
    dfs(h, R, C, r + 1, c, h[r][c], vis);
    dfs(h, R, C, r - 1, c, h[r][c], vis);  // recursively explore next branch or subproblem
    dfs(h, R, C, r, c + 1, h[r][c], vis);
    dfs(h, R, C, r, c - 1, h[r][c], vis);  // recursively explore next branch or subproblem
}

int** pacificAtlantic(int** h, int R, int* colSize, int* retSize, int** retCols) {
    int C = colSize[0];
    static bool pac[200][200], atl[200][200];
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) pac[r][c] = atl[r][c] = false;
    for (int r = 0; r < R; r++) { dfs(h, R, C, r, 0, h[r][0], pac); dfs(h, R, C, r, C - 1, h[r][C - 1], atl); }
    for (int c = 0; c < C; c++) { dfs(h, R, C, 0, c, h[0][c], pac); dfs(h, R, C, R - 1, c, h[R - 1][c], atl); }
    int** res = malloc(R * C * sizeof(int*)); *retCols = malloc(R * C * sizeof(int));
    int cnt = 0;
    for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
        if (pac[r][c] && atl[r][c]) {
            res[cnt] = malloc(2 * sizeof(int)); res[cnt][0] = r; res[cnt][1] = c; (*retCols)[cnt++] = 2;
        }
    }
    *retSize = cnt;
    return res;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Uphill BFS From Ocean Borders',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdbool.h>

void bfsOcean(int** h, int R, int C, bool vis[200][200], int q[][2], int tail) {
    int head = 0, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (head < tail) {  // process remaining nodes while queue is non-empty
        int r = q[head][0], c = q[head][1]; head++;
        for (int d = 0; d < 4; d++) {  // scan through each element one step at a time
            int nr = r + dr[d], nc = c + dc[d];
            // Reverse direction: neighbor must be >= current cell height
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && !vis[nr][nc] && h[nr][nc] >= h[r][c]) {
                vis[nr][nc] = true; q[tail][0] = nr; q[tail][1] = nc; tail++;
            }
        }
    }
}`,
    },
  ],

  'surrounded-regions': [
    {
      title: 'Way 1: Border DFS Safe Marking + Final Flip (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `static void markSafe(char** b, int R, int C, int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || b[r][c] != 'O') return;
    b[r][c] = 'T'; // temporarily mark border-connected 'O' as safe
    markSafe(b, R, C, r + 1, c); markSafe(b, R, C, r - 1, c);
    markSafe(b, R, C, r, c + 1); markSafe(b, R, C, r, c - 1);
}

void solve(char** board, int R, int* colSize) {
    int C = colSize[0];
    for (int r = 0; r < R; r++) { markSafe(board, R, C, r, 0); markSafe(board, R, C, r, C - 1); }
    for (int c = 0; c < C; c++) { markSafe(board, R, C, 0, c); markSafe(board, R, C, R - 1, c); }
    for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
        for (int c = 0; c < C; c++) {
            if (board[r][c] == 'O') board[r][c] = 'X';      // captured region
            else if (board[r][c] == 'T') board[r][c] = 'O'; // restore safe border region
        }
    }
}`,
    },
    {
      title: 'Way 2: Border BFS Safe Marking',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <stdlib.h>

void markSafeBFS(char** b, int R, int C, int sr, int sc) {
    if (b[sr][sc] != 'O') return;  // early return once base or match condition is met
    int (*q)[2] = malloc(R * C * sizeof(int[2]));
    int head = 0, tail = 0, dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    b[sr][sc] = 'T'; q[tail][0] = sr; q[tail][1] = sc; tail++;
    while (head < tail) {  // process remaining nodes while queue is non-empty
        int r = q[head][0], c = q[head][1]; head++;
        for (int d = 0; d < 4; d++) {  // scan through each element one step at a time
            int nr = r + dr[d], nc = c + dc[d];
            if (nr >= 0 && nc >= 0 && nr < R && nc < C && b[nr][nc] == 'O') {
                b[nr][nc] = 'T'; q[tail][0] = nr; q[tail][1] = nc; tail++; // mark safe
            }
        }
    }
    free(q);
}`,
    },
  ],

  'course-schedule': [
    {
      title: 'Way 1: Kahn Topological Sort (In-Degree BFS) (Optimal)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <stdbool.h>
#include <stdlib.h>

bool canFinish(int n, int** prereq, int P, int* colSize) {
    int* indeg = calloc(n, sizeof(int));  // allocate dynamic array storage on the heap
    int* headAdj = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) headAdj[i] = -1;
    int *to = malloc((P + 1) * sizeof(int)), *nxt = malloc((P + 1) * sizeof(int));
    for (int i = 0; i < P; i++) {
        int course = prereq[i][0], pre = prereq[i][1];
        to[i] = course; nxt[i] = headAdj[pre]; headAdj[pre] = i; // pre -> course
        indeg[course]++;
    }
    int *q = malloc(n * sizeof(int)), h = 0, t = 0, done = 0;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) q[t++] = i; // ready courses
    while (h < t) {
        int u = q[h++]; done++;
        for (int e = headAdj[u]; e != -1; e = nxt[e]) {
            if (--indeg[to[e]] == 0) q[t++] = to[e]; // unlocked next course
        }
    }
    free(indeg); free(headAdj); free(to); free(nxt); free(q);
    return done == n;
}`,
    },
    {
      title: 'Way 2: 3-Color DFS Cycle Detection (0=New, 1=Visiting, 2=Done)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <stdbool.h>

static bool hasCycle(int u, int* state, int* headAdj, int* to, int* nxt) {
    if (state[u] == 1) return true;  // back-edge to active path -> cycle
    if (state[u] == 2) return false; // already verified acyclic
    state[u] = 1;
    for (int e = headAdj[u]; e != -1; e = nxt[e]) {
        if (hasCycle(to[e], state, headAdj, to, nxt)) return true;
    }
    state[u] = 2; // mark fully cleared
    return false;
}`,
    },
  ],

  'course-schedule-ii': [
    {
      title: 'Way 1: Kahn Topological Order Queue (Optimal)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <stdlib.h>

int* findOrder(int n, int** prereq, int P, int* colSize, int* retSize) {
    int* indeg = calloc(n, sizeof(int));  // allocate dynamic array storage on the heap
    int* headAdj = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) headAdj[i] = -1;
    int *to = malloc((P + 1) * sizeof(int)), *nxt = malloc((P + 1) * sizeof(int));
    for (int i = 0; i < P; i++) {  // scan through each element one step at a time
        int course = prereq[i][0], pre = prereq[i][1];
        to[i] = course; nxt[i] = headAdj[pre]; headAdj[pre] = i;
        indeg[course]++;
    }
    int* order = malloc(n * sizeof(int));
    int h = 0, t = 0;
    for (int i = 0; i < n; i++) if (indeg[i] == 0) order[t++] = i;
    while (h < t) {
        int u = order[h++];
        for (int e = headAdj[u]; e != -1; e = nxt[e]) {
            if (--indeg[to[e]] == 0) order[t++] = to[e]; // append directly into order
        }
    }
    free(indeg); free(headAdj); free(to); free(nxt);
    *retSize = (t == n) ? n : 0; // empty if cycle blocked some courses
    return order;
}`,
    },
    {
      title: 'Way 2: Repeatedly Pick Any Zero-InDegree Course (Easiest)',
      complexity: 'Time O(V² + E) · Space O(V + E)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int* findOrderSimple(int n, int** prereq, int P, int* retSize) {
    int* indeg = calloc(n, sizeof(int));  // allocate dynamic array storage on the heap
    bool* taken = calloc(n, sizeof(bool));
    for (int i = 0; i < P; i++) indeg[prereq[i][0]]++;
    int* order = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int done = 0;
    for (int step = 0; step < n; step++) {  // scan through each element one step at a time
        int pick = -1;
        for (int c = 0; c < n; c++) if (!taken[c] && indeg[c] == 0) { pick = c; break; }
        if (pick == -1) { *retSize = 0; free(indeg); free(taken); return order; } // cycle
        taken[pick] = true; order[done++] = pick;
        for (int i = 0; i < P; i++) if (prereq[i][1] == pick) indeg[prereq[i][0]]--;
    }
    free(indeg); free(taken);
    *retSize = n;
    return order;
}`,
    },
  ],

  'graph-valid-tree': [
    {
      title: 'Way 1: Union-Find Disjoint Set (Optimal)',
      complexity: 'Time O(V · α(V)) · Space O(V)',
      code: `#include <stdbool.h>
#include <stdlib.h>

static int findRoot(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; } // path halving
    return x;  // return final computed answer
}

bool validTree(int n, int** edges, int E, int* colSize) {
    if (E != n - 1) return false; // valid tree must have exactly n - 1 edges
    int* parent = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < E; i++) {
        int ra = findRoot(parent, edges[i][0]), rb = findRoot(parent, edges[i][1]);
        if (ra == rb) { free(parent); return false; } // cycle detected
        parent[ra] = rb;
    }
    free(parent);
    return true;
}`,
    },
    {
      title: 'Way 2: Check Edges == n - 1 and All Nodes Reachable via BFS',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <stdbool.h>
#include <stdlib.h>

bool validTreeBFS(int n, int** edges, int E) {
    if (E != n - 1) return false; // exact edge count prevents cycles if connected
    bool* vis = calloc(n, sizeof(bool));
    int* q = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int h = 0, t = 0;
    vis[0] = true; q[t++] = 0;
    while (h < t) {  // repeat step until stopping condition is met
        int u = q[h++];
        for (int i = 0; i < E; i++) {
            int v = (edges[i][0] == u) ? edges[i][1] : (edges[i][1] == u ? edges[i][0] : -1);
            if (v != -1 && !vis[v]) { vis[v] = true; q[t++] = v; }
        }
    }
    free(vis); free(q);
    return t == n; // true iff every node belongs to one component
}`,
    },
  ],

  'number-of-connected-components-in-an-undirected-graph': [
    {
      title: 'Way 1: Union-Find Counting Merges (Optimal)',
      complexity: 'Time O(V + E · α(V)) · Space O(V)',
      code: `#include <stdlib.h>

static int findP(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;  // return final computed answer
}

int countComponents(int n, int** edges, int E, int* colSize) {
    int* p = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) p[i] = i;
    int comps = n; // start with n isolated components
    for (int i = 0; i < E; i++) {
        int a = findP(p, edges[i][0]), b = findP(p, edges[i][1]);
        if (a != b) { p[a] = b; comps--; } // merging two groups reduces count by 1
    }
    free(p);
    return comps;
}`,
    },
    {
      title: 'Way 2: Visited Array + BFS per Component (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <stdbool.h>
#include <stdlib.h>

int countComponents(int n, int** edges, int E, int* colSize) {
    bool* vis = calloc(n, sizeof(bool));  // allocate dynamic array storage on the heap
    int* q = malloc(n * sizeof(int));
    int comps = 0;
    for (int s = 0; s < n; s++) {  // scan through each element one step at a time
        if (vis[s]) continue;
        comps++; // discovered new connected component
        int h = 0, t = 0;
        vis[s] = true; q[t++] = s;
        while (h < t) {  // repeat step until stopping condition is met
            int u = q[h++];
            for (int i = 0; i < E; i++) {
                int v = (edges[i][0] == u) ? edges[i][1] : (edges[i][1] == u ? edges[i][0] : -1);
                if (v != -1 && !vis[v]) { vis[v] = true; q[t++] = v; }
            }
        }
    }
    free(vis); free(q);
    return comps;
}`,
    },
  ],

  'redundant-connection': [
    {
      title: 'Way 1: Union-Find Cycle Edge Detection (Optimal)',
      complexity: 'Time O(n · α(n)) · Space O(n)',
      code: `#include <stdlib.h>

static int findP(int* p, int x) {
    while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
    return x;  // return final computed answer
}

int* findRedundantConnection(int** edges, int n, int* colSize, int* retSize) {
    int* p = malloc((n + 1) * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 1; i <= n; i++) p[i] = i;
    int* res = malloc(2 * sizeof(int));  // allocate dynamic array storage on the heap
    *retSize = 2;
    for (int i = 0; i < n; i++) {
        int u = edges[i][0], v = edges[i][1];
        int ru = findP(p, u), rv = findP(p, v);
        if (ru == rv) { res[0] = u; res[1] = v; break; } // already connected -> cycle!
        p[ru] = rv;
    }
    free(p);
    return res;
}`,
    },
    {
      title: 'Way 2: DFS Reachability Before Adding Edge (Easiest)',
      complexity: 'Time O(n²) · Space O(n²)',
      code: `#include <stdbool.h>
#include <string.h>

static bool canReach(int u, int target, bool adj[1005][1005], bool vis[1005], int n) {
    if (u == target) return true; // already connected before adding this edge
    vis[u] = true;
    for (int v = 1; v <= n; v++) {
        if (adj[u][v] && !vis[v] && canReach(v, target, adj, vis, n)) return true; // explore neighbor
    }
    return false;  // condition failed — return false
}`,
    },
  ],

  'word-ladder': [
    {
      title: 'Way 1: BFS Queue Testing One-Char Differences (Optimal)',
      complexity: 'Time O(N² · L) · Space O(N)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static bool oneDiff(const char* a, const char* b) {
    int diff = 0;
    for (int i = 0; a[i]; i++) if (a[i] != b[i] && ++diff > 1) return false;
    return diff == 1;  // return final computed answer
}

int ladderLength(const char* begin, const char* end, char** words, int n) {
    bool* vis = calloc(n, sizeof(bool));  // allocate dynamic array storage on the heap
    const char** q = malloc((n + 1) * sizeof(char*));
    int h = 0, t = 0, steps = 1;
    q[t++] = begin;
    while (h < t) {
        int sz = t - h; // all words at current transformation length
        for (int i = 0; i < sz; i++) {
            const char* cur = q[h++];
            if (strcmp(cur, end) == 0) { free(vis); free(q); return steps; }
            for (int j = 0; j < n; j++) {  // scan through each element one step at a time
                if (!vis[j] && oneDiff(cur, words[j])) {
                    vis[j] = true;
                    q[t++] = words[j];
                }
            }
        }
        steps++;
    }
    free(vis); free(q);
    return 0;
}`,
    },
    {
      title: 'Way 2: Track Distance Array Directly From End Index',
      complexity: 'Time O(N² · L) · Space O(N)',
      code: `#include <stdlib.h>
#include <string.h>

static int diffOne(const char* a, const char* b) {
    int d = 0;
    for (int i = 0; a[i]; i++) if (a[i] != b[i]) d++;
    return d == 1;  // return final computed answer
}

int ladderDistBFS(const char* begin, const char* end, char** words, int n) {
    int* dist = calloc(n, sizeof(int)); // 0 = unvisited
    int* q = malloc(n * sizeof(int)), h = 0, t = 0;
    for (int i = 0; i < n; i++) if (diffOne(begin, words[i])) { dist[i] = 2; q[t++] = i; }
    while (h < t) {  // repeat step until stopping condition is met
        int u = q[h++];
        if (strcmp(words[u], end) == 0) { int ans = dist[u]; free(dist); free(q); return ans; }
        for (int v = 0; v < n; v++) if (!dist[v] && diffOne(words[u], words[v])) {
            dist[v] = dist[u] + 1; q[t++] = v;
        }
    }
    free(dist); free(q);  // free temporary heap memory to prevent leaks
    return 0;
}`,
    },
  ],

  // ================= ADVANCED GRAPHS (6) =================
  'reconstruct-itinerary': [
    {
      title: 'Way 1: Sort Tickets + Hierholzer Post-Order Stack (Optimal)',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

static int cmpTicket(const void* a, const void* b) {
    char* const* t1 = *(char* const**)a;
    char* const* t2 = *(char* const**)b;
    int c = strcmp(t1[0], t2[0]);
    return c != 0 ? c : strcmp(t1[1], t2[1]); // lexical order on destination
}

char** findItinerary(char*** tickets, int E, int* colSize, int* retSize) {
    qsort(tickets, E, sizeof(char**), cmpTicket);
    bool* used = calloc(E, sizeof(bool));  // allocate dynamic array storage on the heap
    char** stack = malloc((E + 1) * sizeof(char*));
    char** route = malloc((E + 1) * sizeof(char*));
    int top = 0, rLen = 0;  // stack tracks pending elements in LIFO order
    stack[top++] = "JFK";
    while (top > 0) {
        char* cur = stack[top - 1];
        int nextEdge = -1;
        for (int i = 0; i < E; i++) {
            if (!used[i] && strcmp(tickets[i][0], cur) == 0) { nextEdge = i; break; }
        }
        if (nextEdge != -1) { used[nextEdge] = true; stack[top++] = tickets[nextEdge][1]; }
        else route[rLen++] = stack[--top]; // dead end goes to reverse route
    }
    for (int i = 0; i < rLen / 2; i++) {
        char* tmp = route[i]; route[i] = route[rLen - 1 - i]; route[rLen - 1 - i] = tmp;
    }
    free(used); free(stack);
    *retSize = rLen;
    return route;
}`,
    },
    {
      title: 'Way 2: Recursive Backtracking Picking Smallest Unused Ticket (Easiest)',
      complexity: 'Time O(E^2) typical · Space O(E)',
      code: `#include <stdbool.h>
#include <string.h>

static bool bt(char*** t, int E, bool* used, char** path, int step) {
    if (step == E + 1) return true; // all tickets consumed
    const char* cur = path[step - 1];
    for (int i = 0; i < E; i++) {  // scan through each element one step at a time
        if (!used[i] && strcmp(t[i][0], cur) == 0) {
            used[i] = true; path[step] = t[i][1];
            if (bt(t, E, used, path, step + 1)) return true; // sorted order guarantees first = best
            used[i] = false;
        }
    }
    return false;
}`,
    },
  ],

  'min-cost-to-connect-all-points': [
    {
      title: 'Way 1: Dense Prim MST O(V²) Array (Optimal for Dense Graph)',
      complexity: 'Time O(V²) · Space O(V)',
      code: `#include <limits.h>
#include <stdbool.h>
#include <stdlib.h>

int minCostConnectPoints(int** pts, int n, int* colSize) {
    int* minDist = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    bool* inMST = calloc(n, sizeof(bool));
    for (int i = 0; i < n; i++) minDist[i] = INT_MAX;
    minDist[0] = 0;
    int total = 0;
    for (int step = 0; step < n; step++) {  // scan through each element one step at a time
        int u = -1;
        for (int i = 0; i < n; i++) {
            if (!inMST[i] && (u == -1 || minDist[i] < minDist[u])) u = i; // closest non-MST
        }
        inMST[u] = true;
        total += minDist[u];
        for (int v = 0; v < n; v++) {
            if (!inMST[v]) {
                int d = abs(pts[u][0] - pts[v][0]) + abs(pts[u][1] - pts[v][1]);
                if (d < minDist[v]) minDist[v] = d; // relax distance to MST
            }
        }
    }
    free(minDist); free(inMST);
    return total;
}`,
    },
    {
      title: 'Way 2: Kruskal Sort All Edges + Union-Find (Easiest)',
      complexity: 'Time O(V² log V) · Space O(V²)',
      code: `#include <stdlib.h>

typedef struct { int u, v, w; } Edge;
static int cmpE(const void* a, const void* b) { return ((const Edge*)a)->w - ((const Edge*)b)->w; }
static int findR(int* p, int x) { return p[x] == x ? x : (p[x] = findR(p, p[x])); }

int minCostConnectPoints(int** pts, int n, int* colSize) {
    int m = n * (n - 1) / 2, idx = 0;
    Edge* edges = malloc((m + 1) * sizeof(Edge));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)  // scan through each element one step at a time
            edges[idx++] = (Edge){i, j, abs(pts[i][0] - pts[j][0]) + abs(pts[i][1] - pts[j][1])};
    qsort(edges, idx, sizeof(Edge), cmpE);
    int* p = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    for (int i = 0; i < n; i++) p[i] = i;
    int cost = 0, used = 0;
    for (int i = 0; i < idx && used < n - 1; i++) {
        int a = findR(p, edges[i].u), b = findR(p, edges[i].v);
        if (a != b) { p[a] = b; cost += edges[i].w; used++; } // add cheapest connecting edge
    }
    free(edges); free(p);
    return cost;
}`,
    },
  ],

  'network-delay-time': [
    {
      title: 'Way 1: Dense Dijkstra O(V²) Array (Optimal & Simple)',
      complexity: 'Time O(V² + E) · Space O(V²)',
      code: `#include <limits.h>
#include <stdbool.h>

int networkDelayTime(int** times, int E, int* colSize, int n, int k) {
    int dist[105];
    bool done[105] = {false};
    for (int i = 1; i <= n; i++) dist[i] = INT_MAX;
    dist[k] = 0; // source node starts at 0 delay
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 1; i <= n; i++) if (!done[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INT_MAX) break;
        done[u] = true;
        for (int e = 0; e < E; e++) {  // scan through each element one step at a time
            if (times[e][0] == u) {
                int v = times[e][1], w = times[e][2];
                if (dist[u] + w < dist[v]) dist[v] = dist[u] + w; // relax edge
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) {  // scan through each element one step at a time
        if (dist[i] == INT_MAX) return -1;
        if (dist[i] > ans) ans = dist[i];
    }
    return ans;
}`,
    },
    {
      title: 'Way 2: Bellman-Ford n-1 Passes Over Edges (Easiest)',
      complexity: 'Time O(V · E) · Space O(V)',
      code: `#include <limits.h>

int networkDelayTime(int** times, int E, int* colSize, int n, int k) {
    int dist[105];
    // scan through each element one step at a time
    for (int i = 1; i <= n; i++) dist[i] = INT_MAX;
    dist[k] = 0;
    for (int pass = 0; pass < n - 1; pass++) {  // scan through each element one step at a time
        for (int e = 0; e < E; e++) {
            int u = times[e][0], v = times[e][1], w = times[e][2];
            if (dist[u] != INT_MAX && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == INT_MAX) return -1; // unreachable node
        if (dist[i] > ans) ans = dist[i];
    }
    return ans;  // return final computed answer
}`,
    },
  ],

  'swim-in-rising-water': [
    {
      title: 'Way 1: Binary Search Time + DFS Reachability (Easiest)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `#include <stdbool.h>
#include <string.h>

static bool canReach(int** g, int n, int r, int c, int t, bool vis[55][55]) {
    if (r < 0 || c < 0 || r >= n || c >= n || vis[r][c] || g[r][c] > t) return false;
    if (r == n - 1 && c == n - 1) return true; // reached bottom-right within time t
    vis[r][c] = true;
    return canReach(g, n, r + 1, c, t, vis) || canReach(g, n, r - 1, c, t, vis) ||
           canReach(g, n, r, c + 1, t, vis) || canReach(g, n, r, c - 1, t, vis);
}

int swimInWater(int** grid, int n, int* colSize) {
    int l = grid[0][0], r = n * n - 1;
    bool vis[55][55];
    while (l < r) {  // keep narrowing search range until pointers meet
        int mid = l + (r - l) / 2;
        memset(vis, false, sizeof(vis));
        if (canReach(grid, n, 0, 0, mid, vis)) r = mid; // feasible -> try lower water level
        else l = mid + 1;
    }
    return l;  // return final computed answer
}`,
    },
    {
      title: 'Way 2: Min-Heap Dijkstra Tracking Max Elevation',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `typedef struct { int elev, r, c; } Cell;

static void pushMin(Cell* h, int* sz, Cell v) {
    int i = (*sz)++; h[i] = v;
    while (i > 0 && h[(i - 1) / 2].elev > h[i].elev) { // sift smaller elevation upward
        Cell t = h[i]; h[i] = h[(i - 1) / 2]; h[(i - 1) / 2] = t; i = (i - 1) / 2;
    }
}

static Cell popMin(Cell* h, int* sz) {
    Cell top = h[0]; h[0] = h[--(*sz)];
    int i = 0;
    while (2 * i + 1 < *sz) {  // repeat step until stopping condition is met
        int c = 2 * i + 1;
        if (c + 1 < *sz && h[c + 1].elev < h[c].elev) c++; // pick lower-elevation child
        if (h[i].elev <= h[c].elev) break;
        Cell t = h[i]; h[i] = h[c]; h[c] = t; i = c;
    }
    return top;  // return final computed answer
}`,
    },
  ],

  'alien-dictionary': [
    {
      title: 'Way 1: Kahn Topological Sort Over 26 Letters (Optimal)',
      complexity: 'Time O(C) · Space O(1)',
      code: `#include <stdbool.h>
#include <stdlib.h>
#include <string.h>

char* alienOrder(char** words, int n) {
    bool present[26] = {false}, adj[26][26] = {false};
    int indeg[26] = {0}, total = 0;  // initialize counts or DP table with starting zeros
    for (int i = 0; i < n; i++)
        for (int j = 0; words[i][j]; j++)  // scan through each element one step at a time
            if (!present[words[i][j] - 'a']) { present[words[i][j] - 'a'] = true; total++; }

    for (int i = 0; i < n - 1; i++) {
        char *a = words[i], *b = words[i + 1];
        int la = strlen(a), lb = strlen(b), k = 0;
        while (k < la && k < lb && a[k] == b[k]) k++;
        if (k == lb && la > lb) return calloc(1, 1); // invalid prefix order ("abc", "ab")
        if (k < la && k < lb && !adj[a[k] - 'a'][b[k] - 'a']) {
            adj[a[k] - 'a'][b[k] - 'a'] = true; indeg[b[k] - 'a']++;
        }
    }
    char* res = malloc(27);
    int q[26], h = 0, t = 0;
    for (int c = 0; c < 26; c++) if (present[c] && indeg[c] == 0) q[t++] = c;
    while (h < t) {
        int u = q[h]; res[h++] = (char)('a' + u);
        for (int v = 0; v < 26; v++) if (adj[u][v] && --indeg[v] == 0) q[t++] = v;
    }
    if (h != total) { res[0] = '\\0'; return res; } // cycle in ordering
    res[h] = '\\0';
    return res;
}`,
    },
    {
      title: 'Way 2: Iterative Zero-InDegree Pick (No Queue Needed)',
      complexity: 'Time O(C + 26²) · Space O(1)',
      code: `#include <stdbool.h>

int pickNextLetter(bool present[26], bool used[26], int indeg[26]) {
    // Pick any unused present letter whose prerequisites are all satisfied
    for (int c = 0; c < 26; c++) {  // scan through each element one step at a time
        if (present[c] && !used[c] && indeg[c] == 0) return c;
    }
    return -1; // cycle or finished
}`,
    },
  ],

  'cheapest-flights-within-k-stops': [
    {
      title: 'Way 1: Bellman-Ford K + 1 Passes With Snapshot Array (Optimal)',
      complexity: 'Time O(K · E) · Space O(n)',
      code: `#include <limits.h>
#include <stdlib.h>
#include <string.h>

int findCheapestPrice(int n, int** flights, int F, int* colSize, int src, int dst, int k) {
    int* dist = malloc(n * sizeof(int));  // allocate dynamic array storage on the heap
    int* next = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) dist[i] = INT_MAX;
    dist[src] = 0;
    for (int step = 0; step <= k; step++) { // at most k stops = k + 1 flights
        memcpy(next, dist, n * sizeof(int)); // snapshot prevents chaining within same step
        for (int i = 0; i < F; i++) {
            int u = flights[i][0], v = flights[i][1], w = flights[i][2];
            if (dist[u] != INT_MAX && dist[u] + w < next[v]) next[v] = dist[u] + w;
        }
        memcpy(dist, next, n * sizeof(int));
    }
    int ans = dist[dst] == INT_MAX ? -1 : dist[dst];
    free(dist); free(next);  // free temporary heap memory to prevent leaks
    return ans;
}`,
    },
    {
      title: 'Way 2: Level-by-Level BFS Pruning Higher Costs (Easiest)',
      complexity: 'Time O(K · E) · Space O(n + E)',
      code: `#include <limits.h>
#include <stdlib.h>

int findCheapestPrice(int n, int** flights, int F, int* colSize, int src, int dst, int k) {
    int best[105];
    // scan through each element one step at a time
    for (int i = 0; i < n; i++) best[i] = INT_MAX;
    int qNode[5000], qCost[5000], h = 0, t = 0;
    best[src] = 0; qNode[t] = src; qCost[t++] = 0;
    for (int stops = 0; stops <= k && h < t; stops++) {
        int sz = t - h; // expand exactly one flight hop
        for (int i = 0; i < sz; i++) {
            int u = qNode[h], cost = qCost[h++];
            for (int f = 0; f < F; f++) {  // scan through each element one step at a time
                if (flights[f][0] == u && cost + flights[f][2] < best[flights[f][1]]) {
                    best[flights[f][1]] = cost + flights[f][2];
                    qNode[t] = flights[f][1]; qCost[t++] = best[flights[f][1]];
                }
            }
        }
    }
    return best[dst] == INT_MAX ? -1 : best[dst];  // return final computed answer
}`,
    },
  ],
};
