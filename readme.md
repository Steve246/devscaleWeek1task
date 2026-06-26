# DevScale Week 1 Task

Three TypeScript exercises using [Anvia](https://github.com/anvia-hq/anvia) and OpenAI. Each case shows a different way to use an LLM: decide first, extract from text, or answer from injected context.

## Stack

- TypeScript + pnpm
- `@anvia/core` + `@anvia/openai` for completions
- Zod (Case 1) for input/decision validation
- `dotenv` for API key

## Project structure

```
src/
  utilsAi.ts    # shared OpenAI client
  problem_1.ts  # billing support — decide before reply
  problem_2.ts  # meeting transcript — extract summary
  problem_3.ts  # company Q&A — context injection
```

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Create `.env` in the project root:

```
OPENAI_API_KEY=your-key-here
```

## Run

| Command | File |
|---------|------|
| `pnpm case1` | `src/problem_1.ts` |
| `pnpm case2` | `src/problem_2.ts` |
| `pnpm case3` | `src/problem_3.ts` |

---

## Problem 1 — Decide before answering

**Scenario:** A customer asks *"Why was I charged twice? Please fix it now."*

The code checks billing data **before** the LLM writes a reply. It decides things like duplicate found, refund allowed, and whether to escalate. The LLM only handles the wording.

Uses Zod to validate charges and the decision object.

```bash
pnpm case1 duplicate   # two matching paid charges
pnpm case1 single      # one charge only
pnpm case1 "custom message here"
pnpm case1             # interactive — type duplicate, single, or your own message
```

---

## Problem 2 — Meeting transcript

**Scenario:** A long meeting transcript needs to be turned into useful output.

The LLM extracts **decisions**, **risks**, and **action items** from the transcript in `problem_2.ts`.

```bash
pnpm case2
```

Edit the `transcript` string in the file to try different meetings.

---

## Problem 3 — Context injection

**Scenario:** Answer questions about a company using only stored data — no guessing outside that context.

Company info lives in a `companies` array. When you ask something like *"What is PT Harapan Indah?"*, the matching company context is injected into the prompt.

```bash
pnpm case3
```

Add more entries to `companies` in `src/problem_3.ts` to test other companies. Change the question at the bottom of the file, or duplicate the `ask()` call.
