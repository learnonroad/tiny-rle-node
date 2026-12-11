const fs = require("fs");

function encodeLine(line) {
  let result = "";
  let run = 1;
  for (let i = 1; i <= line.length; i++) {
    if (line[i] === line[i - 1]) {
      run++;
    } else {
      result += run + line[i - 1];
      run = 1;
    }
  }
  return result;
}

const name = fs.readdirSync("/input")[0];
const lines = fs.readFileSync("/input/" + name, "utf8").split("\n");
const count = Number(lines[0]);
const answers = lines.slice(1, 1 + count).map(encodeLine);
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -2) + "out", answers.join("\n") + "\n");
