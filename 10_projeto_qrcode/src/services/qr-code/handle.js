import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(err, result) {
  if (err) {
    console.error(err, "Error on application");
    return;
  }

  const isSmall = result.type == 2; 

  qr.generate(result.link, { 
    small: isSmall, 
  }, 
  (qrCode) => {
    console.log(chalk.green("QR Code gerado com sucesso:\n"))
    console.log(qrCode);
  });
}

export default handle;