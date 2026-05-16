import fs from "fs";
const p = "src/components/FundManagerScreen.jsx";
let t = fs.readFileSync(p, "utf8");
const wrong = "{manager.emoji}</motion.div>";
const right = "{manager.emoji}</div>";
if (!t.includes(wrong)) {
  console.log("wrong pattern not found");
  process.exit(1);
}
t = t.replace(wrong, right);
fs.writeFileSync(p, t);
console.log("fixed");
