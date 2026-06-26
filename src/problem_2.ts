// case 2 - meeting transcript

import { createCompletion } from "@anvia/core";
import { getModel } from "./utilsAi.js";

const transcript = `
Meeting: Standup Produk - 26 June 2026

Steven: Kita akan release ini di bulan depan.
Angga: Terlalu banyak bug di testing, ini terlalu berisiko.
Petra: Okee tapi ini dari sisi bisnis perlu release cepet.
Steven: Okee kita release aja, biar user yg testing. Semua setuju?.
Angga: Oke setuju.
Petra: Gaskan.
`;

async function extractFromTranscript(text: string) {
  const result = await createCompletion(getModel(), {
    instructions:
      "From the transcript, list the decisions made and please highlight decission risk and action items.",
    input: text,
  });

  console.log(result.text);
}

await extractFromTranscript(transcript);
