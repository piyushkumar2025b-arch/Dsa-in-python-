import type { ProblemGuide } from './problemGuidesPart1';

export const PROBLEM_GUIDES_PART_3: Record<string, ProblemGuide> = {
  // ================= 1-D DYNAMIC PROGRAMMING (12) =================
  'climbing-stairs': {
    simpleDescription:
      'You are climbing n stairs and can take 1 or 2 steps at a time. Count how many different ways you can reach the top. Example: n = 3 -> 3 ways (1+1+1, 1+2, 2+1).',
    easySteps: [
      'Notice you can reach step i only from step (i - 1) or step (i - 2).',
      'So ways(i) = ways(i - 1) + ways(i - 2) — the Fibonacci sequence!',
      'Start with two variables representing step 1 (1 way) and step 2 (2 ways).',
      'Loop from 3 up to n updating prev1 and prev2, then return the final count.',
    ],
  },
  'min-cost-climbing-stairs': {
    simpleDescription:
      'Every stair has a toll cost[i]. After paying, you may step forward 1 or 2 stairs. You can start free at stair 0 or stair 1. Find the cheapest total cost to pass the top.',
    easySteps: [
      'Let dp[i] be the cheapest total cost to reach and step off stair i (or start from the top backward).',
      'Walk forward from index 2: the cost to pay at stair i is cost[i] + min(prev1, prev2).',
      'Only keep the last two costs instead of a whole array.',
      'At the end, return min(prev1, prev2) because either of the last two stairs reaches the top.',
    ],
  },
  'house-robber': {
    simpleDescription:
      'Houses in a row each hold nums[i] cash, but stealing from two neighboring houses triggers the alarm. Find the maximum money you can take in one night.',
    easySteps: [
      'At each house i, you have two choices: rob it (take money + best from i - 2) or skip it (keep best from i - 1).',
      'Track just two numbers: rob1 (best up to 2 houses ago) and rob2 (best up to 1 house ago).',
      'For each house n, compute newBest = max(rob2, rob1 + n).',
      'Shift rob1 = rob2 and rob2 = newBest, and return rob2 at the end.',
    ],
  },
  'house-robber-ii': {
    simpleDescription:
      'Same rule as House Robber, except the houses are arranged in a circle — so the first and last house are neighbors and cannot both be robbed.',
    easySteps: [
      'Handle the 1-house edge case by returning nums[0].',
      'Break the circle into two normal straight lines: either skip the last house (nums[:-1]) OR skip the first house (nums[1:]).',
      'Run the standard House Robber helper on both slices.',
      'Return the larger result of the two.',
    ],
  },
  'longest-palindromic-substring': {
    simpleDescription:
      'Find the longest continuous piece inside string s that reads the same forwards and backwards. Example: "babad" -> "bab" (or "aba").',
    easySteps: [
      'Remember every palindrome grows symmetrically outward from a center.',
      'Loop over every index i and expand outward twice: once for odd length (i, i) and once for even length (i, i + 1).',
      'While left >= 0, right < len(s), and s[left] == s[right], stretch left-- and right++.',
      'Whenever you find a longer palindrome, save its [left..right] bounds.',
    ],
  },
  'palindromic-substrings': {
    simpleDescription:
      'Count how many total substrings inside string s are palindromes (every single character counts as 1). Example: "aaa" -> 6.',
    easySteps: [
      'Treat each index i as a potential center.',
      'Expand outward from odd center (i, i) — every time s[l] == s[r], add 1 to count and widen outward.',
      'Repeat expanding outward from even center (i, i + 1).',
      'Sum up all palindromes found across all centers.',
    ],
  },
  'decode-ways': {
    simpleDescription:
      'Letters are coded as "1"->"A", ..., "26"->"Z". Given a digit string like "12", count how many different ways it can be decoded ("AB" or "L").',
    easySteps: [
      'If the string starts with "0", return 0 immediately (no letter has code 0).',
      'Track ways using dp[i]: number of ways to decode the prefix of length i.',
      'At each digit, if s[i - 1] != "0", add dp[i - 1] (take 1 digit).',
      'If the two digits s[i - 2 : i] are between "10" and "26", also add dp[i - 2] (take 2 digits).',
    ],
  },
  'coin-change': {
    simpleDescription:
      'You are given coin values and a target amount. Find the fewest total coins needed to make exact change (or -1 if impossible). Example: coins = [1, 2, 5], amount = 11 -> 3 (5+5+1).',
    easySteps: [
      'Make a dp table of size amount + 1 filled with infinity, with dp[0] = 0 (0 coins make $0).',
      'Loop through every dollar value a from 1 up to amount.',
      'For each coin c <= a, test using that coin: dp[a] = min(dp[a], 1 + dp[a - c]).',
      'At the end, return dp[amount] if it is less than infinity, else -1.',
    ],
  },
  'maximum-product-subarray': {
    simpleDescription:
      'Find a contiguous subarray with the largest product. Because multiplying two negatives makes a positive, big negative products can suddenly flip into the biggest answer!',
    easySteps: [
      'Track BOTH curMax and curMin ending at the current element (start both at 1).',
      'At each number n, compute candidates: n, curMax * n, and curMin * n.',
      'Update curMax to the largest of the three and curMin to the smallest of the three.',
      'Update global best = max(best, curMax).',
    ],
  },
  'word-break': {
    simpleDescription:
      'Given a string s and a dictionary of words, check if s can be chopped completely into valid dictionary words placed side by side. Example: "leetcode", ["leet","code"] -> True.',
    easySteps: [
      'Create a boolean array dp of size len(s) + 1 where dp[0] = True (empty prefix is valid).',
      'Put wordDict into a set for fast lookups.',
      'For each end position i from 1 to len(s), check earlier valid breaks j where dp[j] is True.',
      'If s[j : i] is in the word set, mark dp[i] = True and break to the next i.',
    ],
  },
  'longest-increasing-subsequence': {
    simpleDescription:
      'Pick a subsequence (you can skip elements, keeping left-to-right order) whose numbers strictly go up, and return its maximum possible length. Example: [10,9,2,5,3,7,101,18] -> 4.',
    easySteps: [
      'Easy DP: let dp[i] = 1 be the longest sequence ending at i; compare every earlier j < i where nums[j] < nums[i] and take max(dp[i], 1 + dp[j]).',
      'Fast O(n log n) way: maintain a sorted tails list holding the smallest ending value for each length.',
      'For each number, binary search (bisect_left) where it fits in tails.',
      'Either replace an existing tail or append to grow the longest length.',
    ],
  },
  'partition-equal-subset-sum': {
    simpleDescription:
      'Check if a list of positive integers can be split into two groups whose sums are completely equal. Example: [1, 5, 11, 5] -> True ([1,5,5] and [11]).',
    easySteps: [
      'Add up total = sum(nums). If total is odd, an equal split is impossible — return False.',
      'Set target = total // 2; now we just need ANY subset adding up to target.',
      'Keep a set (or boolean array) of all reachable sums, starting with {0}.',
      'For each number n, add (existingSum + n) to the set; return True as soon as target is reached.',
    ],
  },

  // ================= 2-D DYNAMIC PROGRAMMING (11) =================
  'unique-paths': {
    simpleDescription:
      'A robot starts at the top-left corner of an m × n grid and can only move Right or Down. Count how many unique paths reach the bottom-right corner.',
    easySteps: [
      'Every cell on the top row or left edge has only 1 way to get there (straight line).',
      'Every inner cell can only be entered from directly above or directly left.',
      'So paths[r][c] = paths[r - 1][c] + paths[r][c - 1].',
      'Roll a single 1D row of length n across m rows to compute the bottom-right answer.',
    ],
  },
  'longest-common-subsequence': {
    simpleDescription:
      'Given two strings, find the length of the longest sequence of characters that appear in both strings in the same relative order (letters don\'t have to touch). Example: "abcde", "ace" -> 3.',
    easySteps: [
      'Make a 2D DP table comparing prefix lengths (or suffixes) of text1 and text2.',
      'If text1[i] == text2[j], those characters match — add 1 to the diagonal neighbor: 1 + dp[i + 1][j + 1].',
      'If they don\'t match, take the best score skipping one character from either string: max(dp[i + 1][j], dp[i][j + 1]).',
      'Return dp[0][0] (or dp[m][n]).',
    ],
  },
  'best-time-to-buy-and-sell-stock-with-cooldown': {
    simpleDescription:
      'Buy and sell a stock as many times as you want (1 share max at a time), except after selling on day i you MUST rest (cooldown) on day i + 1 before buying again.',
    easySteps: [
      'Track three daily states as you scan prices: hold (own stock), sold (just sold today), and rest (can buy today).',
      'To hold today, either keep yesterday\'s stock or buy from yesterday\'s rest state: max(hold, rest - price).',
      'To reach sold today, sell yesterday\'s stock: hold + price.',
      'To rest today, carry forward max(rest, prevSold). Answer is max(sold, rest).',
    ],
  },
  'coin-change-ii': {
    simpleDescription:
      'Given coin types and a target amount, count how many different combinations of coins add up to amount (order does not matter, infinite supply of each coin).',
    easySteps: [
      'Create a 1D array dp[0..amount] with dp[0] = 1 (1 way to make 0).',
      'Loop over COINS on the outer loop so combinations aren\'t counted in multiple orders.',
      'Inside, loop target a from coin up to amount and add dp[a] += dp[a - coin].',
      'Return dp[amount].',
    ],
  },
  'target-sum': {
    simpleDescription:
      'Put a "+" or "-" sign before every number in nums and add them up. Count how many ways the expression equals target.',
    easySteps: [
      'Think of this as choosing sums step by step: either keep track of a {sum: ways} dictionary per number.',
      'Start with dp = {0: 1}.',
      'For each number n, build a nextDp dictionary adding +n and -n to every reachable sum so far.',
      'At the end, return dp.get(target, 0).',
    ],
  },
  'interleaving-string': {
    simpleDescription:
      'Check if string s3 can be formed by weaving the characters of s1 and s2 together while keeping the internal character order of both s1 and s2 intact.',
    easySteps: [
      'If len(s1) + len(s2) != len(s3), return False right away.',
      'Use DP(i, j) meaning whether s1[:i] and s2[:j] can weave together to match s3[:i + j].',
      'At character s3[i + j - 1], it can come from s1[i - 1] (if dp[i - 1][j] is True) OR from s2[j - 1] (if dp[i][j - 1] is True).',
      'Return dp[len(s1)][len(s2)].',
    ],
  },
  'longest-increasing-path-in-a-matrix': {
    simpleDescription:
      'Find the longest strictly uphill path (each step moves to a bigger number in 4 directions) inside a grid of numbers.',
    easySteps: [
      'Because values must strictly increase, paths can never cycle back on themselves.',
      'Write a memoized DFS(r, c) storing the longest path starting from cell (r, c).',
      'Check all 4 neighbors; for any neighbor with matrix[nr][nc] > matrix[r][c], take 1 + dfs(nr, nc).',
      'Run DFS from every cell and return the largest cached value.',
    ],
  },
  'distinct-subsequences': {
    simpleDescription:
      'Count how many different ways you can delete some letters from string s to leave behind string t.',
    easySteps: [
      'Define dp[j] as the number of ways to match prefix t[:j] using characters read from s so far (with dp[0] = 1).',
      'Loop through each character c in s.',
      'Update j backwards from len(t) down to 1 so each letter in s is used only once per round.',
      'Whenever c == t[j - 1], add dp[j] += dp[j - 1]. Return dp[len(t)].',
    ],
  },
  'edit-distance': {
    simpleDescription:
      'Find the minimum number of single-character edits (insert, delete, or replace a letter) needed to turn word1 into word2. Example: "horse" -> "ros" takes 3 edits.',
    easySteps: [
      'Build a 2D DP table comparing prefix i of word1 to prefix j of word2.',
      'Fill borders first: converting to/from an empty string takes i or j insertions/deletions.',
      'If word1[i - 1] == word2[j - 1], no edit is needed — copy dp[i - 1][j - 1].',
      'Otherwise take 1 + min(insert dp[i][j - 1], delete dp[i - 1][j], replace dp[i - 1][j - 1]).',
    ],
  },
  'burst-balloons': {
    simpleDescription:
      'Pop balloons in a line. Popping balloon i gives nums[left] * nums[i] * nums[right] coins. Pick the popping order that earns the maximum coins.',
    easySteps: [
      'Pad nums with 1 at the start and end so edge multipliers are always safe.',
      'Instead of thinking which balloon pops FIRST, think which balloon k inside range [l..r] pops LAST!',
      'If k pops last in [l..r], its left and right walls are guaranteed to be nums[l - 1] and nums[r + 1].',
      'Compute coins = nums[l - 1]*nums[k]*nums[r + 1] + dp[l][k - 1] + dp[k + 1][r] across growing interval sizes.',
    ],
  },
  'regular-expression-matching': {
    simpleDescription:
      'Implement wildcard matching where "." matches any single character and "*" means zero or more copies of the character right before it.',
    easySteps: [
      'Use memoized DFS(i, j) checking if s[i:] matches p[j:].',
      'Check if the first characters match: i < len(s) and (p[j] == s[i] or p[j] == ".").',
      'If the next pattern character p[j + 1] is "*", either skip the pair (dfs(i, j + 2)) OR if first matches, consume one char of s (dfs(i + 1, j)).',
      'Otherwise require first match and advance both: dfs(i + 1, j + 1).',
    ],
  },

  // ================= GREEDY (8) =================
  'maximum-subarray': {
    simpleDescription:
      'Find the continuous slice of numbers inside nums that has the largest sum (at least 1 number). Example: [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 ([4, -1, 2, 1]).',
    easySteps: [
      'Keep curSum = 0 and bestSum = nums[0].',
      'Walk through each number n from left to right.',
      'If curSum dropped below 0, throw away the negative baggage and reset curSum = 0 before adding n.',
      'Add n to curSum and update bestSum = max(bestSum, curSum).',
    ],
  },
  'jump-game': {
    simpleDescription:
      'Each number nums[i] tells you the max jump length from index i. Starting at index 0, decide if you can reach the very last index.',
    easySteps: [
      'Track the farthest index you can currently reach: farthest = 0.',
      'Walk from index 0 to the end.',
      'If your current index i is already past farthest, you are stuck — return False immediately.',
      'Otherwise stretch farthest = max(farthest, i + nums[i]); if it reaches the last index, return True.',
    ],
  },
  'jump-game-ii': {
    simpleDescription:
      'Assuming you can always reach the end, find the minimum number of jumps needed to get from index 0 to the last index.',
    easySteps: [
      'Think in "jump waves" (like BFS ranges): [left .. right] is everything reachable with the current number of jumps.',
      'Scan all positions inside [left .. right] to calculate the farthest index reachable on the next jump.',
      'When you finish that range, increment jumps += 1 and move the next window to [right + 1 .. farthest].',
      'Stop as soon as right >= len(nums) - 1.',
    ],
  },
  'gas-station': {
    simpleDescription:
      'Circular road of gas stations: station i gives gas[i] fuel and costs cost[i] fuel to reach the next station. Find the starting station index that lets you complete the full loop (or -1).',
    easySteps: [
      'First check total fuel: if sum(gas) < sum(cost), no loop is possible — return -1.',
      'Walk from station 0 tracking a running tank = 0 and candidate start = 0.',
      'At each station i, add gas[i] - cost[i] to tank.',
      'If tank drops below 0, none of the stations from start..i can work, so reset tank = 0 and set start = i + 1.',
    ],
  },
  'hand-of-straights': {
    simpleDescription:
      'Check if a hand of numbered cards can be split completely into groups of size groupSize where every group contains consecutive numbers (like [1, 2, 3]).',
    easySteps: [
      'If total cards is not divisible by groupSize, return False right away.',
      'Count how many copies of each card value you hold and sort the unique card values.',
      'Always start building a straight from the smallest available card x.',
      'Verify cards x, x + 1, ..., x + groupSize - 1 all exist in enough quantity and subtract their counts.',
    ],
  },
  'merge-triplets-to-form-target-triplet': {
    simpleDescription:
      'Given lists of 3 numbers [a, b, c], you can combine triplets by taking element-wise max. Check if you can reach an exact target triplet [tx, ty, tz].',
    easySteps: [
      'Throw out any triplet that exceeds target in ANY position (since max can never shrink a number back down).',
      'For all remaining safe triplets, check which of the 3 target values (index 0, 1, 2) they hit exactly.',
      'Track three booleans (or a set of matched indices).',
      'Return True if all 3 positions were matched by at least one safe triplet.',
    ],
  },
  'partition-labels': {
    simpleDescription:
      'Chop a string into as many pieces as possible so that each letter appears in at most one single piece. Return the lengths of each piece.',
    easySteps: [
      'Record the very last index where every character appears in the string.',
      'Scan left to right while tracking the current piece start and required end = max(end, lastIndex[ch]).',
      'As long as i < end, you must keep extending the piece so no letter splits across two parts.',
      'As soon as i == end, close the piece, save its size (end - start + 1), and start the next piece at i + 1.',
    ],
  },
  'valid-parenthesis-string': {
    simpleDescription:
      'Given a string of "(", ")", and "*" (where "*" can be "(", ")", or empty), check if it can form a valid balanced parenthesis string.',
    easySteps: [
      'Track a range [low .. high] for how many open "(" brackets could currently remain.',
      'On "(", both low and high increase by 1; on ")", both decrease by 1.',
      'On "*", low decreases by 1 (pretend ")") and high increases by 1 (pretend "(").',
      'If high ever drops < 0, return False; clamp low = max(low, 0); at the end check low == 0.',
    ],
  },

  // ================= INTERVALS (6) =================
  'insert-interval': {
    simpleDescription:
      'You are given sorted non-overlapping time intervals and one new interval. Insert the new interval and merge any overlaps so the list stays sorted and clean.',
    easySteps: [
      'First append all intervals that end completely BEFORE the new interval starts.',
      'While intervals overlap with the new interval (iv.start <= new.end), merge them into [min(start), max(end)].',
      'Append that combined new interval.',
      'Append all remaining intervals that start after it.',
    ],
  },
  'merge-intervals': {
    simpleDescription:
      'Given a list of [start, end] intervals in any order, combine all touching or overlapping intervals into clean merged ranges.',
    easySteps: [
      'Sort all intervals by their start time.',
      'Put the first interval into your merged output list.',
      'For each next interval, compare its start with the last merged interval\'s end.',
      'If they overlap (curr.start <= last.end), stretch last.end = max(last.end, curr.end); otherwise append curr as a separate interval.',
    ],
  },
  'non-overlapping-intervals': {
    simpleDescription:
      'Find the minimum number of intervals you need to delete so that none of the remaining intervals overlap.',
    easySteps: [
      'Sort intervals by their END time (or start time) so finishing early leaves maximum room.',
      'Keep track of prevEnd = first interval\'s end and removals = 0.',
      'For each next interval: if its start < prevEnd, it overlaps — increment removals (and keep whichever ends earlier).',
      'If there is no overlap, simply update prevEnd = curr.end.',
    ],
  },
  'meeting-rooms': {
    simpleDescription:
      'Given meeting [start, end] times, check if a single person could attend EVERY meeting without any double-booking.',
    easySteps: [
      'Sort all meetings by their start time.',
      'Loop from the second meeting onward comparing meeting[i].start with meeting[i - 1].end.',
      'If meeting[i].start < meeting[i - 1].end, two meetings overlap — return False.',
      'If the whole loop finishes cleanly, return True.',
    ],
  },
  'meeting-rooms-ii': {
    simpleDescription:
      'Given meeting [start, end] times, find the minimum number of conference rooms needed so all meetings can run.',
    easySteps: [
      'Put all start times in one sorted list and all end times in a second sorted list.',
      'Walk through the start times with pointer s and compare against the earliest ending room ends[e].',
      'If starts[s] < ends[e], no room has freed up yet — open a new room (rooms++).',
      'Otherwise a room finished in time — reuse it (e++) without adding a new room.',
    ],
  },
  'minimum-interval-to-include-each-query': {
    simpleDescription:
      'For each query number q, find the smallest interval size (right - left + 1) among intervals that contain q (or -1 if none cover q).',
    easySteps: [
      'Sort intervals by left edge, and sort queries while remembering each query\'s original index.',
      'Sweep a min-heap storing (intervalLength, rightEdge) across the sorted queries.',
      'Push every interval whose left <= q, then pop any interval whose right < q (already expired).',
      'The top of the heap (if non-empty) gives the shortest interval covering q.',
    ],
  },

  // ================= MATH & GEOMETRY (8) =================
  'rotate-image': {
    simpleDescription:
      'Rotate an n × n square grid 90 degrees clockwise IN-PLACE without making a copy of the whole matrix.',
    easySteps: [
      'Do it in two super clean steps instead of messy 4-way index math.',
      'Step 1 (Transpose): swap matrix[r][c] with matrix[c][r] across the main diagonal (for c > r).',
      'Step 2 (Mirror): reverse every row left-to-right.',
      'Together, Transpose + Reverse Rows produces an exact 90° clockwise rotation.',
    ],
  },
  'spiral-matrix': {
    simpleDescription:
      'Read every number in an m × n matrix in a clockwise spiral path starting at top-left and spiraling inward.',
    easySteps: [
      'Track 4 shrinking walls: top = 0, bottom = rows - 1, left = 0, right = cols - 1.',
      'Walk Top row (left -> right), then Right column (top -> bottom), tightening top++ and right--.',
      'Check walls haven\'t crossed, then walk Bottom row (right -> left) and Left column (bottom -> top), tightening bottom-- and left++.',
      'Stop when top > bottom or left > right.',
    ],
  },
  'set-matrix-zeroes': {
    simpleDescription:
      'If any cell in an m × n grid is 0, set its entire row and entire column to 0 — doing it in-place with O(1) extra space.',
    easySteps: [
      'Use row 0 and column 0 themselves as sticky-note markers instead of allocating extra arrays (plus one flag rowZero for row 0 itself).',
      'First pass: whenever matrix[r][c] == 0, mark matrix[0][c] = 0 and matrix[r][0] = 0 (or rowZero = True if r == 0).',
      'Second pass (inner cells r >= 1, c >= 1): if row or column marker is 0, set matrix[r][c] = 0.',
      'Finally zero out column 0 if matrix[0][0] == 0, and row 0 if rowZero is True.',
    ],
  },
  'happy-number': {
    simpleDescription:
      'Replace a number by the sum of squares of its digits over and over. Return True if it eventually hits 1, or False if it traps in an endless cycle.',
    easySteps: [
      'Write a tiny helper sumOfSquares(n) using n % 10 and n // 10.',
      'Track previously visited numbers in a seen set (or use slow/fast cycle pointers).',
      'Repeat n = sumOfSquares(n) until n == 1 (return True) or n appears again in seen (return False).',
      'Return the boolean result.',
    ],
  },
  'plus-one': {
    simpleDescription:
      'A big integer is stored as a list of digits like [1, 2, 9]. Add 1 to it and return the updated digit list ([1, 3, 0]).',
    easySteps: [
      'Walk backwards from the last digit toward the front.',
      'If digits[i] < 9, simply add 1 to digits[i] and return digits immediately — no carry!',
      'If digits[i] == 9, turn it into 0 and let the carry ripple one digit left.',
      'If every single digit was 9 (loop finishes), prepend a 1 at the front (e.g. [1, 0, 0, 0]).',
    ],
  },
  'powx-n': {
    simpleDescription:
      'Compute x raised to integer power n (xⁿ), handling negative exponents without calling built-in power functions, in O(log |n|) time.',
    easySteps: [
      'If n is negative, flip x = 1 / x and make n positive.',
      'Notice x¹⁰ = (x²)⁵ — squaring x cuts the exponent in half each round!',
      'Keep ans = 1. While n > 0: if n is odd, multiply ans *= x; then square x *= x and halve n //= 2.',
      'Return ans when n hits 0.',
    ],
  },
  'multiply-strings': {
    simpleDescription:
      'Multiply two huge non-negative numbers given as strings (e.g. "123" and "456") without turning the whole strings into built-in big integers.',
    easySteps: [
      'If either string is "0", return "0" right away.',
      'Allocate an integer result array of size len(num1) + len(num2) filled with 0s.',
      'Do schoolbook multiplication right-to-left: digit num1[i] × num2[j] adds into slot (i + j + 1), carrying tens into (i + j).',
      'Skip leading zeros and join the remaining digits into a string.',
    ],
  },
  'detect-squares': {
    simpleDescription:
      'Support add(point) to save (x, y) dots on a grid, and count(queryPoint) to count how many axis-aligned squares of positive area can be formed with queryPoint as one corner.',
    easySteps: [
      'Keep a count map of every point (x, y) -> how many duplicates exist.',
      'When count([px, py]) is called, loop over stored points (x, y) looking for valid diagonal opposite corners.',
      'A point (x, y) is a valid diagonal corner iff abs(px - x) == abs(py - y) and px != x.',
      'For each valid diagonal corner, multiply the counts of the other two needed corners (px, y) and (x, py).',
    ],
  },

  // ================= BIT MANIPULATION (7) =================
  'single-number': {
    simpleDescription:
      'Every number in the list appears twice except ONE lonely number. Find that single number in O(n) time and O(1) extra memory.',
    easySteps: [
      'Remember XOR (^) facts: a ^ a = 0 and a ^ 0 = a.',
      'Start with ans = 0.',
      'XOR every number in the list together: pairs cancel each other out to 0.',
      'Whatever remains in ans is the lonely single number.',
    ],
  },
  'number-of-1-bits': {
    simpleDescription:
      'Count how many "1" bits (set bits) are in the binary form of a positive integer. Example: 11 (binary 1011) -> 3.',
    easySteps: [
      'Start count = 0.',
      'Use Brian Kernighan\'s trick: n & (n - 1) always clears the rightmost 1 bit in one step.',
      'Repeat n = n & (n - 1) and add 1 to count while n != 0.',
      'Return count.',
    ],
  },
  'counting-bits': {
    simpleDescription:
      'Given an integer n, return an array of length n + 1 where ans[i] is the number of 1-bits in binary i for every number from 0 to n.',
    easySteps: [
      'Create an array dp of size n + 1 starting with dp[0] = 0.',
      'Notice shifting i right by 1 bit (i >> 1) chops off the last bit — and we already computed dp[i >> 1]!',
      'So for every i from 1 to n: dp[i] = dp[i >> 1] + (i & 1).',
      'Return dp.',
    ],
  },
  'reverse-bits': {
    simpleDescription:
      'Reverse the order of all 32 bits of an unsigned 32-bit integer and return the resulting integer.',
    easySteps: [
      'Start with res = 0 and loop exactly 32 times (once per bit).',
      'Shift res left by 1 bit to open space, then copy the lowest bit of n into it: res = (res << 1) | (n & 1).',
      'Shift n right by 1 bit (n >>= 1) to move to the next bit.',
      'Return res after all 32 iterations.',
    ],
  },
  'missing-number': {
    simpleDescription:
      'You are given n distinct numbers chosen from 0, 1, 2, ..., n, so exactly one number in that range is missing. Find which one.',
    easySteps: [
      'Use the Gauss sum formula: the expected sum of 0..n is n * (n + 1) // 2 (or XOR all indices and values).',
      'Subtract the actual sum of nums from that expected sum.',
      'The difference is the exact missing number.',
      'Return it!',
    ],
  },
  'sum-of-two-integers': {
    simpleDescription:
      'Add two integers a and b WITHOUT using the "+" or "-" operators, using only bitwise logic.',
    easySteps: [
      'XOR (a ^ b) adds two numbers WITHOUT carrying.',
      'AND shifted left ((a & b) << 1) finds every position that generates a carry.',
      'Keep replacing a with sum-without-carry and b with carry until carry becomes 0 (masking to 32 bits in Python).',
      'Convert back to signed 32-bit if needed and return a.',
    ],
  },
  'reverse-integer': {
    simpleDescription:
      'Flip the digits of a signed 32-bit integer backwards (e.g. -123 -> -321), returning 0 if the flipped result overflows the 32-bit integer limit [-2³¹, 2³¹ - 1].',
    easySteps: [
      'Save the sign (+1 or -1) and work on abs(x) so modulo math stays clean.',
      'Pop the last digit with digit = x % 10 and shrink x //= 10.',
      'Before pushing res = res * 10 + digit, check whether it would exceed the 32-bit limit.',
      'Reapply the sign and return res (or 0 on overflow).',
    ],
  },
};
