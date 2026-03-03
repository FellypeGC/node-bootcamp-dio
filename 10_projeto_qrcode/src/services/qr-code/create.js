import prompt from "prompt";
import promptSchemaQRCode from "../../prompts-schema/promptSchemaQRCode.js";
import handle from "./handle.js";

async function createQRCode() {
  prompt.get(promptSchemaQRCode, handle);

  prompt.start();
}

export default createQRCode;