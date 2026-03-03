import { getBaseEmail } from "../services/email";

async function main() {
  await getBaseEmail("João");

  console.log("Finalizado");
  console.log("...");
}

main();