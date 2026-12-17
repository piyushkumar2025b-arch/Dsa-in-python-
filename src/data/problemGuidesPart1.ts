export interface ProblemGuide {
  simpleDescription: string;
  easySteps: string[];
}

export const PROBLEM_GUIDES_PART_1: Record<string, ProblemGuide> = {
  // ================= ARRAYS & HASHING (9) =================
  'contains-duplicate': {
    simpleDescription:
      'You are given a list of numbers. Return True if any number shows up more than once, or False if every number is unique. Example: [1, 2, 3, 1] -> True.',
    easySteps: [
      'Create an empty set (like a notebook of numbers you have already seen).',
      'Walk through the list one number at a time.',
      'Before writing a number down, check if it is already in your set — if yes, return True right away.',
      'If you finish the whole list without any repeats, return False.',
    ],
  },
  'valid-anagram': {
    simpleDescription:
      'You are given two words s and t. Check if t can be built by rearranging the exact same letters of s (same letters, same counts). Example: "anagram" and "nagaram" -> True.',
    easySteps: [
      'First check if both strings have the same length — if not, they can never be anagrams.',
      'Count how many times each letter appears in s and in t (or sort both words alphabetically).',
      'Compare the two letter counts (or the two sorted strings).',
      'If every letter count matches 100%, return True; otherwise return False.',
    ],
  },
  'two-sum': {
    simpleDescription:
      'You are given a list of numbers and a target sum. Find the positions (indices) of the two numbers that add up to the target. Example: nums = [2, 7, 11, 15], target = 9 -> [0, 1].',
    easySteps: [
      'Keep a dictionary (map) that remembers each number you already walked past and its index.',
      'At each number n, calculate the missing partner you need: diff = target - n.',
      'Check if diff is already saved in your dictionary — if yes, return [saved_index, current_index].',
      'If not, save the current number n -> current_index in the dictionary and move to the next number.',
    ],
  },
  'group-anagrams': {
    simpleDescription:
      'You are given a list of words. Group together all words that use the exact same letters in any order. Example: ["eat", "tea", "tan", "ate", "nat", "bat"] -> [["eat","tea","ate"], ["tan","nat"], ["bat"]].',
    easySteps: [
      'Pick a shared "label" so any two anagrams get the exact same label (either sort the word\'s letters or count its 26 letters).',
      'Make an empty dictionary where each label points to a list of matching words.',
      'For each word, compute its label and drop the word into that label\'s bucket.',
      'At the end, return all the buckets as a list of groups.',
    ],
  },
  'top-k-frequent-elements': {
    simpleDescription:
      'You are given a list of numbers and a number k. Return the k numbers that show up the most times. Example: nums = [1, 1, 1, 2, 2, 3], k = 2 -> [1, 2].',
    easySteps: [
      'Count how many times each number appears using a frequency map.',
      'Create empty buckets numbered from 0 up to len(nums) so bucket[freq] holds numbers that appeared freq times.',
      'Place every unique number into the bucket matching its count.',
      'Walk backwards from the highest bucket down to 1, collecting numbers until you have k of them.',
    ],
  },
  'product-of-array-except-self': {
    simpleDescription:
      'You are given a list of numbers. Build a new list where each slot holds the product of all other numbers except the one at that slot, without using division. Example: [1, 2, 3, 4] -> [24, 12, 8, 6].',
    easySteps: [
      'Create an answer array filled with 1s of the same length as nums.',
      'Walk left to right while keeping a running "left product" — store the product of everything to the left of index i.',
      'Walk right to left while keeping a running "right product" — multiply each slot by the product of everything to its right.',
      'Now every slot equals (left product) × (right product), which skips nums[i] itself.',
    ],
  },
  'valid-sudoku': {
    simpleDescription:
      'You are given a 9×9 Sudoku board that is partly filled. Check whether the filled numbers break any Sudoku rule (no repeats in any row, column, or 3×3 box).',
    easySteps: [
      'Keep 9 sets for rows, 9 sets for columns, and 9 sets for the 3×3 boxes.',
      'Loop over every cell (r, c) on the board and skip empty "." cells.',
      'Compute which 3×3 box this cell sits in using (r // 3, c // 3).',
      'If the digit is already in that row, column, or box set, return False; otherwise add it and keep going.',
    ],
  },
  'encode-and-decode-strings': {
    simpleDescription:
      'Pack a list of strings into one single string (encode), and unpack that single string back into the exact original list (decode), even if the strings contain spaces, commas, or "#" symbols.',
    easySteps: [
      'For encoding, write each string\'s length followed by a "#" symbol, then the string itself (like "4#love").',
      'Join all those tagged pieces together into one big string.',
      'For decoding, start at index i = 0 and read digits until you hit "#".',
      'Convert those digits to an integer length L, slice the next L characters as one word, and jump i forward by L.',
    ],
  },
  'longest-consecutive-sequence': {
    simpleDescription:
      'You are given an unsorted list of integers. Find the length of the longest chain of consecutive numbers (like 1, 2, 3, 4) in O(n) time. Example: [100, 4, 200, 1, 3, 2] -> 4.',
    easySteps: [
      'Put all numbers into a set so checking any number takes O(1) time.',
      'Loop through each number in the set and ask: is (n - 1) also in the set?',
      'If (n - 1) exists, skip n because n is in the middle of a streak, not the start.',
      'If (n - 1) does NOT exist, n is the start of a streak — count n + 1, n + 2, ... as long as they are in the set and track the longest streak.',
    ],
  },

  // ================= TWO POINTERS (5) =================
  'valid-palindrome': {
    simpleDescription:
      'You are given a text string that may have spaces, commas, or mixed capital letters. Ignore everything except letters and digits, and check if it reads the same forwards and backwards. Example: "A man, a plan, a canal: Panama" -> True.',
    easySteps: [
      'Place one pointer at the start (left) and one pointer at the end (right).',
      'Move left forward if it points to punctuation or space; move right backward if it points to punctuation or space.',
      'Compare the lowercased characters at left and right — if they differ, return False.',
      'Move both pointers inward until they meet in the middle; if all matched, return True.',
    ],
  },
  'two-sum-ii': {
    simpleDescription:
      'You are given a sorted list of numbers and a target. Find the 1-based positions of the two numbers that add up to the target without using extra map space. Example: [2, 7, 11, 15], target = 9 -> [1, 2].',
    easySteps: [
      'Start a left pointer at index 0 (smallest) and a right pointer at the end (largest).',
      'Add the two values: total = nums[left] + nums[right].',
      'If total is too small, move left one step right to make the sum bigger; if too big, move right one step left to make it smaller.',
      'When total equals target, return [left + 1, right + 1].',
    ],
  },
  '3sum': {
    simpleDescription:
      'You are given a list of numbers. Find all unique groups of 3 numbers from the list that add up to 0. Example: [-1, 0, 1, 2, -1, -4] -> [[-1, -1, 2], [-1, 0, 1]].',
    easySteps: [
      'Sort the array from smallest to largest so duplicates sit together and two pointers work cleanly.',
      'Loop over each index i as the fixed first number (skip duplicate first numbers).',
      'Use two pointers (left = i + 1, right = end) to find pairs whose sum equals -nums[i].',
      'Whenever you find a valid triplet, save it and skip any repeated left/right values so no duplicate triplets appear.',
    ],
  },
  'container-with-most-water': {
    simpleDescription:
      'You are given vertical lines of different heights. Pick two lines that together with the floor hold the maximum amount of water (width × shorter height). Example: [1, 8, 6, 2, 5, 4, 8, 3, 7] -> 49.',
    easySteps: [
      'Start with the widest possible tank: left = 0 and right = last index.',
      'Calculate area = (right - left) × min(height[left], height[right]) and update your best answer.',
      'Notice the shorter wall limits the water level — keeping it and shrinking width can never beat the current height.',
      'Move the pointer pointing to the shorter wall inward, and repeat until left meets right.',
    ],
  },
  'trapping-rain-water': {
    simpleDescription:
      'You are given an elevation map of bars (width 1 each). Calculate how many units of rainwater can stay trapped in the valleys between taller bars after rain. Example: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1] -> 6.',
    easySteps: [
      'Put a left pointer at 0 and a right pointer at the end, tracking leftMax and rightMax walls seen so far.',
      'Compare leftMax and rightMax: the smaller wall guarantees how high water can fill on that side.',
      'Move the side with the smaller max inward, update that side\'s max, and add (sideMax - currentHeight) to trapped water.',
      'Keep stepping inward until left meets right and return the total water.',
    ],
  },

  // ================= SLIDING WINDOW (6) =================
  'best-time-to-buy-and-sell-stock': {
    simpleDescription:
      'You are given daily stock prices. Pick one day to buy and a later day to sell to get the biggest possible profit (or 0 if prices only drop). Example: [7, 1, 5, 3, 6, 4] -> 5 (buy at 1, sell at 6).',
    easySteps: [
      'Keep track of the cheapest buying price you have seen so far (start with the first day).',
      'Walk through each day\'s price from left to right.',
      'If today\'s price is cheaper than your best buy price, update your best buy price to today.',
      'Otherwise, calculate today\'s profit (today - minBuy) and keep the maximum profit seen.',
    ],
  },
  'longest-substring-without-repeating-characters': {
    simpleDescription:
      'You are given a string s. Find the length of the longest continuous piece (substring) where every character is unique. Example: "abcabcbb" -> 3 ("abc").',
    easySteps: [
      'Maintain a sliding window [left .. right] and a set/map of characters currently inside the window.',
      'Expand right one character at a time.',
      'If s[right] is already inside the window, shrink from the left (removing s[left] and advancing left) until the duplicate is gone.',
      'Add s[right] and update maxLength = max(maxLength, right - left + 1).',
    ],
  },
  'longest-repeating-character-replacement': {
    simpleDescription:
      'You are given an uppercase string and a budget k. You may change at most k characters to any letter so that a continuous substring becomes all the same letter. Return the longest possible length. Example: "AABABBA", k = 1 -> 4.',
    easySteps: [
      'Keep a sliding window [left .. right] and count how often each letter appears inside it.',
      'Remember maxFreq = count of the most common letter inside the current window.',
      'The number of characters you would need to replace is (window length - maxFreq). If that exceeds k, move left forward by 1.',
      'Record the largest valid window length seen across the scan.',
    ],
  },
  'permutation-in-string': {
    simpleDescription:
      'You are given two strings s1 and s2. Check if any continuous window in s2 of length len(s1) is a scrambled version (anagram) of s1. Example: s1 = "ab", s2 = "eidbaooo" -> True ("ba").',
    easySteps: [
      'If s1 is longer than s2, return False immediately.',
      'Count the letter frequencies of s1 and the first len(s1) letters of s2.',
      'Slide a fixed-size window across s2: add the new right letter and remove the old left letter.',
      'Whenever the window\'s letter counts match s1\'s letter counts, return True.',
    ],
  },
  'minimum-window-substring': {
    simpleDescription:
      'You are given strings s and t. Find the shortest continuous piece of s that contains every character of t (with the right counts). Example: s = "ADOBECODEBANC", t = "ABC" -> "BANC".',
    easySteps: [
      'Count how many of each character t needs.',
      'Expand right across s until your sliding window covers every required character count from t.',
      'Once valid, try shrinking from left as far as possible while the window still covers t, saving the shortest window found.',
      'Repeat expanding right and shrinking left until the end of s.',
    ],
  },
  'sliding-window-maximum': {
    simpleDescription:
      'You are given an array of numbers and a window size k. Slide the window one step at a time from left to right and return the biggest number inside the window at each position. Example: [1,3,-1,-3,5,3,6,7], k=3 -> [3,3,5,5,6,7].',
    easySteps: [
      'Use a deque (double-ended queue) that stores array indices in decreasing value order — so the front is always the window\'s max.',
      'Before pushing index r, pop indices from the back whose values are smaller than or equal to nums[r] (they can never be the max again).',
      'If the front index is outside the left edge of the window (front <= r - k), pop it from the front.',
      'Once the window reaches size k (r >= k - 1), append nums[deque[0]] to the answer.',
    ],
  },

  // ================= STACK (7) =================
  'valid-parentheses': {
    simpleDescription:
      'You are given a string made of (, ), {, }, [, ]. Check if every opening bracket is closed by the matching type in the right nested order. Example: "()[]{}" -> True, "(]" -> False.',
    easySteps: [
      'Make a map pairing each closing bracket to its opening bracket (e.g. ")" -> "(").',
      'Walk through each character in the string with an empty stack.',
      'If it is an opening bracket, push it onto the stack; if it is a closing bracket, check that the top of the stack matches and pop it.',
      'After the loop, return True only if the stack is completely empty.',
    ],
  },
  'min-stack': {
    simpleDescription:
      'Build a normal stack that supports push, pop, and top, plus a getMin() method that instantly returns the smallest number currently in the stack in O(1) time.',
    easySteps: [
      'Keep two stacks: one for normal values and a second stack that tracks the running minimum at each height.',
      'When pushing x, push x onto the value stack, and push min(x, currentMin) onto the min stack.',
      'When popping, pop from both stacks at the same time so they stay in sync.',
      'getMin() simply peeks at the top of the min stack.',
    ],
  },
  'evaluate-reverse-polish-notation': {
    simpleDescription:
      'Evaluate a math expression written in Reverse Polish (postfix) order, where operators come right after their two numbers. Example: ["2", "1", "+", "3", "*"] -> (2 + 1) * 3 = 9.',
    easySteps: [
      'Walk through each token in the list from left to right.',
      'If the token is a number, convert it to an integer and push it onto a stack.',
      'If it is +, -, *, or /, pop two numbers (remember the second popped is the LEFT number and first popped is RIGHT).',
      'Compute left op right (truncating division toward zero) and push the result back onto the stack.',
    ],
  },
  'generate-parentheses': {
    simpleDescription:
      'You are given a number n. Generate every valid string made of n pairs of "(" and ")" where brackets never close before they open. Example: n = 2 -> ["(())", "()()"].',
    easySteps: [
      'Build strings recursively while tracking openCount and closeCount used so far.',
      'If openCount < n, you are allowed to add "(" and recurse.',
      'If closeCount < openCount, you are allowed to add ")" and recurse.',
      'Whenever both openCount and closeCount equal n, save the completed string.',
    ],
  },
  'daily-temperatures': {
    simpleDescription:
      'You are given daily temperatures. For each day, find how many days you must wait until a warmer day arrives (or 0 if none comes). Example: [73, 74, 75, 71, 69, 72, 76, 73] -> [1, 1, 4, 2, 1, 1, 0, 0].',
    easySteps: [
      'Create an answer array filled with 0s and an empty stack holding indices of days still waiting for warmer weather.',
      'Loop over each day i with temperature t.',
      'While the stack is non-empty and today is warmer than the day at the top of the stack, pop that older day and set ans[prevDay] = i - prevDay.',
      'Push today\'s index i onto the stack so it waits for a future warmer day.',
    ],
  },
  'car-fleet': {
    simpleDescription:
      'Cars start at different positions with different speeds heading toward the same target finish line. Faster cars behind slower cars catch up and form a single fleet. Count how many fleets arrive at the target.',
    easySteps: [
      'Pair every car\'s (position, speed) and sort cars from closest to the target to farthest away.',
      'For each car, calculate the time needed to reach the finish line: (target - position) / speed.',
      'Walk down the sorted list and keep a stack (or just track the slowest arrival time seen so far).',
      'If a trailing car arrives in less or equal time than the fleet ahead, it merges; if strictly slower, it starts a new fleet.',
    ],
  },
  'largest-rectangle-in-histogram': {
    simpleDescription:
      'You are given bar heights of width 1 side by side like a bar chart. Find the area of the biggest rectangle that fits completely inside the bars. Example: [2, 1, 5, 6, 2, 3] -> 10.',
    easySteps: [
      'Keep a monotonic increasing stack holding (startIndex, height) for bars that can still stretch right.',
      'When a shorter bar arrives, taller bars on the stack cannot stretch further — pop them and compute their rectangle area.',
      'The popped taller bar could stretch backward to its saved startIndex and forward to the current index i.',
      'After the loop, compute areas for any remaining bars on the stack extending all the way to the end.',
    ],
  },

  // ================= BINARY SEARCH (7) =================
  'binary-search': {
    simpleDescription:
      'You are given a sorted list of numbers and a target value. Find the index of target in O(log n) steps by repeatedly cutting the search range in half, or return -1 if missing.',
    easySteps: [
      'Set two boundaries: left = 0 and right = len(nums) - 1.',
      'While left <= right, pick the middle index mid = (left + right) // 2.',
      'If nums[mid] == target, return mid; if nums[mid] < target, ignore the left half (left = mid + 1).',
      'Otherwise ignore the right half (right = mid - 1). Return -1 if the loop ends.',
    ],
  },
  'search-a-2d-matrix': {
    simpleDescription:
      'You are given a grid where every row is sorted and each row starts bigger than the end of the previous row. Decide whether a target number exists inside the grid.',
    easySteps: [
      'Treat the m × n grid like one single sorted list of length m * n.',
      'Run standard binary search from index 0 to (m * n) - 1.',
      'Convert any 1D index mid back into grid coordinates using row = mid // cols and col = mid % cols.',
      'Compare matrix[row][col] with target and shrink left or right accordingly.',
    ],
  },
  'koko-eating-bananas': {
    simpleDescription:
      'Koko has piles of bananas and h hours before guards return. If she eats k bananas per hour (at most one pile per hour), find the smallest integer speed k that lets her finish all piles in time.',
    easySteps: [
      'The slowest possible speed is 1 banana/hour, and the fastest needed is max(piles).',
      'Pick a middle speed mid with binary search.',
      'Calculate total hours needed at speed mid by summing ceil(pile / mid) for every pile.',
      'If totalHours <= h, mid works — try an even slower speed (right = mid - 1); otherwise raise speed (left = mid + 1).',
    ],
  },
  'find-minimum-in-rotated-sorted-array': {
    simpleDescription:
      'A sorted list of unique numbers was rotated (shifted) around a pivot, like [3, 4, 5, 1, 2]. Find the smallest number in O(log n) time.',
    easySteps: [
      'Set left = 0 and right = len(nums) - 1.',
      'While left < right, look at the middle element nums[mid] and compare it to nums[right].',
      'If nums[mid] > nums[right], the sorted wrap-around drop happened on the right half, so set left = mid + 1.',
      'Otherwise the minimum is at mid or to its left, so set right = mid. When left == right, return nums[left].',
    ],
  },
  'search-in-rotated-sorted-array': {
    simpleDescription:
      'A sorted list was rotated at some pivot (e.g. [4, 5, 6, 7, 0, 1, 2]). Search for target in O(log n) time and return its index or -1.',
    easySteps: [
      'Use binary search with left = 0 and right = len(nums) - 1.',
      'At mid, at least one half ([left..mid] or [mid..right]) is guaranteed to be smoothly sorted.',
      'Check which half is sorted by comparing nums[left] <= nums[mid].',
      'If target lies inside the sorted half\'s range, search there; otherwise search the other half.',
    ],
  },
  'time-based-key-value-store': {
    simpleDescription:
      'Build a key-value store where each set(key, value, timestamp) saves a version at that time, and get(key, timestamp) returns the value at or right before that timestamp.',
    easySteps: [
      'Store a list of (timestamp, value) pairs for each key inside a dictionary.',
      'Because set calls arrive with strictly increasing timestamps, each key\'s list stays automatically sorted.',
      'On get(key, timestamp), look up the list for that key (return "" if missing).',
      'Run binary search on the list to find the largest timestamp <= requested timestamp.',
    ],
  },
  'median-of-two-sorted-arrays': {
    simpleDescription:
      'You are given two sorted lists of numbers. Find the middle (median) value as if both lists were combined and sorted, in O(log(min(m, n))) time.',
    easySteps: [
      'Always binary search on the shorter array so the partition math stays bounded.',
      'Try cutting the shorter array at i; the matching cut j in the longer array is automatically half - i.',
      'Check that all left-half numbers are <= all right-half numbers (A_left <= B_right and B_left <= A_right).',
      'Once valid, return max(left) if total length is odd, or average of max(left) and min(right) if even.',
    ],
  },

  // ================= LINKED LIST (11) =================
  'reverse-linked-list': {
    simpleDescription:
      'You are given the head of a singly linked list like 1 -> 2 -> 3. Flip all arrows backwards so it becomes 3 -> 2 -> 1 and return the new head.',
    easySteps: [
      'Start with prev = None and curr = head.',
      'Before changing curr.next, save the rest of the list in nxt = curr.next.',
      'Flip curr.next to point backward to prev.',
      'Shift prev = curr and curr = nxt until curr reaches None, then return prev.',
    ],
  },
  'merge-two-sorted-lists': {
    simpleDescription:
      'You are given two sorted linked lists. Weave their nodes together into one single sorted linked list without creating brand-new values. Example: 1->2->4 and 1->3->4 -> 1->1->2->3->4->4.',
    easySteps: [
      'Create a dummy placeholder node and a tail pointer starting at dummy.',
      'While both lists still have nodes, compare list1.val and list2.val.',
      'Attach the smaller node to tail.next and advance that list and tail forward.',
      'When one list runs out, attach the remaining tail of the other list and return dummy.next.',
    ],
  },
  'reorder-list': {
    simpleDescription:
      'Fold a linked list from outside-in: turn L0 -> L1 -> L2 -> ... -> Ln into L0 -> Ln -> L1 -> Ln-1 -> ... by changing links in-place.',
    easySteps: [
      'Use slow and fast pointers to locate the middle of the linked list.',
      'Split the list at the middle and reverse the entire second half.',
      'Walk along the first half and reversed second half together.',
      'Alternately weave one node from the first half, then one node from the reversed second half.',
    ],
  },
  'remove-nth-node-from-end-of-list': {
    simpleDescription:
      'Delete the n-th node counting backwards from the tail of a linked list in a single pass. Example: 1->2->3->4->5, n = 2 -> 1->2->3->5.',
    easySteps: [
      'Attach a dummy node before head so removing the very first node works smoothly.',
      'Start both slow and fast pointers at dummy, then walk fast forward by n steps.',
      'Move both slow and fast together one step at a time until fast reaches the very last node.',
      'Now slow sits right before the node to remove — skip over it with slow.next = slow.next.next.',
    ],
  },
  'copy-list-with-random-pointer': {
    simpleDescription:
      'Clone a linked list where each node has both a next pointer and a random pointer pointing anywhere in the list (or None). Every copied node must point only to copied nodes.',
    easySteps: [
      'Create a dictionary mapping each original node -> its new copy (starting with {None: None}).',
      'First pass: create a plain copy of every node and store oldNode -> newNode in the map.',
      'Second pass: wire copy.next = map[old.next] and copy.random = map[old.random].',
      'Return map[head].',
    ],
  },
  'add-two-numbers': {
    simpleDescription:
      'Two big integers are stored backwards in linked lists (e.g. 2->4->3 means 342). Add them digit by digit and return the sum as a backwards linked list.',
    easySteps: [
      'Create a dummy head and a carry variable starting at 0.',
      'Loop while l1 exists, l2 exists, or carry > 0.',
      'Add l1.val (or 0) + l2.val (or 0) + carry; create a new node with (total % 10) and update carry = total // 10.',
      'Move the pointers forward and return dummy.next when finished.',
    ],
  },
  'linked-list-cycle': {
    simpleDescription:
      'Decide if a linked list loops back into itself forever instead of ending at None.',
    easySteps: [
      'Place two pointers at head: slow moves 1 step per turn, fast moves 2 steps per turn.',
      'Loop while fast and fast.next are not None.',
      'Inside the loop, advance slow by 1 and fast by 2 — if there is a loop, fast will lap slow and slow == fast.',
      'If fast hits None, there is no cycle, so return False.',
    ],
  },
  'find-the-duplicate-number': {
    simpleDescription:
      'You are given n + 1 numbers between 1 and n, so at least one number repeats. Find that repeating number without modifying the array and using only O(1) extra memory.',
    easySteps: [
      'Picture each index i pointing to nums[i] like a linked list — the repeated number creates a cycle entrance.',
      'Move slow = nums[slow] and fast = nums[nums[fast]] until they meet inside the loop.',
      'Reset a new pointer slow2 = 0 while keeping slow at the meeting spot.',
      'Advance both slow and slow2 one step at a time — where they collide is the duplicate number.',
    ],
  },
  'lru-cache': {
    simpleDescription:
      'Design a fixed-capacity cache with O(1) get(key) and put(key, value). Whenever it gets full, kick out the Least Recently Used key.',
    easySteps: [
      'Use a dictionary for O(1) key lookup plus a doubly linked list ordered from least recent (left) to most recent (right).',
      'Whenever you get(key), move that node to the most-recent end and return its value.',
      'Whenever you put(key, val), insert or update the node and move it to the most-recent end.',
      'If size exceeds capacity, unlink the node at the least-recent end and delete its key from the dictionary.',
    ],
  },
  'merge-k-sorted-lists': {
    simpleDescription:
      'You are given k sorted linked lists. Merge all of them together into one single sorted linked list.',
    easySteps: [
      'Either merge lists in pairs repeatedly (like merge sort), or push the head of every non-empty list into a min-heap.',
      'When using the min-heap, pop the smallest node across all lists and attach it to your result tail.',
      'If that popped node has a .next node, push .next into the min-heap.',
      'Repeat until the heap is empty and return dummy.next.',
    ],
  },
  'reverse-nodes-in-k-group': {
    simpleDescription:
      'Reverse a linked list in chunks of k nodes at a time. If fewer than k nodes remain at the end, leave those final nodes in their original order. Example: 1->2->3->4->5, k=2 -> 2->1->4->3->5.',
    easySteps: [
      'Use a dummy node before head and find whether at least k nodes remain ahead.',
      'If fewer than k nodes remain, stop and return dummy.next.',
      'Otherwise reverse exactly k nodes in that chunk and stitch the chunk back between the previous tail and next chunk.',
      'Move your groupPrev pointer to the tail of the flipped chunk and repeat.',
    ],
  },
};
