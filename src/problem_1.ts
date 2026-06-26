// case 1 - decide before answering

import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { createCompletion } from "@anvia/core";
import { z } from "zod";
import { getModel } from "./utilsAi.js";

// flow

// User input → LLM nanti ambil msg pick message + charges berapa → validate with Zod semua inpiut → decideBeforeAnswer() - logic yg incharge buat tau routing kemana → print decision → LLM reply

// charge struct
const chargeSchema = z.object({
  id: z.string(),
  amount: z.number(),
  status: z.string(),
  date: z.string(),
});

// decision struct

const decisionSchema = z.object({
  customerVerified: z.boolean(),
  duplicateFound: z.boolean(),
  canRefund: z.boolean(),
  shouldEscalate: z.boolean(),
});

type Charge = z.infer<typeof chargeSchema>;

const customer = {
  name: "Budi",
  email: "budi@email.com",
};

const testCases = {
  duplicate: {
    message: "Why was I charged twice? Please fix it now.",
    charges: [
      { id: "ch_101", amount: 99000, status: "paid", date: "2026-06-20" },
      { id: "ch_102", amount: 99000, status: "paid", date: "2026-06-20" },
    ],
  },
  single: {
    message: "Why was I charged twice? Please fix it now.",
    charges: [
      { id: "ch_101", amount: 99000, status: "paid", date: "2026-06-20" },
    ],
  },
};

function decideBeforeAnswer(charges: Charge[]) {
  const paid = charges.filter((c) => c.status === "paid");
  const duplicateFound =
    paid.length >= 2 && paid.every((c) => c.amount === paid[0]?.amount);

  return decisionSchema.parse({
    customerVerified: true,
    duplicateFound,
    canRefund: duplicateFound,
    shouldEscalate: false,
  });
}

async function getTestInput() {
  const arg = process.argv[2];

  if (arg === "duplicate" || arg === "single") {
    return testCases[arg];
  }

  if (arg) {
    return { message: arg, charges: testCases.duplicate.charges };
  }

  // console.log("Test cases: duplicate | single");
  // console.log("Or type your own message.\n");

  const rl = readline.createInterface({ input: stdin, output: stdout });
  const input = await rl.question("Input: ");
  rl.close();

  if (input === "duplicate" || input === "single") {
    return testCases[input];
  }

  return { message: input, charges: testCases.duplicate.charges };
}

async function reply(message: string, charges: Charge[]) {
  const validCharges = z.array(chargeSchema).parse(charges);
  const decision = decideBeforeAnswer(validCharges);

  console.log("\nDecision:", decision);

  const result = await createCompletion(getModel(), {
    instructions: "Support reply. Use decision notes. Keep it short.",
    input: `${customer.name}: ${message}\n\n${JSON.stringify(decision)}`,
  });

  console.log("\nReply:", result.text);
}

const { message, charges } = await getTestInput();
await reply(message, charges);
