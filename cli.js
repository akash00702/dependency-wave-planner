"use strict";
const fs = require("node:fs");
const {plan} = require("./planner");
try {
  if (process.argv.length !== 3) throw new Error("Usage: node cli.js tasks.json");
  const file = process.argv[2];
  if (!fs.statSync(file).isFile() || fs.statSync(file).size > 1000000) throw new Error("Expected a regular file up to 1 MB");
  console.log(JSON.stringify(plan(JSON.parse(fs.readFileSync(file, "utf8"))), null, 2));
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
