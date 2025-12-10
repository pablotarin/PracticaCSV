const fs = require("fs");

const csv = fs.readFileSync("./data.csv", "utf-8");

const filas = csv.split("\r\n");
const headers = filas[0].split(";");

const data = filas.slice(1).map((fila) => {
  const valores = fila.split(";");

  const obj = {};
  headers.forEach((header, index) => {
    obj[header] = valores[index];
  });

  return obj;
});

console.log(data);
