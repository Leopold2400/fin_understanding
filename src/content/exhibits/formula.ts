// Tiny arithmetic grammar for authored workbook cells. No script evaluation or user formulas.
type Scope = Record<string, number>;
type Operation = (scope: Scope) => number;
const ops: Record<string, (a: number, b: number) => number> = {
  "+": (x, y) => x + y,
  "-": (x, y) => x - y,
  "*": (x, y) => x * y,
  "/": (x, y) => x / y,
  "^": (x, y) => x ** y,
};
const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "^": 3,
};
const functions: Record<string, (...args: number[]) => number> = {
  min: Math.min,
  max: Math.max,
  ceil: Math.ceil,
  floor: Math.floor,
  sqrt: Math.sqrt,
  abs: Math.abs,
};
export function compile(source: string): Operation {
  const tokens = source.match(/\d*\.?\d+|[a-zA-Z]+|[^\s]/g) ?? [];
  let pos = 0;
  function expect(token: string) {
    if (tokens[pos++] !== token)
      throw Error("Missing " + token + " in " + source);
  }
  function parse(min = 1): Operation {
    const token = tokens[pos++];
    let lhs: Operation;
    if (token === "(") {
      lhs = parse();
      expect(")");
    } else if (token === "-") {
      const child = parse(3);
      lhs = (s) => -child(s);
    } else if (Object.hasOwn(functions, token)) {
      expect("(");
      const args = [parse()];
      if (tokens[pos] === ",") {
        pos++;
        args.push(parse());
      }
      expect(")");
      if (args.length !== (["min", "max"].includes(token) ? 2 : 1))
        throw Error("Wrong arity " + source);
      lhs = (s) => functions[token](...args.map((arg) => arg(s)));
    } else if (Number.isFinite(Number(token))) lhs = () => Number(token);
    else if (token && /^[a-zA-Z]$/.test(token)) lhs = (s) => s[token];
    else throw Error("Invalid cell " + source);
    while (precedence[tokens[pos]] >= min) {
      const op = tokens[pos++],
        left = lhs,
        right = parse(precedence[op] + Number(op !== "^"));
      lhs = (s) => ops[op](left(s), right(s));
    }
    return lhs;
  }
  const result = parse();
  if (pos !== tokens.length) throw Error("Unexpected tokens in " + source);
  return (scope) => {
    const value = result(scope);
    if (!Number.isFinite(value)) throw Error("Invalid result for " + source);
    return value;
  };
}
