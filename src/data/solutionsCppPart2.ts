import type { SolutionApproach } from '../types/dsa';

export const SOLUTIONS_CPP_PART_2: Record<string, SolutionApproach[]> = {
  // ================= TREES (14) =================
  'invert-binary-tree': [
    {
      title: 'Way 1: Recursive DFS Swap (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <utility>
using namespace std;

class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;  // base case: stop early when input or node is empty
        swap(root->left, root->right); // swap child pointers
        invertTree(root->left);
        invertTree(root->right);
        return root;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <queue>
#include <utility>
using namespace std;

class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;  // base case: stop early when input or node is empty
        queue<TreeNode*> q({root});
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            TreeNode* node = q.front(); q.pop();
            swap(node->left, node->right); // invert current node
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        return root;  // return final computed answer
    }
};`,
    },
  ],

  'maximum-depth-of-binary-tree': [
    {
      title: 'Way 1: Recursive DFS (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
using namespace std;

class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0; // base case: empty subtree has height 0
        // Take the deeper child subtree and add 1 for root
        return 1 + max(maxDepth(root->left), maxDepth(root->right)); // post-order height
    }
};`,
    },
    {
      title: 'Way 2: Iterative BFS Level Counter',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <queue>
using namespace std;

class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;  // base case: stop early when input or node is empty
        queue<TreeNode*> q({root});  // FIFO queue for level-by-level / BFS traversal
        int depth = 0;
        while (!q.empty()) {
            for (int i = q.size(); i > 0; i--) { // snapshot current level
                TreeNode* n = q.front(); q.pop();
                if (n->left) q.push(n->left);
                if (n->right) q.push(n->right);
            }
            depth++;
        }
        return depth;  // return final computed answer
    }
};`,
    },
  ],

  'diameter-of-binary-tree': [
    {
      title: 'Way 1: Post-Order Height DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
using namespace std;

class Solution {
    int best = 0;
    int height(TreeNode* n) {
        if (!n) return 0;  // base case: stop early when input or node is empty
        int l = height(n->left), r = height(n->right);
        best = max(best, l + r); // path through n uses l + r edges
        return 1 + max(l, r);  // update best value seen so far
    }
public:
    int diameterOfBinaryTree(TreeNode* root) { height(root); return best; }
};`,
    },
    {
      title: 'Way 2: Top-Down Subtree Depth Check (Easiest)',
      complexity: 'Time O(n²) · Space O(h)',
      code: `#include <algorithm>
using namespace std;

class Solution {
    // update best value seen so far
    int depth(TreeNode* n) { return n ? 1 + max(depth(n->left), depth(n->right)) : 0; }
public:
    int diameterOfBinaryTree(TreeNode* root) {
        if (!root) return 0;  // base case: stop early when input or node is empty
        int viaRoot = depth(root->left) + depth(root->right); // arch through root
        return max({viaRoot, diameterOfBinaryTree(root->left), diameterOfBinaryTree(root->right)});
    }
};`,
    },
  ],

  'balanced-binary-tree': [
    {
      title: 'Way 1: Bottom-Up Height Returning -1 on Fail (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
#include <cstdlib>
using namespace std;

class Solution {
    int check(TreeNode* n) {
        if (!n) return 0;  // base case: stop early when input or node is empty
        int l = check(n->left); if (l == -1) return -1;
        int r = check(n->right); if (r == -1) return -1;
        if (abs(l - r) > 1) return -1; // height difference > 1 -> unbalanced
        return 1 + max(l, r);  // update best value seen so far
    }
public:
    bool isBalanced(TreeNode* root) { return check(root) != -1; }
};`,
    },
    {
      title: 'Way 2: Top-Down Recursive Balance Check (Easiest)',
      complexity: 'Time O(n²) · Space O(h)',
      code: `#include <algorithm>
#include <cstdlib>
using namespace std;

class Solution {
    int h(TreeNode* n) { return n ? 1 + max(h(n->left), h(n->right)) : 0; }
public:
    bool isBalanced(TreeNode* root) {
        if (!root) return true;  // base case: stop early when input or node is empty
        return abs(h(root->left) - h(root->right)) <= 1 &&  // return final computed answer
               isBalanced(root->left) && isBalanced(root->right); // check children too
    }
};`,
    },
  ],

  'same-tree': [
    {
      title: 'Way 1: Recursive Value & Structure Check (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;  // base case: stop early when input or node is empty
        if (!p || !q || p->val != q->val) return false; // structure or value differs
        // return final computed answer
        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
    }
};`,
    },
    {
      title: 'Way 2: Iterative Queue Pair Comparison',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <queue>
using namespace std;

class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        queue<pair<TreeNode*, TreeNode*>> bfs;  // FIFO queue for level-by-level / BFS traversal
        bfs.push({p, q});
        while (!bfs.empty()) {
            auto [a, b] = bfs.front(); bfs.pop(); // compare paired nodes
            if (!a && !b) continue;
            if (!a || !b || a->val != b->val) return false; // mismatch
            bfs.push({a->left, b->left});
            bfs.push({a->right, b->right});
        }
        return true;  // all checks passed — return true
    }
};`,
    },
  ],

  'subtree-of-another-tree': [
    {
      title: 'Way 1: Check Match at Every Node (Easiest)',
      complexity: 'Time O(m · n) · Space O(h)',
      code: `class Solution {
    bool same(TreeNode* a, TreeNode* b) {
        if (!a && !b) return true;  // base case: stop early when input or node is empty
        // early return once base or match condition is met
        if (!a || !b || a->val != b->val) return false;
        return same(a->left, b->left) && same(a->right, b->right);
    }
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!root) return false;
        if (same(root, subRoot)) return true; // exact match starting here
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot);
    }
};`,
    },
    {
      title: 'Way 2: Preorder String Serialization + find()',
      complexity: 'Time O(m + n) avg · Space O(m + n)',
      code: `#include <string>
using namespace std;

class Solution {
    void serialize(TreeNode* n, string& out) {
        if (!n) { out += "#,"; return; } // preserve null leaves
        out += "^" + to_string(n->val) + ","; // delimiter prevents "12" matching "2"
        serialize(n->left, out);
        serialize(n->right, out);
    }
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        string s1, s2;
        serialize(root, s1); serialize(subRoot, s2);
        return s1.find(s2) != string::npos; // check if subRoot appears inside root
    }
};`,
    },
  ],

  'lowest-common-ancestor-of-a-bst': [
    {
      title: 'Way 1: Iterative BST Split Walk (Optimal O(1) Space)',
      complexity: 'Time O(h) · Space O(1)',
      code: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        while (root) {  // repeat step until stopping condition is met
            if (p->val < root->val && q->val < root->val) root = root->left;
            else if (p->val > root->val && q->val > root->val) root = root->right;
            else return root; // split point reached
        }
        return nullptr;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Recursive BST Split (Easiest)',
      complexity: 'Time O(h) · Space O(h)',
      code: `class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        if (p->val < root->val && q->val < root->val)
            return lowestCommonAncestor(root->left, p, q);  // both smaller
        if (p->val > root->val && q->val > root->val)
            return lowestCommonAncestor(root->right, p, q); // both larger
        return root;  // return final computed answer
    }
};`,
    },
  ],

  'binary-tree-level-order-traversal': [
    {
      title: 'Way 1: BFS Queue Level Snapshot (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res;
        if (!root) return res;  // base case: stop early when input or node is empty
        queue<TreeNode*> q({root});
        while (!q.empty()) {
            int sz = q.size(); // freeze current level node count
            vector<int> level;
            while (sz--) {  // repeat step until stopping condition is met
                TreeNode* n = q.front(); q.pop();
                level.push_back(n->val);
                if (n->left) q.push(n->left);
                if (n->right) q.push(n->right);
            }
            res.push_back(move(level)); // store completed level
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Pre-Order DFS With Depth Index (Easy Recursive)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(TreeNode* n, int depth, vector<vector<int>>& res) {
        if (!n) return;  // base case: stop early when input or node is empty
        if (depth == (int)res.size()) res.push_back({}); // open new level bucket
        res[depth].push_back(n->val);  // save current item into result/state list
        dfs(n->left, depth + 1, res);  // recursively explore next branch or subproblem
        dfs(n->right, depth + 1, res);
    }
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res; dfs(root, 0, res); return res;
    }
};`,
    },
  ],

  'binary-tree-right-side-view': [
    {
      title: 'Way 1: BFS Taking Last Node per Level (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> res;
        if (!root) return res;  // base case: stop early when input or node is empty
        queue<TreeNode*> q({root});
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            int sz = q.size();
            for (int i = 0; i < sz; i++) {  // scan through each element one step at a time
                TreeNode* n = q.front(); q.pop();
                if (i == sz - 1) res.push_back(n->val); // rightmost node at depth
                if (n->left) q.push(n->left);
                if (n->right) q.push(n->right);
            }
        }
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Right-First DFS (O(h) Space)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(TreeNode* n, int d, vector<int>& res) {
        if (!n) return;  // base case: stop early when input or node is empty
        if (d == (int)res.size()) res.push_back(n->val); // first node seen at depth d
        dfs(n->right, d + 1, res);                        // traverse right before left
        dfs(n->left, d + 1, res);
    }
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> res; dfs(root, 0, res); return res;
    }
};`,
    },
  ],

  'count-good-nodes-in-binary-tree': [
    {
      title: 'Way 1: Pre-Order DFS Tracking Path Max (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
using namespace std;

class Solution {
    int dfs(TreeNode* n, int maxVal) {
        if (!n) return 0;  // base case: stop early when input or node is empty
        int good = n->val >= maxVal ? 1 : 0; // node >= every ancestor
        int nextMax = max(maxVal, n->val);  // update best value seen so far
        return good + dfs(n->left, nextMax) + dfs(n->right, nextMax);
    }
public:
    int goodNodes(TreeNode* root) { return dfs(root, root->val); }
};`,
    },
    {
      title: 'Way 2: Iterative DFS Stack',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <algorithm>
#include <stack>
using namespace std;

class Solution {
public:
    int goodNodes(TreeNode* root) {
        stack<pair<TreeNode*, int>> st;  // stack tracks pending elements in LIFO order
        st.push({root, root->val});
        int count = 0;
        while (!st.empty()) {  // repeat step until stopping condition is met
            auto [node, mx] = st.top(); st.pop();
            if (node->val >= mx) count++; // no ancestor exceeded node->val
            int nextMx = max(mx, node->val); // propagate path maximum
            if (node->left) st.push({node->left, nextMx});
            if (node->right) st.push({node->right, nextMx});
        }
        return count;
    }
};`,
    },
  ],

  'validate-binary-search-tree': [
    {
      title: 'Way 1: Top-Down Min/Max Bounds DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <climits>

class Solution {
    bool valid(TreeNode* n, long low, long high) {
        if (!n) return true;  // base case: stop early when input or node is empty
        if (n->val <= low || n->val >= high) return false; // outside valid BST bounds
        // return final computed answer
        return valid(n->left, low, n->val) && valid(n->right, n->val, high);
    }
public:
    bool isValidBST(TreeNode* root) { return valid(root, LONG_MIN, LONG_MAX); }
};`,
    },
    {
      title: 'Way 2: Inorder Traversal Strictly Increasing (Easiest)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <climits>

class Solution {
    long prev = LONG_MIN;
public:
    bool isValidBST(TreeNode* root) {
        if (!root) return true;  // base case: stop early when input or node is empty
        if (!isValidBST(root->left)) return false;
        if (root->val <= prev) return false; // inorder must strictly increase
        prev = root->val;
        return isValidBST(root->right);  // return final computed answer
    }
};`,
    },
  ],

  'kth-smallest-element-in-a-bst': [
    {
      title: 'Way 1: Iterative Inorder Stack Stopping Early (Optimal)',
      complexity: 'Time O(h + k) · Space O(h)',
      code: `#include <stack>
using namespace std;

class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        stack<TreeNode*> st;  // stack tracks pending elements in LIFO order
        TreeNode* curr = root;
        while (curr || !st.empty()) {
            while (curr) { st.push(curr); curr = curr->left; } // go as left as possible
            curr = st.top(); st.pop();
            if (--k == 0) return curr->val; // k-th visited node in sorted order
            curr = curr->right;
        }
        return -1;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Recursive Inorder Into Vector (Easiest)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
    void inorder(TreeNode* n, vector<int>& vals) {
        if (!n) return;  // base case: stop early when input or node is empty
        inorder(n->left, vals);
        vals.push_back(n->val); // sorted order
        inorder(n->right, vals);
    }
public:
    int kthSmallest(TreeNode* root, int k) {
        vector<int> vals; inorder(root, vals);
        return vals[k - 1];  // return final computed answer
    }
};`,
    },
  ],

  'construct-binary-tree-from-preorder-and-inorder-traversal': [
    {
      title: 'Way 1: Preorder Index + Inorder Hash Map (Optimal)',
      complexity: 'Time O(n) · Space O(n)',
      code: `#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
    int preIdx = 0;
    unordered_map<int, int> inPos;  // hash map for fast O(1) value/index lookups
    TreeNode* build(vector<int>& pre, int l, int r) {
        if (l > r) return nullptr;
        int val = pre[preIdx++]; // next preorder item is current root
        TreeNode* node = new TreeNode(val);
        int mid = inPos[val];    // O(1) split index
        node->left = build(pre, l, mid - 1);
        node->right = build(pre, mid + 1, r);
        return node;  // return final computed answer
    }
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        for (int i = 0; i < (int)inorder.size(); i++) inPos[inorder[i]] = i;
        return build(preorder, 0, (int)inorder.size() - 1);
    }
};`,
    },
    {
      title: 'Way 2: Recursive Linear Split Without Map (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
    TreeNode* build(vector<int>& pre, int& pIdx, vector<int>& in, int l, int r) {
        if (l > r) return nullptr;  // early return once base or match condition is met
        int val = pre[pIdx++], mid = l;  // pick midpoint safely without integer overflow
        while (in[mid] != val) mid++; // find root inside inorder slice
        TreeNode* root = new TreeNode(val);
        root->left = build(pre, pIdx, in, l, mid - 1);
        root->right = build(pre, pIdx, in, mid + 1, r);
        return root;  // return final computed answer
    }
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        int pIdx = 0;
        return build(preorder, pIdx, inorder, 0, (int)inorder.size() - 1);
    }
};`,
    },
  ],

  'binary-tree-maximum-path-sum': [
    {
      title: 'Way 1: Post-Order Gain DFS (Optimal)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
using namespace std;

class Solution {
    int best;
    int gain(TreeNode* n) {
        if (!n) return 0;
        int l = max(0, gain(n->left));  // clamp negative child paths to 0
        int r = max(0, gain(n->right));
        best = max(best, n->val + l + r); // check arch path through n
        return n->val + max(l, r);        // return single straight branch upward
    }
public:
    int maxPathSum(TreeNode* root) { best = root->val; gain(root); return best; }
};`,
    },
    {
      title: 'Way 2: Return {branchGain, subtreeBest} Pair (No Member State)',
      complexity: 'Time O(n) · Space O(h)',
      code: `#include <algorithm>
#include <climits>
using namespace std;

class Solution {
    pair<int, int> solve(TreeNode* n) {
        if (!n) return {0, INT_MIN};  // base case: stop early when input or node is empty
        auto [lb, lBest] = solve(n->left);
        auto [rb, rBest] = solve(n->right);  // recursively explore next branch or subproblem
        int lg = max(0, lb), rg = max(0, rb);
        int bestHere = max({lBest, rBest, n->val + lg + rg}); // best inside subtree
        return {n->val + max(lg, rg), bestHere};  // update best value seen so far
    }
public:
    int maxPathSum(TreeNode* root) { return solve(root).second; }
};`,
    },
  ],

  // ================= TRIES (3) =================
  'implement-trie': [
    {
      title: 'Way 1: Fixed 26-Child Array Trie (Optimal)',
      complexity: 'Time O(L) per op · Space O(chars)',
      code: `#include <string>
using namespace std;

class Trie {
    struct Node { Node* next[26] = {}; bool end = false; };
    Node* root = new Node();
public:
    void insert(string word) {
        Node* cur = root;
        for (char c : word) {  // scan through each element one step at a time
            if (!cur->next[c - 'a']) cur->next[c - 'a'] = new Node();
            cur = cur->next[c - 'a'];
        }
        cur->end = true; // mark end of word
    }
    bool search(string word) {
        Node* cur = root;
        for (char c : word) {  // scan through each element one step at a time
            cur = cur->next[c - 'a'];
            if (!cur) return false;  // base case: stop early when input or node is empty
        }
        return cur->end;
    }
    bool startsWith(string prefix) {
        Node* cur = root;
        for (char c : prefix) {
            cur = cur->next[c - 'a'];
            if (!cur) return false;
        }
        return true;
    }
};`,
    },
    {
      title: 'Way 2: unordered_map Children (Supports Any Char)',
      complexity: 'Time O(L) avg · Space O(chars)',
      code: `#include <string>
#include <unordered_map>
using namespace std;

class Trie {
    struct Node { unordered_map<char, Node*> next; bool end = false; };
    Node* root = new Node();
    Node* walk(const string& s) {
        Node* cur = root;
        for (char c : s) {  // scan through each element one step at a time
            if (!cur->next.count(c)) return nullptr; // missing edge
            cur = cur->next[c];
        }
        return cur;  // return final computed answer
    }
public:
    void insert(string word) {
        Node* cur = root;
        // loop through each row or index in sequence
        for (char c : word) cur = cur->next[c] ? cur->next[c] : (cur->next[c] = new Node());
        cur->end = true;
    }
    bool search(string word) { Node* n = walk(word); return n && n->end; }
    bool startsWith(string prefix) { return walk(prefix) != nullptr; }
};`,
    },
  ],

  'design-add-and-search-words-data-structure': [
    {
      title: 'Way 1: Trie + Recursive "." Wildcard Search (Optimal)',
      complexity: 'Time O(L) exact, O(26^dots · L) wildcard · Space O(chars)',
      code: `#include <string>
using namespace std;

class WordDictionary {
    struct Node { Node* next[26] = {}; bool end = false; };
    Node* root = new Node();
    bool dfs(Node* n, const string& w, size_t i) {
        if (!n) return false;  // base case: stop early when input or node is empty
        if (i == w.size()) return n->end;
        if (w[i] == '.') { // try all 26 branches for wildcard
            for (Node* child : n->next) if (child && dfs(child, w, i + 1)) return true;
            return false;  // condition failed — return false
        }
        return dfs(n->next[w[i] - 'a'], w, i + 1);  // return final computed answer
    }
public:
    void addWord(string word) {
        Node* cur = root;
        for (char c : word) {
            if (!cur->next[c - 'a']) cur->next[c - 'a'] = new Node();
            cur = cur->next[c - 'a'];
        }
        cur->end = true;
    }
    bool search(string word) { return dfs(root, word, 0); }
};`,
    },
    {
      title: 'Way 2: Bucket Words by Length + Compare (Easiest)',
      complexity: 'Time O(N · L) search · Space O(N · L)',
      code: `#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class WordDictionary {
    unordered_map<int, vector<string>> byLen; // group words by exact length
public:
    // save current item into result/state list
    void addWord(string word) { byLen[word.size()].push_back(word); }
    bool search(string word) {
        for (const string& w : byLen[word.size()]) {
            bool ok = true;
            for (size_t i = 0; i < w.size(); i++) {
                if (word[i] != '.' && word[i] != w[i]) { ok = false; break; }
            }
            if (ok) return true;  // early return once base or match condition is met
        }
        return false;  // condition failed — return false
    }
};`,
    },
  ],

  'word-search-ii': [
    {
      title: 'Way 1: Trie + Board Backtracking (Optimal)',
      complexity: 'Time O(M·N·4·3^(L-1)) · Space O(total word chars)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    struct Node { Node* next[26] = {}; string word; };
    void dfs(vector<vector<char>>& b, int r, int c, Node* n, vector<string>& res) {
        if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size()) return;
        char ch = b[r][c];
        if (ch == '#' || !n->next[ch - 'a']) return;
        n = n->next[ch - 'a'];
        if (!n->word.empty()) { res.push_back(n->word); n->word.clear(); } // deduplicate
        b[r][c] = '#'; // mark visited
        dfs(b, r + 1, c, n, res); dfs(b, r - 1, c, n, res);
        dfs(b, r, c + 1, n, res); dfs(b, r, c - 1, n, res);
        b[r][c] = ch; // backtrack
    }
public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        Node* root = new Node();
        for (const string& w : words) {  // scan through each element one step at a time
            Node* cur = root;
            for (char c : w) cur = cur->next[c - 'a'] ? cur->next[c - 'a'] : (cur->next[c - 'a'] = new Node());
            cur->word = w;
        }
        vector<string> res;
        for (int r = 0; r < (int)board.size(); r++)
            for (int c = 0; c < (int)board[0].size(); c++) dfs(board, r, c, root, res);
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Search Each Word With DFS (Easiest)',
      complexity: 'Time O(W · M · N · 4^L) · Space O(L)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    bool existWord(vector<vector<char>>& b, int r, int c, const string& w, size_t i) {
        if (i == w.size()) return true;  // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || b[r][c] != w[i]) return false;
        char ch = b[r][c]; b[r][c] = '#'; // mark cell used
        bool ok = existWord(b, r + 1, c, w, i + 1) || existWord(b, r - 1, c, w, i + 1) ||
                  existWord(b, r, c + 1, w, i + 1) || existWord(b, r, c - 1, w, i + 1);
        b[r][c] = ch;
        return ok;  // return final computed answer
    }
public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        vector<string> res;
        for (const string& w : words) {  // scan through each element one step at a time
            bool found = false;
            for (int r = 0; r < (int)board.size() && !found; r++)
                for (int c = 0; c < (int)board[0].size() && !found; c++)
                    if (existWord(board, r, c, w, 0)) found = true;
            if (found) res.push_back(w);
        }
        return res;
    }
};`,
    },
  ],

  // ================= HEAP / PRIORITY QUEUE (7) =================
  'kth-largest-element-in-a-stream': [
    {
      title: 'Way 1: Min-Heap of Size k (Optimal)',
      complexity: 'Time O(log k) per add · Space O(k)',
      code: `#include <queue>
#include <vector>
using namespace std;

class KthLargest {
    int k;
    priority_queue<int, vector<int>, greater<int>> minH; // keeps k largest values
public:
    KthLargest(int k, vector<int>& nums) : k(k) {
        for (int n : nums) add(n);  // scan through each element one step at a time
    }
    int add(int val) {
        minH.push(val);
        if ((int)minH.size() > k) minH.pop(); // drop smallest beyond top k
        return minH.top();                    // top of min-heap is k-th largest
    }
};`,
    },
    {
      title: 'Way 2: Sorted Vector With lower_bound (Easiest)',
      complexity: 'Time O(n) per add · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class KthLargest {
    int k;
    vector<int> sorted;
public:
    KthLargest(int k, vector<int>& nums) : k(k), sorted(nums) {
        // sort elements so duplicates or bounds sit in order
        sort(sorted.begin(), sorted.end());
    }
    int add(int val) {
        auto pos = lower_bound(sorted.begin(), sorted.end(), val);
        sorted.insert(pos, val); // keep vector sorted
        return sorted[sorted.size() - k];  // return final computed answer
    }
};`,
    },
  ],

  'last-stone-weight': [
    {
      title: 'Way 1: Max-Heap priority_queue (Optimal)',
      complexity: 'Time O(n log n) · Space O(n)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int lastStoneWeight(vector<int>& stones) {
        priority_queue<int> pq(stones.begin(), stones.end()); // O(n) heapify
        while (pq.size() > 1) {
            int y = pq.top(); pq.pop(); // heaviest
            int x = pq.top(); pq.pop(); // second heaviest
            if (y != x) pq.push(y - x); // push leftover fragment
        }
        return pq.empty() ? 0 : pq.top();
    }
};`,
    },
    {
      title: 'Way 2: Sort Each Round (Easiest)',
      complexity: 'Time O(n² log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int lastStoneWeight(vector<int>& stones) {
        while (stones.size() > 1) {  // repeat step until stopping condition is met
            sort(stones.begin(), stones.end()); // heaviest sit at back
            int y = stones.back(); stones.pop_back();
            int x = stones.back(); stones.pop_back();
            if (y != x) stones.push_back(y - x);  // save current item into result/state list
        }
        return stones.empty() ? 0 : stones[0];  // return final computed answer
    }
};`,
    },
  ],

  'k-closest-points-to-origin': [
    {
      title: 'Way 1: Sort With Distance Comparator (Easiest)',
      complexity: 'Time O(n log n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        sort(points.begin(), points.end(), [](const auto& a, const auto& b) {
            return a[0] * a[0] + a[1] * a[1] < b[0] * b[0] + b[1] * b[1]; // squared dist
        });
        points.resize(k); // keep only the first k closest points
        return points;    // return sliced result vector
    }
};`,
    },
    {
      title: 'Way 2: Max-Heap of Size k + nth_element Alternative',
      complexity: 'Time O(n log k) · Space O(k)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
        priority_queue<pair<int, int>> pq; // max-heap of {dist2, index}
        // scan through each element one step at a time
        for (int i = 0; i < (int)points.size(); i++) {
            int d = points[i][0] * points[i][0] + points[i][1] * points[i][1];
            pq.push({d, i});
            if ((int)pq.size() > k) pq.pop(); // evict farthest point
        }
        vector<vector<int>> res;
        while (!pq.empty()) { res.push_back(points[pq.top().second]); pq.pop(); }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'kth-largest-element-in-an-array': [
    {
      title: 'Way 1: Min-Heap of Size k (Clean STL)',
      complexity: 'Time O(n log k) · Space O(k)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        priority_queue<int, vector<int>, greater<int>> pq; // min-heap keeps top k
        for (int n : nums) {
            pq.push(n);
            if ((int)pq.size() > k) pq.pop(); // drop smallest
        }
        return pq.top();  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: STL nth_element (Optimal O(n) Average)',
      complexity: 'Time O(n) avg · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        // Places the k-th largest element directly at index nums.size() - k
        int target = (int)nums.size() - k;
        nth_element(nums.begin(), nums.begin() + target, nums.end()); // O(n) partition
        return nums[target]; // value at target is now exact k-th largest
    }
};`,
    },
  ],

  'task-scheduler': [
    {
      title: 'Way 1: Greedy Idle Frame Formula (Optimal)',
      complexity: 'Time O(n) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        int freq[26] = {0};  // initialize counts or DP table with starting zeros
        for (char t : tasks) freq[t - 'A']++;  // scan through each element one step at a time
        int maxF = *max_element(freq, freq + 26);
        int ties = count(freq, freq + 26, maxF); // tasks sharing max frequency
        return max((int)tasks.size(), (maxF - 1) * (n + 1) + ties);
    }
};`,
    },
    {
      title: 'Way 2: Max-Heap + Cooldown Queue Simulation (Easiest)',
      complexity: 'Time O(n log 26) · Space O(1)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int leastInterval(vector<char>& tasks, int n) {
        int freq[26] = {0};  // initialize counts or DP table with starting zeros
        for (char t : tasks) freq[t - 'A']++;
        priority_queue<int> pq;
        for (int f : freq) if (f > 0) pq.push(f);
        queue<pair<int, int>> cool; // {remaining_count, ready_time}
        int time = 0;
        while (!pq.empty() || !cool.empty()) {
            time++;
            if (!pq.empty()) {
                int rem = pq.top() - 1; pq.pop();
                if (rem > 0) cool.push({rem, time + n}); // waits until time + n
            }
            if (!cool.empty() && cool.front().second == time) {
                pq.push(cool.front().first); cool.pop(); // re-enable ready task
            }
        }
        return time;
    }
};`,
    },
  ],

  'design-twitter': [
    {
      title: 'Way 1: Max-Heap Merge of Followed Feeds (Optimal)',
      complexity: 'Time O(F log F) newsFeed · Space O(U + T)',
      code: `#include <queue>
#include <tuple>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

class Twitter {
    int tick = 0;
    unordered_map<int, vector<pair<int, int>>> tweets;
    unordered_map<int, unordered_set<int>> following;
public:
    void postTweet(int userId, int tweetId) { tweets[userId].push_back({++tick, tweetId}); }
    void follow(int followerId, int followeeId) { following[followerId].insert(followeeId); }
    void unfollow(int followerId, int followeeId) { following[followerId].erase(followeeId); }

    vector<int> getNewsFeed(int userId) {
        following[userId].insert(userId); // always see own tweets
        priority_queue<tuple<int, int, int, int>> pq; // {time, tweetId, author, index}
        for (int u : following[userId]) {
            if (!tweets[u].empty()) {
                int idx = (int)tweets[u].size() - 1;
                pq.push({tweets[u][idx].first, tweets[u][idx].second, u, idx});
            }
        }
        vector<int> feed;
        while (!pq.empty() && (int)feed.size() < 10) {
            auto [t, tid, u, idx] = pq.top(); pq.pop();
            feed.push_back(tid);  // save current item into result/state list
            if (idx > 0) pq.push({tweets[u][idx - 1].first, tweets[u][idx - 1].second, u, idx - 1});
        }
        return feed;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Global Tweet Vector Reverse Scan (Easiest)',
      complexity: 'Time O(T) newsFeed · Space O(U + T)',
      code: `#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

class Twitter {
    vector<pair<int, int>> allTweets; // {userId, tweetId}
    // hash map for fast O(1) value/index lookups
    unordered_map<int, unordered_set<int>> follows;
public:
    // save current item into result/state list
    void postTweet(int userId, int tweetId) { allTweets.push_back({userId, tweetId}); }
    void follow(int a, int b) { follows[a].insert(b); }
    void unfollow(int a, int b) { follows[a].erase(b); }
    vector<int> getNewsFeed(int userId) {
        vector<int> res;
        for (int i = (int)allTweets.size() - 1; i >= 0 && (int)res.size() < 10; i--) {
            int author = allTweets[i].first;
            if (author == userId || follows[userId].count(author)) res.push_back(allTweets[i].second);
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'find-median-from-data-stream': [
    {
      title: 'Way 1: Two Heaps (Max-Heap Left + Min-Heap Right) (Optimal)',
      complexity: 'Time O(log n) add, O(1) find · Space O(n)',
      code: `#include <queue>
#include <vector>
using namespace std;

class MedianFinder {
    priority_queue<int> lo;                             // max-heap for smaller half
    priority_queue<int, vector<int>, greater<int>> hi;  // min-heap for larger half
public:
    void addNum(int num) {
        lo.push(num);
        hi.push(lo.top()); lo.pop(); // maintain lo.top() <= hi.top()
        if (hi.size() > lo.size()) { lo.push(hi.top()); hi.pop(); }
    }
    double findMedian() {
        if (lo.size() > hi.size()) return lo.top();
        return (lo.top() + hi.top()) / 2.0;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Sorted Vector With lower_bound (Easiest)',
      complexity: 'Time O(n) add, O(1) find · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class MedianFinder {
    vector<int> arr;
public:
    void addNum(int num) {
        // Insert in sorted position so median lookup stays O(1)
        arr.insert(lower_bound(arr.begin(), arr.end(), num), num);
    }
    double findMedian() {
        int n = arr.size(); // odd length -> middle item, even -> average of two middles
        return (n % 2 == 1) ? arr[n / 2] : (arr[n / 2 - 1] + arr[n / 2]) / 2.0; // exact median
    }
};`,
    },
  ],

  // ================= BACKTRACKING (9) =================
  'subsets': [
    {
      title: 'Way 1: Backtracking Choose / Undo (Easiest & Optimal)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {
        res.push_back(path); // every partial path is a valid subset
        for (int i = start; i < (int)nums.size(); i++) {
            path.push_back(nums[i]);  // save current item into result/state list
            dfs(nums, i + 1, path, res);
            path.pop_back(); // backtrack
        }
    }
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> res; vector<int> path;
        dfs(nums, 0, path, res);  // recursively explore next branch or subproblem
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Iterative Expansion (No Recursion)',
      complexity: 'Time O(n · 2^n) · Space O(n · 2^n)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> subsets(vector<int>& nums) {
        vector<vector<int>> res = {{}};
        for (int x : nums) {  // scan through each element one step at a time
            int sz = res.size();
            for (int i = 0; i < sz; i++) {  // scan through each element one step at a time
                auto copy = res[i];
                copy.push_back(x); // clone existing subset and append x
                res.push_back(move(copy));
            }
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'combination-sum': [
    {
      title: 'Way 1: Backtracking With Index Reuse (Optimal)',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& c, int start, int rem, vector<int>& path, vector<vector<int>>& res) {
        if (rem == 0) { res.push_back(path); return; }
        if (rem < 0) return;  // early return once base or match condition is met
        for (int i = start; i < (int)c.size(); i++) {
            path.push_back(c[i]);
            dfs(c, i, rem - c[i], path, res); // pass i (not i+1) so c[i] can repeat
            path.pop_back();
        }
    }
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        vector<vector<int>> res; vector<int> path;
        dfs(candidates, 0, target, path, res);  // recursively explore next branch or subproblem
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Sort + Early Stop Pruning (Faster)',
      complexity: 'Time O(2^target) · Space O(target)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& c, int start, int rem, vector<int>& path, vector<vector<int>>& res) {
        if (rem == 0) { res.push_back(path); return; }
        for (int i = start; i < (int)c.size() && c[i] <= rem; i++) { // prune > rem
            path.push_back(c[i]);
            dfs(c, i, rem - c[i], path, res);  // recursively explore next branch or subproblem
            path.pop_back();
        }
    }
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> res; vector<int> path;
        dfs(candidates, 0, target, path, res);  // recursively explore next branch or subproblem
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'permutations': [
    {
      title: 'Way 1: Swap-In-Place Backtracking (Optimal)',
      complexity: 'Time O(n · n!) · Space O(n)',
      code: `#include <utility>
#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& nums, int idx, vector<vector<int>>& res) {
        // save current item into result/state list
        if (idx == (int)nums.size()) { res.push_back(nums); return; }
        // scan through each element one step at a time
        for (int i = idx; i < (int)nums.size(); i++) {
            swap(nums[idx], nums[i]); // pick nums[i] for slot idx
            dfs(nums, idx + 1, res);
            swap(nums[idx], nums[i]); // restore order
        }
    }
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> res; dfs(nums, 0, res); return res;
    }
};`,
    },
    {
      title: 'Way 2: STL next_permutation (Easiest Built-in)',
      complexity: 'Time O(n · n!) · Space O(1)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        sort(nums.begin(), nums.end()); // start from lexicographically smallest
        vector<vector<int>> res;
        // save current item into result/state list
        do { res.push_back(nums); } while (next_permutation(nums.begin(), nums.end()));
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'subsets-ii': [
    {
      title: 'Way 1: Sort + Skip Same-Level Duplicates (Optimal)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& res) {
        res.push_back(path);  // save current item into result/state list
        for (int i = start; i < (int)nums.size(); i++) {
            if (i > start && nums[i] == nums[i - 1]) continue; // skip duplicate sibling
            path.push_back(nums[i]);
            dfs(nums, i + 1, path, res);  // recursively explore next branch or subproblem
            path.pop_back();
        }
    }
public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        sort(nums.begin(), nums.end());  // sort elements so duplicates or bounds sit in order
        vector<vector<int>> res; vector<int> path;
        dfs(nums, 0, path, res);
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Iterative Copy-And-Append With Offset',
      complexity: 'Time O(n · 2^n) · Space O(n · 2^n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> subsetsWithDup(vector<int>& nums) {
        sort(nums.begin(), nums.end());  // sort elements so duplicates or bounds sit in order
        vector<vector<int>> res = {{}};
        int prevEnd = 0;
        // scan through each element one step at a time
        for (int i = 0; i < (int)nums.size(); i++) {
            // For duplicate numbers, extend only subsets newly added in previous step
            int start = (i > 0 && nums[i] == nums[i - 1]) ? prevEnd : 0;
            prevEnd = res.size();
            for (int j = start; j < prevEnd; j++) {
                auto copy = res[j]; copy.push_back(nums[i]); res.push_back(move(copy));
            }
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'combination-sum-ii': [
    {
      title: 'Way 1: Sort + Skip Duplicates + Early Break (Optimal)',
      complexity: 'Time O(2^n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& c, int start, int rem, vector<int>& path, vector<vector<int>>& res) {
        if (rem == 0) { res.push_back(path); return; }
        for (int i = start; i < (int)c.size() && c[i] <= rem; i++) {
            if (i > start && c[i] == c[i - 1]) continue; // prevent duplicate combinations
            path.push_back(c[i]);
            dfs(c, i + 1, rem - c[i], path, res);
            path.pop_back();  // remove item (backtrack or advance window/queue)
        }
    }
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> res; vector<int> path;
        dfs(candidates, 0, target, path, res);  // recursively explore next branch or subproblem
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Include vs Skip-All-Equal Backtracking',
      complexity: 'Time O(2^n) · Space O(n)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    void dfs(vector<int>& c, int i, int rem, vector<int>& path, vector<vector<int>>& res) {
        if (rem == 0) { res.push_back(path); return; }
        if (i == (int)c.size() || rem < 0) return;
        path.push_back(c[i]);
        dfs(c, i + 1, rem - c[i], path, res); // take c[i]
        path.pop_back();
        while (i + 1 < (int)c.size() && c[i] == c[i + 1]) i++; // skip all equal values
        dfs(c, i + 1, rem, path, res);
    }
public:
    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> res; vector<int> path;
        dfs(candidates, 0, target, path, res);  // recursively explore next branch or subproblem
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'word-search': [
    {
      title: 'Way 1: In-Place Marking DFS (Optimal)',
      complexity: 'Time O(M · N · 4^L) · Space O(L)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    bool dfs(vector<vector<char>>& b, int r, int c, const string& w, size_t i) {
        if (i == w.size()) return true;  // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || b[r][c] != w[i]) return false;
        char saved = b[r][c]; b[r][c] = '#'; // mark visited
        bool ok = dfs(b, r + 1, c, w, i + 1) || dfs(b, r - 1, c, w, i + 1) ||
                  dfs(b, r, c + 1, w, i + 1) || dfs(b, r, c - 1, w, i + 1);
        b[r][c] = saved; // restore cell
        return ok;  // return final computed answer
    }
public:
    bool exist(vector<vector<char>>& board, string word) {
        for (int r = 0; r < (int)board.size(); r++)
            for (int c = 0; c < (int)board[0].size(); c++)
                if (dfs(board, r, c, word, 0)) return true;
        return false;
    }
};`,
    },
    {
      title: 'Way 2: Visited Boolean Grid (Non-Mutating)',
      complexity: 'Time O(M · N · 4^L) · Space O(M · N)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    bool dfs(vector<vector<char>>& b, vector<vector<bool>>& vis, int r, int c, const string& w, size_t i) {
        if (i == w.size()) return true;  // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || vis[r][c] || b[r][c] != w[i]) return false;
        vis[r][c] = true; // separate visited grid keeps board intact
        bool ok = dfs(b, vis, r + 1, c, w, i + 1) || dfs(b, vis, r - 1, c, w, i + 1) ||
                  dfs(b, vis, r, c + 1, w, i + 1) || dfs(b, vis, r, c - 1, w, i + 1);
        vis[r][c] = false;
        return ok;  // return final computed answer
    }
public:
    bool exist(vector<vector<char>>& board, string word) {
        vector<vector<bool>> vis(board.size(), vector<bool>(board[0].size(), false));
        for (int r = 0; r < (int)board.size(); r++)
            for (int c = 0; c < (int)board[0].size(); c++)
                if (dfs(board, vis, r, c, word, 0)) return true;
        return false;  // condition failed — return false
    }
};`,
    },
  ],

  'palindrome-partitioning': [
    {
      title: 'Way 1: Backtracking + Palindrome Helper (Easiest)',
      complexity: 'Time O(n · 2^n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    bool isPal(const string& s, int l, int r) {
        while (l < r) if (s[l++] != s[r--]) return false;  // advance left pointer inward
        return true;  // all checks passed — return true
    }
    void dfs(const string& s, int start, vector<string>& path, vector<vector<string>>& res) {
        if (start == (int)s.size()) { res.push_back(path); return; }
        for (int end = start; end < (int)s.size(); end++) {
            if (!isPal(s, start, end)) continue; // branch only on palindromic prefix
            path.push_back(s.substr(start, end - start + 1));
            dfs(s, end + 1, path, res);  // recursively explore next branch or subproblem
            path.pop_back();
        }
    }
public:
    vector<vector<string>> partition(string s) {
        vector<vector<string>> res; vector<string> path;
        dfs(s, 0, path, res);
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Precomputed DP Palindrome Table',
      complexity: 'Time O(n · 2^n) · Space O(n²)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    void dfs(const string& s, int start, const vector<vector<bool>>& pal,
             vector<string>& path, vector<vector<string>>& res) {
        if (start == (int)s.size()) { res.push_back(path); return; }
        for (int end = start; end < (int)s.size(); end++) {
            if (!pal[start][end]) continue; // O(1) palindrome check
            path.push_back(s.substr(start, end - start + 1));
            dfs(s, end + 1, pal, path, res);  // recursively explore next branch or subproblem
            path.pop_back();
        }
    }
public:
    vector<vector<string>> partition(string s) {
        int n = s.size();
        vector<vector<bool>> pal(n, vector<bool>(n, false));
        for (int r = 0; r < n; r++)  // loop through each row or index in sequence
            for (int l = r; l >= 0; l--)
                pal[l][r] = (s[l] == s[r]) && (r - l <= 2 || pal[l + 1][r - 1]);
        vector<vector<string>> res; vector<string> path;
        dfs(s, 0, pal, path, res);  // recursively explore next branch or subproblem
        return res;
    }
};`,
    },
  ],

  'letter-combinations-of-a-phone-number': [
    {
      title: 'Way 1: Backtracking (Optimal)',
      complexity: 'Time O(4^n · n) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    const vector<string> MAP = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    void dfs(const string& digits, size_t i, string& cur, vector<string>& res) {
        if (i == digits.size()) { res.push_back(cur); return; }
        for (char c : MAP[digits[i] - '0']) {
            cur.push_back(c); // pick letter for digit i
            dfs(digits, i + 1, cur, res);
            cur.pop_back();   // backtrack
        }
    }
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};  // early return once base or match condition is met
        vector<string> res; string cur;
        dfs(digits, 0, cur, res);  // recursively explore next branch or subproblem
        return res;
    }
};`,
    },
    {
      title: 'Way 2: Iterative Expansion (Easiest)',
      complexity: 'Time O(4^n · n) · Space O(4^n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> letterCombinations(string digits) {
        if (digits.empty()) return {};  // early return once base or match condition is met
        const vector<string> MAP = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
        vector<string> res = {""};
        for (char d : digits) {  // scan through each element one step at a time
            vector<string> next;
            for (const string& prefix : res) {
                for (char ch : MAP[d - '0']) next.push_back(prefix + ch); // append each letter
            }
            res = move(next);
        }
        return res;  // return final computed answer
    }
};`,
    },
  ],

  'n-queens': [
    {
      title: 'Way 1: Row-by-Row Backtracking With Diagonal Sets (Optimal)',
      complexity: 'Time O(n!) · Space O(n)',
      code: `#include <string>
#include <vector>
using namespace std;

class Solution {
    void dfs(int r, int n, vector<bool>& col, vector<bool>& d1, vector<bool>& d2,
             vector<string>& board, vector<vector<string>>& res) {
        if (r == n) { res.push_back(board); return; }
        for (int c = 0; c < n; c++) {  // scan through each element one step at a time
            if (col[c] || d1[r - c + n] || d2[r + c]) continue;
            col[c] = d1[r - c + n] = d2[r + c] = true; board[r][c] = 'Q';
            dfs(r + 1, n, col, d1, d2, board, res);
            col[c] = d1[r - c + n] = d2[r + c] = false; board[r][c] = '.'; // backtrack
        }
    }
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> res;
        vector<string> board(n, string(n, '.'));
        vector<bool> col(n), d1(2 * n), d2(2 * n);
        dfs(0, n, col, d1, d2, board, res);  // recursively explore next branch or subproblem
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Direct Safety Check Over Previous Rows (Easiest)',
      complexity: 'Time O(n! · n) · Space O(n)',
      code: `#include <cstdlib>
#include <string>
#include <vector>
using namespace std;

class Solution {
    bool safe(const vector<int>& q, int row, int col) {
        for (int r = 0; r < row; r++) {  // loop through each row or index in sequence
            if (q[r] == col || abs(q[r] - col) == row - r) return false; // column or diag clash
        }
        return true;  // all checks passed — return true
    }
    void dfs(int r, int n, vector<int>& q, vector<vector<string>>& res) {
        if (r == n) {
            vector<string> board(n, string(n, '.'));
            for (int i = 0; i < n; i++) board[i][q[i]] = 'Q';
            res.push_back(move(board));  // save current item into result/state list
            return;
        }
        for (int c = 0; c < n; c++) if (safe(q, r, c)) { q[r] = c; dfs(r + 1, n, q, res); }
    }
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> res; vector<int> q(n); dfs(0, n, q, res); return res;
    }
};`,
    },
  ],

  // ================= GRAPHS (13) =================
  'number-of-islands': [
    {
      title: 'Way 1: Flood-Fill DFS Sinking Land (Optimal & Easiest)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <vector>
using namespace std;

class Solution {
    void sink(vector<vector<char>>& g, int r, int c) {
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] != '1') return;
        g[r][c] = '0'; // sink visited cell
        sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);
    }
public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int r = 0; r < (int)grid.size(); r++)
            for (int c = 0; c < (int)grid[0].size(); c++)
                if (grid[r][c] == '1') { count++; sink(grid, r, c); } // new island
        return count;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Iterative BFS Queue',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        int R = grid.size(), C = grid[0].size(), count = 0;
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        for (int r = 0; r < R; r++) {  // loop through each row or index in sequence
            for (int c = 0; c < C; c++) {
                if (grid[r][c] != '1') continue;
                count++; grid[r][c] = '0';
                queue<pair<int, int>> q({{r, c}});
                while (!q.empty()) {  // process remaining nodes while queue is non-empty
                    auto [cr, cc] = q.front(); q.pop();
                    for (auto& d : dirs) {  // scan through each element one step at a time
                        int nr = cr + d[0], nc = cc + d[1];
                        if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == '1') {
                            grid[nr][nc] = '0'; q.push({nr, nc}); // mark on enqueue
                        }
                    }
                }
            }
        }
        return count;
    }
};`,
    },
  ],

  'max-area-of-island': [
    {
      title: 'Way 1: Flood-Fill DFS Counting Area (Optimal & Easiest)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    int dfs(vector<vector<int>>& g, int r, int c) {
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] != 1) return 0;
        g[r][c] = 0; // sink land cell
        return 1 + dfs(g, r + 1, c) + dfs(g, r - 1, c) + dfs(g, r, c + 1) + dfs(g, r, c - 1);
    }
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        int best = 0;
        for (int r = 0; r < (int)grid.size(); r++)
            for (int c = 0; c < (int)grid[0].size(); c++)
                if (grid[r][c] == 1) best = max(best, dfs(grid, r, c)); // track largest area
        return best;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Iterative BFS Flood Fill',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <algorithm>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int maxAreaOfIsland(vector<vector<int>>& grid) {
        int R = grid.size(), C = grid[0].size(), best = 0;
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
            if (grid[r][c] != 1) continue;
            int area = 0; grid[r][c] = 0;
            queue<pair<int, int>> q({{r, c}});  // FIFO queue for level-by-level / BFS traversal
            while (!q.empty()) {
                auto [cr, cc] = q.front(); q.pop(); area++;
                for (auto& d : dirs) {  // scan through each element one step at a time
                    int nr = cr + d[0], nc = cc + d[1];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 0; q.push({nr, nc}); // mark before pushing
                    }
                }
            }
            best = max(best, area);  // update best value seen so far
        }
        return best;
    }
};`,
    },
  ],

  'clone-graph': [
    {
      title: 'Way 1: Recursive DFS + Hash Map (Optimal & Easiest)',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `#include <unordered_map>
using namespace std;

class Solution {
    unordered_map<Node*, Node*> clones;  // hash map for fast O(1) value/index lookups
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;
        if (clones.count(node)) return clones[node]; // already cloned
        Node* copy = clones[node] = new Node(node->val); // register before recursing
        for (Node* nei : node->neighbors) copy->neighbors.push_back(cloneGraph(nei));
        return copy;
    }
};`,
    },
    {
      title: 'Way 2: Iterative BFS Graph Clone',
      complexity: 'Time O(V + E) · Space O(V)',
      code: `#include <queue>
#include <unordered_map>
using namespace std;

class Solution {
public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;  // base case: stop early when input or node is empty
        unordered_map<Node*, Node*> clones{{node, new Node(node->val)}};
        queue<Node*> q({node});  // FIFO queue for level-by-level / BFS traversal
        while (!q.empty()) {
            Node* cur = q.front(); q.pop();
            for (Node* nei : cur->neighbors) {  // scan through each element one step at a time
                if (!clones.count(nei)) {
                    clones[nei] = new Node(nei->val); // create clone on first discovery
                    q.push(nei);
                }
                clones[cur]->neighbors.push_back(clones[nei]);
            }
        }
        return clones[node];
    }
};`,
    },
  ],

  'walls-and-gates': [
    {
      title: 'Way 1: Multi-Source BFS From All Gates (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <climits>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    void wallsAndGates(vector<vector<int>>& rooms) {
        int R = rooms.size(), C = rooms[0].size();
        queue<pair<int, int>> q;  // FIFO queue for level-by-level / BFS traversal
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)
                if (rooms[r][c] == 0) q.push({r, c}); // enqueue every gate
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < R && nc < C && rooms[nr][nc] == INT_MAX) {
                    rooms[nr][nc] = rooms[r][c] + 1; // shortest distance from nearest gate
                    q.push({nr, nc});
                }
            }
        }
    }
};`,
    },
    {
      title: 'Way 2: DFS From Each Gate Updating Smaller Distances (Easiest)',
      complexity: 'Time O(G · R · C) · Space O(R · C)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(vector<vector<int>>& g, int r, int c, int d) {
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] < d) return;
        g[r][c] = d; // strictly improves or sets distance
        // recursively explore next branch or subproblem
        dfs(g, r + 1, c, d + 1); dfs(g, r - 1, c, d + 1);
        // recursively explore next branch or subproblem
        dfs(g, r, c + 1, d + 1); dfs(g, r, c - 1, d + 1);
    }
public:
    void wallsAndGates(vector<vector<int>>& rooms) {
        for (int r = 0; r < (int)rooms.size(); r++)
            for (int c = 0; c < (int)rooms[0].size(); c++)
                if (rooms[r][c] == 0) dfs(rooms, r, c, 0);
    }
};`,
    },
  ],

  'rotting-oranges': [
    {
      title: 'Way 1: Multi-Source BFS Wave Simulation (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int R = grid.size(), C = grid[0].size(), fresh = 0, mins = 0;
        queue<pair<int, int>> q;  // FIFO queue for level-by-level / BFS traversal
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) fresh++;
        }
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.empty() && fresh > 0) {
            for (int sz = q.size(); sz > 0; sz--) { // one minute wave
                auto [r, c] = q.front(); q.pop();
                for (auto& d : dirs) {  // scan through each element one step at a time
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2; fresh--; q.push({nr, nc});
                    }
                }
            }
            mins++;
        }
        return fresh == 0 ? mins : -1;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Round-by-Round Grid Scan (Easiest Without Queue)',
      complexity: 'Time O((R · C)²) · Space O(1)',
      code: `#include <vector>
using namespace std;

class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {
        int R = grid.size(), C = grid[0].size(), mins = 0;
        int dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (true) {  // repeat step until stopping condition is met
            bool changed = false;
            // loop through each row or index in sequence
            for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
                if (grid[r][c] != 2 + mins) continue; // newly rotten this minute
                for (auto& d : dirs) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nc >= 0 && nr < R && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 3 + mins; changed = true;
                    }
                }
            }
            if (!changed) break;
            mins++;
        }
        for (auto& row : grid) for (int cell : row) if (cell == 1) return -1;
        return mins;  // return final computed answer
    }
};`,
    },
  ],

  'pacific-atlantic-water-flow': [
    {
      title: 'Way 1: Uphill DFS From Both Oceans (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(vector<vector<int>>& h, int r, int c, int prev, vector<vector<bool>>& vis) {
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)h.size() || c >= (int)h[0].size() || vis[r][c] || h[r][c] < prev) return;
        vis[r][c] = true; // reachable downhill to this ocean
        dfs(h, r + 1, c, h[r][c], vis); dfs(h, r - 1, c, h[r][c], vis);
        dfs(h, r, c + 1, h[r][c], vis); dfs(h, r, c - 1, h[r][c], vis);
    }
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int R = heights.size(), C = heights[0].size();
        vector<vector<bool>> pac(R, vector<bool>(C)), atl(R, vector<bool>(C));
        for (int r = 0; r < R; r++) { dfs(heights, r, 0, 0, pac); dfs(heights, r, C - 1, 0, atl); }
        for (int c = 0; c < C; c++) { dfs(heights, 0, c, 0, pac); dfs(heights, R - 1, c, 0, atl); }
        vector<vector<int>> res;
        for (int r = 0; r < R; r++)  // loop through each row or index in sequence
            for (int c = 0; c < C; c++)
                if (pac[r][c] && atl[r][c]) res.push_back({r, c});
        return res;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Uphill BFS Queue From Both Oceans',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
    vector<vector<bool>> bfs(vector<vector<int>>& h, queue<pair<int, int>>& q, vector<vector<bool>> vis) {
        int R = h.size(), C = h[0].size(), dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {  // scan through each element one step at a time
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < R && nc < C && !vis[nr][nc] && h[nr][nc] >= h[r][c]) {
                    vis[nr][nc] = true; q.push({nr, nc}); // can flow backward to border
                }
            }
        }
        return vis;  // return final computed answer
    }
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& h) {
        int R = h.size(), C = h[0].size();
        queue<pair<int, int>> qp, qa;
        vector<vector<bool>> vp(R, vector<bool>(C)), va(R, vector<bool>(C));
        for (int r = 0; r < R; r++) { vp[r][0] = true; qp.push({r, 0}); va[r][C - 1] = true; qa.push({r, C - 1}); }
        for (int c = 0; c < C; c++) { vp[0][c] = true; qp.push({0, c}); va[R - 1][c] = true; qa.push({R - 1, c}); }
        auto pac = bfs(h, qp, vp), atl = bfs(h, qa, va);
        vector<vector<int>> res;
        for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (pac[r][c] && atl[r][c]) res.push_back({r, c});
        return res;
    }
};`,
    },
  ],

  'surrounded-regions': [
    {
      title: 'Way 1: Border DFS Marking Safe Cells (Optimal)',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <vector>
using namespace std;

class Solution {
    void mark(vector<vector<char>>& b, int r, int c) {
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || b[r][c] != 'O') return;
        b[r][c] = 'T'; // safe border-connected 'O'
        mark(b, r + 1, c); mark(b, r - 1, c); mark(b, r, c + 1); mark(b, r, c - 1);
    }
public:
    void solve(vector<vector<char>>& board) {
        int R = board.size(), C = board[0].size();
        for (int r = 0; r < R; r++) { mark(board, r, 0); mark(board, r, C - 1); }
        for (int c = 0; c < C; c++) { mark(board, 0, c); mark(board, R - 1, c); }
        for (auto& row : board)  // loop through each row or index in sequence
            for (char& ch : row)
                ch = (ch == 'T') ? 'O' : 'X'; // restore safe 'O', flip trapped 'O' to 'X'
    }
};`,
    },
    {
      title: 'Way 2: Border BFS Safe Flood',
      complexity: 'Time O(R · C) · Space O(R · C)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    void solve(vector<vector<char>>& b) {
        int R = b.size(), C = b[0].size(), dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        queue<pair<int, int>> q;
        auto addIfO = [&](int r, int c) { if (b[r][c] == 'O') { b[r][c] = 'T'; q.push({r, c}); } }; // mark safe border
        for (int r = 0; r < R; r++) { addIfO(r, 0); addIfO(r, C - 1); }
        for (int c = 0; c < C; c++) { addIfO(0, c); addIfO(R - 1, c); }
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            auto [r, c] = q.front(); q.pop();
            for (auto& d : dirs) {  // scan through each element one step at a time
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < R && nc < C && b[nr][nc] == 'O') {
                    b[nr][nc] = 'T'; q.push({nr, nc});
                }
            }
        }
        for (auto& row : b) for (char& ch : row) ch = (ch == 'T') ? 'O' : 'X'; // restore safe, flip trapped
    }
};`,
    },
  ],

  'course-schedule': [
    {
      title: 'Way 1: Kahn Topological Sort (In-Degree BFS) (Optimal)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> adj(numCourses);
        vector<int> indeg(numCourses, 0);
        for (auto& e : prerequisites) { adj[e[1]].push_back(e[0]); indeg[e[0]]++; }
        queue<int> q;  // FIFO queue for level-by-level / BFS traversal
        for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.push(i);
        int taken = 0;
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            int u = q.front(); q.pop(); taken++;
            for (int v : adj[u]) if (--indeg[v] == 0) q.push(v); // unlocked course
        }
        return taken == numCourses;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: 3-State DFS Cycle Check (Easiest Recursion)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <vector>
using namespace std;

class Solution {
    bool hasCycle(int u, vector<vector<int>>& adj, vector<int>& state) {
        if (state[u] == 1) return true;  // back-edge to active DFS path
        if (state[u] == 2) return false; // already verified safe
        state[u] = 1;
        for (int v : adj[u]) if (hasCycle(v, adj, state)) return true;
        state[u] = 2;
        return false;  // condition failed — return false
    }
public:
    bool canFinish(int n, vector<vector<int>>& prereq) {
        vector<vector<int>> adj(n);
        for (auto& e : prereq) adj[e[1]].push_back(e[0]);
        vector<int> state(n, 0);
        for (int i = 0; i < n; i++) if (hasCycle(i, adj, state)) return false;
        return true;  // all checks passed — return true
    }
};`,
    },
  ],

  'course-schedule-ii': [
    {
      title: 'Way 1: Kahn Topological Queue (Optimal)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> findOrder(int n, vector<vector<int>>& prereq) {
        vector<vector<int>> adj(n);
        vector<int> indeg(n, 0), order;
        for (auto& e : prereq) { adj[e[1]].push_back(e[0]); indeg[e[0]]++; }
        queue<int> q;  // FIFO queue for level-by-level / BFS traversal
        for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            int u = q.front(); q.pop();
            order.push_back(u); // safe to take next
            for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
        }
        return (int)order.size() == n ? order : vector<int>{};  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Post-Order DFS + Reverse',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <algorithm>
#include <vector>
using namespace std;

class Solution {
    bool dfs(int u, vector<vector<int>>& adj, vector<int>& state, vector<int>& order) {
        if (state[u] == 1) return false; // cycle detected
        if (state[u] == 2) return true;
        state[u] = 1;
        for (int v : adj[u]) if (!dfs(v, adj, state, order)) return false;
        state[u] = 2;
        order.push_back(u); // post-order pushes prerequisites after dependents
        return true;  // all checks passed — return true
    }
public:
    vector<int> findOrder(int n, vector<vector<int>>& prereq) {
        vector<vector<int>> adj(n);
        for (auto& e : prereq) adj[e[1]].push_back(e[0]);
        vector<int> state(n, 0), order;
        for (int i = 0; i < n; i++) if (!dfs(i, adj, state, order)) return {};
        reverse(order.begin(), order.end());
        return order;  // return final computed answer
    }
};`,
    },
  ],

  'graph-valid-tree': [
    {
      title: 'Way 1: Union-Find Disjoint Set (Optimal)',
      complexity: 'Time O(V · α(V)) · Space O(V)',
      code: `#include <numeric>
#include <vector>
using namespace std;

class Solution {
    int find(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
public:
    bool validTree(int n, vector<vector<int>>& edges) {
        if ((int)edges.size() != n - 1) return false; // must have exact n - 1 edges
        vector<int> p(n); iota(p.begin(), p.end(), 0);
        for (auto& e : edges) {  // scan through each element one step at a time
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a == b) return false; // cycle found
            p[a] = b;
        }
        return true;  // all checks passed — return true
    }
};`,
    },
    {
      title: 'Way 2: Edge Count + BFS Connectivity (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    bool validTree(int n, vector<vector<int>>& edges) {
        // different lengths can never match — exit early
        if ((int)edges.size() != n - 1) return false;
        vector<vector<int>> adj(n);
        for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }
        vector<bool> vis(n, false); vis[0] = true;
        queue<int> q({0});  // FIFO queue for level-by-level / BFS traversal
        int seen = 0;
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            int u = q.front(); q.pop(); seen++;
            for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.push(v); }
        }
        return seen == n; // connected + (n-1) edges guarantees a tree
    }
};`,
    },
  ],

  'number-of-connected-components-in-an-undirected-graph': [
    {
      title: 'Way 1: Union-Find Disjoint Set (Optimal)',
      complexity: 'Time O(V + E · α(V)) · Space O(V)',
      code: `#include <numeric>
#include <vector>
using namespace std;

class Solution {
    int find(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        vector<int> p(n); iota(p.begin(), p.end(), 0);
        int comps = n;
        for (auto& e : edges) {  // scan through each element one step at a time
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a != b) { p[a] = b; comps--; } // merging two components reduces count
        }
        return comps;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Adjacency List + DFS (Easiest)',
      complexity: 'Time O(V + E) · Space O(V + E)',
      code: `#include <vector>
using namespace std;

class Solution {
    void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis) {
        vis[u] = true; // mark node visited
        // recursively explore next branch or subproblem
        for (int v : adj[u]) if (!vis[v]) dfs(v, adj, vis);
    }
public:
    int countComponents(int n, vector<vector<int>>& edges) {
        vector<vector<int>> adj(n);
        for (auto& e : edges) { adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]); }
        vector<bool> vis(n, false);
        int comps = 0;
        for (int i = 0; i < n; i++) if (!vis[i]) { comps++; dfs(i, adj, vis); } // new component
        return comps;  // return final computed answer
    }
};`,
    },
  ],

  'redundant-connection': [
    {
      title: 'Way 1: Union-Find First Cycle Edge (Optimal)',
      complexity: 'Time O(n · α(n)) · Space O(n)',
      code: `#include <numeric>
#include <vector>
using namespace std;

class Solution {
    int find(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        int n = edges.size();
        vector<int> p(n + 1); iota(p.begin(), p.end(), 0);
        for (auto& e : edges) {  // scan through each element one step at a time
            int a = find(p, e[0]), b = find(p, e[1]);
            if (a == b) return e; // edge completes a cycle
            p[a] = b;
        }
        return {};  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: DFS Reachability Check (Easiest)',
      complexity: 'Time O(n²) · Space O(n)',
      code: `#include <vector>
using namespace std;

class Solution {
    bool canReach(int u, int target, vector<vector<int>>& adj, vector<bool>& vis) {
        if (u == target) return true;  // early return once base or match condition is met
        vis[u] = true;
        for (int v : adj[u]) if (!vis[v] && canReach(v, target, adj, vis)) return true;
        return false;  // condition failed — return false
    }
public:
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        vector<vector<int>> adj(edges.size() + 1);
        for (auto& e : edges) {  // scan through each element one step at a time
            vector<bool> vis(edges.size() + 1, false);
            if (canReach(e[0], e[1], adj, vis)) return e; // already connected
            adj[e[0]].push_back(e[1]); adj[e[1]].push_back(e[0]);
        }
        return {};
    }
};`,
    },
  ],

  'word-ladder': [
    {
      title: 'Way 1: Pattern-Bucket BFS Shortest Path (Optimal)',
      complexity: 'Time O(N · L²) · Space O(N · L)',
      code: `#include <queue>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        unordered_set<string> dict(wordList.begin(), wordList.end());
        if (!dict.count(endWord)) return 0;  // early return once base or match condition is met
        queue<string> q({beginWord});
        int steps = 1;
        while (!q.empty()) {  // process remaining nodes while queue is non-empty
            for (int sz = q.size(); sz > 0; sz--) {
                string cur = q.front(); q.pop();
                if (cur == endWord) return steps;
                for (size_t i = 0; i < cur.size(); i++) {
                    char orig = cur[i];
                    for (char c = 'a'; c <= 'z'; c++) { // try 26 single-letter edits
                        cur[i] = c;
                        if (dict.count(cur)) { dict.erase(cur); q.push(cur); }
                    }
                    cur[i] = orig;
                }
            }
            steps++;
        }
        return 0;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Direct One-Diff Neighbor BFS (Easiest)',
      complexity: 'Time O(N² · L) · Space O(N)',
      code: `#include <queue>
#include <string>
#include <vector>
using namespace std;

class Solution {
    bool oneDiff(const string& a, const string& b) {
        int d = 0;
        for (size_t i = 0; i < a.size(); i++) if (a[i] != b[i] && ++d > 1) return false;
        return d == 1;  // return final computed answer
    }
public:
    int ladderLength(string begin, string end, vector<string>& words) {
        vector<bool> vis(words.size(), false);
        queue<string> q({begin});  // FIFO queue for level-by-level / BFS traversal
        int steps = 1;
        while (!q.empty()) {
            for (int sz = q.size(); sz > 0; sz--) { // explore one ladder step at a time
                string cur = q.front(); q.pop();
                if (cur == end) return steps;
                for (size_t j = 0; j < words.size(); j++) {
                    if (!vis[j] && oneDiff(cur, words[j])) { vis[j] = true; q.push(words[j]); } // mark visited on push
                }
            }
            steps++;
        }
        return 0;
    }
};`,
    },
  ],

  // ================= ADVANCED GRAPHS (6) =================
  'reconstruct-itinerary': [
    {
      title: 'Way 1: Hierholzer Min-Heap DFS + Reverse (Optimal)',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `#include <algorithm>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
    unordered_map<string, priority_queue<string, vector<string>, greater<string>>> adj;
    vector<string> route;
    void dfs(const string& u) {
        auto& pq = adj[u];
        while (!pq.empty()) {
            string nxt = pq.top(); pq.pop(); // always take smallest lexical destination
            dfs(nxt);
        }
        route.push_back(u); // record airport when all outgoing tickets used
    }
public:
    vector<string> findItinerary(vector<vector<string>>& tickets) {
        for (auto& t : tickets) adj[t[0]].push(t[1]);
        dfs("JFK");  // recursively explore next branch or subproblem
        reverse(route.begin(), route.end());
        return route;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Iterative Hierholzer Stack',
      complexity: 'Time O(E log E) · Space O(E)',
      code: `#include <algorithm>
#include <queue>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<string> findItinerary(vector<vector<string>>& tickets) {
        // hash map for fast O(1) value/index lookups
        unordered_map<string, priority_queue<string, vector<string>, greater<string>>> adj;
        for (auto& t : tickets) adj[t[0]].push(t[1]);
        vector<string> st = {"JFK"}, route;
        while (!st.empty()) {  // repeat step until stopping condition is met
            string cur = st.back();
            if (!adj[cur].empty()) { st.push_back(adj[cur].top()); adj[cur].pop(); }
            else { route.push_back(cur); st.pop_back(); } // stuck -> emit in reverse
        }
        reverse(route.begin(), route.end());
        return route;  // return final computed answer
    }
};`,
    },
  ],

  'min-cost-to-connect-all-points': [
    {
      title: 'Way 1: Dense Prim MST O(V²) (Optimal)',
      complexity: 'Time O(V²) · Space O(V)',
      code: `#include <climits>
#include <cstdlib>
#include <vector>
using namespace std;

class Solution {
public:
    int minCostConnectPoints(vector<vector<int>>& pts) {
        int n = pts.size(), total = 0;
        vector<int> dist(n, INT_MAX); dist[0] = 0;
        vector<bool> inMST(n, false);
        for (int step = 0; step < n; step++) {  // scan through each element one step at a time
            int u = -1;
            // scan through each element one step at a time
            for (int i = 0; i < n; i++) if (!inMST[i] && (u == -1 || dist[i] < dist[u])) u = i;
            inMST[u] = true; total += dist[u];
            for (int v = 0; v < n; v++) if (!inMST[v]) {
                int d = abs(pts[u][0] - pts[v][0]) + abs(pts[u][1] - pts[v][1]);
                dist[v] = min(dist[v], d); // update cheapest edge into MST
            }
        }
        return total;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Kruskal Sort Edges + Union-Find (Easiest)',
      complexity: 'Time O(V² log V) · Space O(V²)',
      code: `#include <algorithm>
#include <cstdlib>
#include <numeric>
#include <tuple>
#include <vector>
using namespace std;

class Solution {
    int find(vector<int>& p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
public:
    int minCostConnectPoints(vector<vector<int>>& pts) {
        int n = pts.size();
        vector<tuple<int, int, int>> edges;
        for (int i = 0; i < n; i++)  // scan through each element one step at a time
            for (int j = i + 1; j < n; j++)
                edges.push_back({abs(pts[i][0] - pts[j][0]) + abs(pts[i][1] - pts[j][1]), i, j});
        sort(edges.begin(), edges.end()); // cheapest edges first
        vector<int> p(n); iota(p.begin(), p.end(), 0);
        int cost = 0, used = 0;
        for (auto& [w, u, v] : edges) {  // scan through each element one step at a time
            int a = find(p, u), b = find(p, v);
            if (a != b) { p[a] = b; cost += w; if (++used == n - 1) break; }
        }
        return cost;  // return final computed answer
    }
};`,
    },
  ],

  'network-delay-time': [
    {
      title: 'Way 1: Dijkstra Min-Heap (Optimal)',
      complexity: 'Time O(E log V) · Space O(V + E)',
      code: `#include <algorithm>
#include <climits>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<vector<pair<int, int>>> adj(n + 1);
        // save current item into result/state list
        for (auto& t : times) adj[t[0]].push_back({t[1], t[2]});
        vector<int> dist(n + 1, INT_MAX); dist[k] = 0;
        using P = pair<int, int>;
        priority_queue<P, vector<P>, greater<P>> pq;
        pq.push({0, k});
        while (!pq.empty()) {  // repeat step until stopping condition is met
            auto [d, u] = pq.top(); pq.pop();
            if (d > dist[u]) continue; // skip stale heap entry
            for (auto& [v, w] : adj[u]) {
                if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
            }
        }
        int ans = *max_element(dist.begin() + 1, dist.end());
        return ans == INT_MAX ? -1 : ans;  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Bellman-Ford n-1 Passes (Easiest)',
      complexity: 'Time O(V · E) · Space O(V)',
      code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    int networkDelayTime(vector<vector<int>>& times, int n, int k) {
        vector<int> dist(n + 1, INT_MAX); dist[k] = 0;
        for (int i = 0; i < n - 1; i++) {  // scan through each element one step at a time
            for (auto& t : times) {  // scan through each element one step at a time
                if (dist[t[0]] != INT_MAX && dist[t[0]] + t[2] < dist[t[1]]) {
                    dist[t[1]] = dist[t[0]] + t[2]; // relax directed edge
                }
            }
        }
        int ans = *max_element(dist.begin() + 1, dist.end());
        return ans == INT_MAX ? -1 : ans;  // return final computed answer
    }
};`,
    },
  ],

  'swim-in-rising-water': [
    {
      title: 'Way 1: Dijkstra Min-Heap Tracking Max Height (Optimal)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `#include <algorithm>
#include <queue>
#include <tuple>
#include <vector>
using namespace std;

class Solution {
public:
    int swimInWater(vector<vector<int>>& grid) {
        int n = grid.size(), dirs[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        vector<vector<bool>> vis(n, vector<bool>(n, false));
        using T = tuple<int, int, int>;
        priority_queue<T, vector<T>, greater<T>> pq;
        pq.push({grid[0][0], 0, 0}); vis[0][0] = true;
        while (!pq.empty()) {  // repeat step until stopping condition is met
            auto [t, r, c] = pq.top(); pq.pop();
            if (r == n - 1 && c == n - 1) return t; // reached destination with min max-elev
            for (auto& d : dirs) {
                int nr = r + d[0], nc = c + d[1];
                if (nr >= 0 && nc >= 0 && nr < n && nc < n && !vis[nr][nc]) {
                    vis[nr][nc] = true;
                    pq.push({max(t, grid[nr][nc]), nr, nc});  // update best value seen so far
                }
            }
        }
        return -1;  // no valid match found — return default value
    }
};`,
    },
    {
      title: 'Way 2: Binary Search Time + DFS (Easiest)',
      complexity: 'Time O(n² log n) · Space O(n²)',
      code: `#include <vector>
using namespace std;

class Solution {
    bool ok(vector<vector<int>>& g, int r, int c, int t, vector<vector<bool>>& vis) {
        int n = g.size();
        // early return once base or match condition is met
        if (r < 0 || c < 0 || r >= n || c >= n || vis[r][c] || g[r][c] > t) return false;
        if (r == n - 1 && c == n - 1) return true;
        vis[r][c] = true;
        return ok(g, r + 1, c, t, vis) || ok(g, r - 1, c, t, vis) ||
               ok(g, r, c + 1, t, vis) || ok(g, r, c - 1, t, vis);
    }
public:
    int swimInWater(vector<vector<int>>& grid) {
        int n = grid.size(), l = grid[0][0], r = n * n - 1;
        while (l < r) {  // keep narrowing search range until pointers meet
            int mid = l + (r - l) / 2;
            vector<vector<bool>> vis(n, vector<bool>(n, false));
            if (ok(grid, 0, 0, mid, vis)) r = mid; else l = mid + 1; // lower bound
        }
        return l;  // return final computed answer
    }
};`,
    },
  ],

  'alien-dictionary': [
    {
      title: 'Way 1: Kahn Topological Sort (Optimal)',
      complexity: 'Time O(C) · Space O(1)',
      code: `#include <algorithm>
#include <queue>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
public:
    string alienOrder(vector<string>& words) {
        unordered_map<char, unordered_set<char>> adj;
        unordered_map<char, int> indeg;  // hash map for fast O(1) value/index lookups
        for (const string& w : words) for (char c : w) indeg[c] = 0;
        for (size_t i = 0; i + 1 < words.size(); i++) {
            const string &a = words[i], &b = words[i + 1];
            size_t minL = min(a.size(), b.size()), k = 0;  // update best value seen so far
            while (k < minL && a[k] == b[k]) k++;
            if (k == minL && a.size() > b.size()) return ""; // invalid prefix order
            if (k < minL && !adj[a[k]].count(b[k])) {
                adj[a[k]].insert(b[k]); indeg[b[k]]++;
            }
        }
        queue<char> q;  // FIFO queue for level-by-level / BFS traversal
        for (auto& [c, deg] : indeg) if (deg == 0) q.push(c);
        string res;
        while (!q.empty()) {
            char u = q.front(); q.pop(); res += u;
            for (char v : adj[u]) if (--indeg[v] == 0) q.push(v);
        }
        return res.size() == indeg.size() ? res : "";
    }
};`,
    },
    {
      title: 'Way 2: 3-Color Post-Order DFS',
      complexity: 'Time O(C) · Space O(1)',
      code: `#include <algorithm>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;

class Solution {
    bool hasCycle(char u, unordered_map<char, unordered_set<char>>& adj,
                  unordered_map<char, int>& state, string& out) {
        if (state[u] == 1) return true;  // cycle detected
        if (state[u] == 2) return false;
        state[u] = 1;
        for (char v : adj[u]) if (hasCycle(v, adj, state, out)) return true;
        state[u] = 2; out += u;
        return false;  // condition failed — return false
    }
public:
    string alienOrder(vector<string>& words) {
        unordered_map<char, unordered_set<char>> adj;
        unordered_map<char, int> state;  // hash map for fast O(1) value/index lookups
        for (auto& w : words) for (char c : w) state[c] = 0;
        for (size_t i = 0; i + 1 < words.size(); i++) {
            const string &a = words[i], &b = words[i + 1];
            size_t k = 0; while (k < a.size() && k < b.size() && a[k] == b[k]) k++;
            if (k == b.size() && a.size() > b.size()) return "";
            if (k < a.size() && k < b.size()) adj[a[k]].insert(b[k]);
        }
        string out;
        for (auto& [c, _] : state) if (hasCycle(c, adj, state, out)) return "";
        reverse(out.begin(), out.end());
        return out;  // return final computed answer
    }
};`,
    },
  ],

  'cheapest-flights-within-k-stops': [
    {
      title: 'Way 1: Bellman-Ford K + 1 Passes (Optimal & Clean)',
      complexity: 'Time O(K · E) · Space O(n)',
      code: `#include <algorithm>
#include <climits>
#include <vector>
using namespace std;

class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        vector<int> dist(n, INT_MAX); dist[src] = 0;
        for (int step = 0; step <= k; step++) {  // scan through each element one step at a time
            vector<int> next = dist; // snapshot previous stop layer
            for (auto& f : flights) {  // scan through each element one step at a time
                if (dist[f[0]] != INT_MAX) {
                    next[f[1]] = min(next[f[1]], dist[f[0]] + f[2]);
                }
            }
            dist = move(next);
        }
        return dist[dst] == INT_MAX ? -1 : dist[dst];  // return final computed answer
    }
};`,
    },
    {
      title: 'Way 2: Level-by-Level BFS With Cost Pruning (Easiest)',
      complexity: 'Time O(K · E) · Space O(V + E)',
      code: `#include <climits>
#include <queue>
#include <vector>
using namespace std;

class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        vector<vector<pair<int, int>>> adj(n);
        // save current item into result/state list
        for (auto& f : flights) adj[f[0]].push_back({f[1], f[2]});
        vector<int> best(n, INT_MAX); best[src] = 0;
        queue<pair<int, int>> q({{src, 0}});  // FIFO queue for level-by-level / BFS traversal
        for (int stops = 0; stops <= k && !q.empty(); stops++) {
            for (int sz = q.size(); sz > 0; sz--) {
                auto [u, cost] = q.front(); q.pop();
                for (auto& [v, w] : adj[u]) {
                    if (cost + w < best[v]) { // only propagate strictly cheaper path
                        best[v] = cost + w;
                        q.push({v, best[v]});
                    }
                }
            }
        }
        return best[dst] == INT_MAX ? -1 : best[dst];  // return final computed answer
    }
};`,
    },
  ],
};
