// case 3 - context injection

import { createCompletion } from "@anvia/core";
import { getModel } from "./utilsAi.js";

type CompanyContext = {
  name: string;
  website: string;
  industry: string;
  facts: string[];
};

const companies: CompanyContext[] = [
  {
    name: "PT Harapan Indah",
    website: "https://harapan_indah.com",
    industry: "Software",
    facts: [
      "Builds tools developer",
      "Serves maintance and server collaborator - api connections",
      "Offers cheap tier for individual users",
    ],
  },
];

function findCompany(question: string) {
  const q = question.toLowerCase();
  return companies.find((c) => q.includes(c.name.toLowerCase()));
}

async function ask(question: string) {
  const company = findCompany(question);
  if (!company) {
    console.log("Company not found in the list of data");
    return;
  }

  const result = await createCompletion(getModel(), {
    instructions:
      "Answer using only the company data below. Keep it short and direct.",
    input: `Question: ${question}\n\n${JSON.stringify(company)}`,
  });

  console.log(result.text);
}

await ask("What is PT Harapan Indah?");
await ask("What is PT Jaya Maju?");
