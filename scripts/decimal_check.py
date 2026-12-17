"""Cross-check the JS exhibit parser against Python syntax and decimal arithmetic."""
import ast
import json
import operator
import sys
from decimal import Decimal, getcontext, ROUND_FLOOR, ROUND_CEILING

getcontext().prec = 45
ops = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
       ast.Div: operator.truediv, ast.Pow: operator.pow}
functions = {"min": min, "max": max, "abs": abs, "sqrt": Decimal.sqrt,
             "floor": lambda x: x.to_integral_value(rounding=ROUND_FLOOR),
             "ceil": lambda x: x.to_integral_value(rounding=ROUND_CEILING)}


def evaluate(node, values):
    if isinstance(node, ast.Name):
        return values[node.id]
    if isinstance(node, ast.Constant):
        return Decimal(str(node.value))
    if isinstance(node, ast.BinOp):
        return ops[type(node.op)](evaluate(node.left, values), evaluate(node.right, values))
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub):
        return -evaluate(node.operand, values)
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
        return functions[node.func.id](*(evaluate(a, values) for a in node.args))
    raise ValueError(ast.dump(node))


count = 0
for exhibit in json.load(sys.stdin, parse_float=Decimal):
    cells = [(ref, ast.parse(formula.replace("^", "**"), mode="eval").body)
             for ref, formula in exhibit["cells"]]
    for n, sample in enumerate(exhibit["samples"], 2):
        values = {"n": Decimal(n)}
        for ref, tree in cells:
            expected = values[ref] = evaluate(tree, values)
            if abs(expected - sample[ref]) > max(Decimal("1e-8"), abs(expected)*Decimal("1e-12")):
                raise ValueError((exhibit["id"], n, ref, expected, sample[ref]))
            count += ref.isupper()
print(f"{count:,} outputs agree with the independent decimal evaluation.")
