import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

const VALID_PATTERN_IDS = new Set([
  'hashing',
  'two-pointers',
  'sliding-window',
  'prefix-monotonic-stack',
  'binary-search',
  'linked-list',
  'tree-recursion',
  'bfs-dfs',
  'heaps',
  'backtracking',
  'topo-union-find',
  'shortest-paths',
  'dp',
  'greedy',
  'intervals',
  'bit-math',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/notes', async (req: Request, res: Response) => {
    const { problem, details } = req.body ?? {};
    const problemText = typeof problem === 'string' ? problem.trim() : '';
    const extraDetails = typeof details === 'string' ? details.trim() : '';

    if (!problemText) {
      res.status(400).json({ error: 'Please enter a problem name or prompt.' });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    try {
      const prompt = extraDetails
        ? `Problem: ${problemText}\nAdditional context: ${extraDetails}`
        : `Problem: ${problemText}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        store: false,
        system_instruction:
          'You are a DSA study notes builder for Python 3, C, and C++. ' +
          'Keep every section concise and clear for a learner. ' +
          'In `simpleDescription`, explain what the problem asks in 2-3 simple everyday English sentences with a tiny concrete example. ' +
          'In `easySteps`, provide 4 short numbered plain-English steps explaining how to solve it without scary jargon. ' +
          'Hint 1 (gentle): direction only. Hint 2 (stronger): which data structure or step to use. ' +
          'Hint 3 (almost there): approach outline without any code. ' +
          'In `solutions`, provide 2-3 easiest-to-understand, real runnable Python 3 approaches (including an Optimal way and an Easiest/Simple way), each with `title`, `complexity` (e.g. "Time O(n) · Space O(n)"), and full `def`/`class` Python 3 `code` with clear step-by-step `#` comments. ' +
          'In `cSolutions`, provide 2 easiest, real runnable C (C99) approaches with `//` step-by-step comments. ' +
          'In `cppSolutions`, provide 2 easiest, real runnable C++17 STL approaches (`class Solution`) with `//` step-by-step comments. ' +
          'Choose the closest patternId from: hashing, two-pointers, sliding-window, prefix-monotonic-stack, ' +
          'binary-search, linked-list, tree-recursion, bfs-dfs, heaps, backtracking, topo-union-find, ' +
          'shortest-paths, dp, greedy, intervals, bit-math. ' +
          'Pick 2-3 related problems from classic DSA interview topics.',
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              name: { type: 'string' },
              topic: { type: 'string' },
              patternId: { type: 'string' },
              pattern: { type: 'string' },
              difficulty: { type: 'string', enum: ['Easy', 'Medium', 'Hard'] },
              simpleDescription: { type: 'string' },
              easySteps: { type: 'array', items: { type: 'string' } },
              keyInsight: { type: 'string' },
              hint1: { type: 'string' },
              hint2: { type: 'string' },
              hint3: { type: 'string' },
              pythonTools: { type: 'array', items: { type: 'string' } },
              targetComplexity: { type: 'string' },
              commonMistakes: { type: 'array', items: { type: 'string' } },
              relatedProblems: { type: 'array', items: { type: 'string' } },
              memoryTrick: { type: 'string' },
              solutions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    complexity: { type: 'string' },
                    code: { type: 'string' },
                  },
                  required: ['title', 'complexity', 'code'],
                },
              },
              cSolutions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    complexity: { type: 'string' },
                    code: { type: 'string' },
                  },
                  required: ['title', 'complexity', 'code'],
                },
              },
              cppSolutions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    complexity: { type: 'string' },
                    code: { type: 'string' },
                  },
                  required: ['title', 'complexity', 'code'],
                },
              },
            },
            required: [
              'name',
              'topic',
              'patternId',
              'pattern',
              'difficulty',
              'simpleDescription',
              'easySteps',
              'keyInsight',
              'hint1',
              'hint2',
              'hint3',
              'pythonTools',
              'targetComplexity',
              'commonMistakes',
              'relatedProblems',
              'memoryTrick',
              'solutions',
              'cSolutions',
              'cppSolutions',
            ],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Empty response from Gemini.' });
        return;
      }

      const parsed = JSON.parse(raw);
      const safePatternId = VALID_PATTERN_IDS.has(parsed.patternId)
        ? parsed.patternId
        : 'hashing';

      const sanitizeSolutions = (rawList: unknown, fallbackPrefix: string) =>
        Array.isArray(rawList)
          ? rawList
              .filter(
                (s: unknown): s is { title: string; complexity: string; code: string } =>
                  Boolean(
                    s &&
                      typeof s === 'object' &&
                      typeof (s as { code?: unknown }).code === 'string' &&
                      (s as { code: string }).code.trim().length > 0,
                  ),
              )
              .map((s: { title?: string; complexity?: string; code: string }, idx: number) => ({
                title: s.title?.trim() || `Way ${idx + 1}: ${fallbackPrefix}`,
                complexity: s.complexity?.trim() || parsed.targetComplexity || 'Time O(n) · Space O(n)',
                code: s.code,
              }))
          : [];

      const safeSolutions = sanitizeSolutions(parsed.solutions, 'Python 3');
      const safeCSolutions = sanitizeSolutions(parsed.cSolutions, 'C (C99)');
      const safeCppSolutions = sanitizeSolutions(parsed.cppSolutions, 'C++17');

      res.json({
        note: {
          name: parsed.name || problemText,
          topic: parsed.topic || 'Custom Practice',
          patternId: safePatternId,
          pattern: parsed.pattern || 'Core Pattern',
          difficulty: parsed.difficulty || 'Medium',
          simpleDescription: typeof parsed.simpleDescription === 'string' ? parsed.simpleDescription : parsed.keyInsight,
          easySteps: Array.isArray(parsed.easySteps)
            ? parsed.easySteps.filter((s: unknown): s is string => typeof s === 'string' && s.trim().length > 0).slice(0, 5)
            : [],
          keyInsight: parsed.keyInsight,
          hints: [parsed.hint1, parsed.hint2, parsed.hint3],
          pythonTools: Array.isArray(parsed.pythonTools) ? parsed.pythonTools.slice(0, 5) : ['dict'],
          targetComplexity: parsed.targetComplexity || 'Time O(n) · Space O(n)',
          commonMistakes: Array.isArray(parsed.commonMistakes) ? parsed.commonMistakes.slice(0, 3) : [],
          relatedProblems: Array.isArray(parsed.relatedProblems) ? parsed.relatedProblems.slice(0, 3) : [],
          memoryTrick: parsed.memoryTrick || '',
          solution: safeSolutions[0]?.code || '',
          solutions: safeSolutions,
          cSolutions: safeCSolutions,
          cppSolutions: safeCppSolutions,
        },
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to generate study notes.';
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/review', async (req: Request, res: Response) => {
    const { problem, pattern, targetComplexity, code, language } = req.body ?? {};
    const codeText = typeof code === 'string' ? code.trim() : '';
    const problemName = typeof problem === 'string' ? problem.trim() : '';
    const langLabel =
      language === 'c' ? 'C' : language === 'cpp' ? 'C++' : 'Python';

    if (!problemName || !codeText) {
      res.status(400).json({ error: `Please paste your ${langLabel} solution before requesting a review.` });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input:
          `Problem: ${problemName}\nLanguage: ${langLabel}\nExpected Pattern: ${pattern ?? ''}\nTarget Complexity: ${targetComplexity ?? ''}\n\nStudent ${langLabel} Solution:\n${codeText}`,
        store: false,
        system_instruction:
          `You are a concise ${langLabel} DSA tutor reviewing a student solution after they solved the problem. ` +
          'State the current time and space complexity briefly, give 1-2 sentences of encouraging feedback, ' +
          `and suggest ONE concrete way to make their ${langLabel} solution faster, lower-memory, or cleaner/easier to read.`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              currentComplexity: { type: 'string' },
              feedback: { type: 'string' },
              efficiencyTip: { type: 'string' },
            },
            required: ['currentComplexity', 'feedback', 'efficiencyTip'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Empty response from Gemini.' });
        return;
      }

      const parsed = JSON.parse(raw);
      res.json({
        currentComplexity: parsed.currentComplexity || '',
        feedback: parsed.feedback || '',
        efficiencyTip: parsed.efficiencyTip || '',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to review solution.';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
