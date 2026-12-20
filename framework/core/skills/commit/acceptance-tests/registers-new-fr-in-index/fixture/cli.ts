const [command, ...args] = Deno.args;
const nums = args.map(Number);

if (command === "add") {
  console.log(nums.reduce((a, b) => a + b, 0));
} else {
  console.error(`unknown command: ${command}`);
  Deno.exit(1);
}
