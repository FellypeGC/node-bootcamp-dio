const databaseType = {
  userType: "admin",
  typedata: "datalocal",
}

async function connectToDatabase(dataName) {
  // lógica de conexão
  console.log(`Conectado ao banco ${dataName}`);
}

async function disconnectDatabase() {
  console.log("Desconectando do bando de dados")
}

// export default connectToDatabase;

export {
  connectToDatabase,
  disconnectDatabase,
  databaseType
}