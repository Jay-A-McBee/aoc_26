const INT_RE = /^([0-9])$/;
const DIV_RE = /^\/([0-9])$/;
const MULT_RE = /^\*([0-9])$/;
const BCK_RE = /^bksp$/;
const OCT_RE = /^oct$/;
const SWAP_RE = /^([0-9])->([0-9])$/;

const transforms: [
  RegExp,
  (...args: any) => { int?: number; op: (...args: any) => number },
][] = [
  [
    INT_RE,
    ([, v]: [string, string]) => ({
      int: parseInt(v, 10),
      op: (a, b) => {
        const v = a === 0 ? b : a * 10 + b;
        return v;
      },
    }),
  ],
  [
    DIV_RE,
    ([, v]: string) => ({
      int: parseInt(v, 10),
      op: (a: number, b: number) => {
        const v = Math.floor(a / b);
        // console.log('in div', { a, b, v });
        return v;
      },
    }),
  ],
  [
    MULT_RE,
    ([, v]: string) => ({
      int: parseInt(v, 10),
      op: (a: number, b: number) => {
        const v = a * b;
        // console.log('in mult', {
        //   a,
        //   b,
        //   v,
        // });
        return v;
      },
    }),
  ],
  [
    BCK_RE,
    ([, v]: string) => ({
      op: (a: number) => {
        const v = a % 10 === 10 ? 0 : Math.floor(a / 10);

        // console.log('in bck', {
        //   v,
        //   a,
        // });

        return v;
      },
    }),
  ],
  [
    OCT_RE,
    ([, v]: string) => ({
      op: (a: number) => {
        const v = parseInt(a.toString(8));

        // console.log('in oct', { a, v });

        return v;
      },
    }),
  ],
  [
    SWAP_RE,
    ([, from, to]: string) => ({
      op: (a: number) => {
        const RE = new RegExp(from, 'g');
        const v = parseInt(('' + a).replace(RE, to), 10);

        // console.log('in swap', {
        //   from,
        //   to,
        //   v,
        // });

        return v;
      },
    }),
  ],
];

const parseExpression = (expression: string) => {
  for (let i = 0; i < transforms.length; i++) {
    const [re, tokenizer] = transforms[i];

    const match = expression.match(re);

    if (match) return tokenizer(match);
  }

  throw new Error(`Unmatched expression: ${expression}`);
};

let numberSet: Set<number> = new Set();

const input = '[oct] [bksp] [0->2] [*7] [9] [/2] [8] [1->9] [*5]'
  .replaceAll(/[\[\]]/g, '')
  .split(' ');

const genPerms = (incoming: string[]): string[] => {
  const ops = [];

  for (let i = 0; i < incoming.length; i++) {
    const v = incoming[i];

    for (let j = 0; j < input.length; j++) {
      ops.push(`${v}|${input[j]}`);
    }
  }

  return ops;
};

const processOps = (ops: string[]) => {
  let remove: number[] = [];
  const preLength = numberSet.size;

  ops.forEach((op, idx) => {
    let total = 0;

    const exps = op.split('|');

    for (let i = 0; i < exps.length; i++) {
      const exp = exps[i];

      const { op, int } = parseExpression(exp);

      total = int ? op(total, int) : op(total);

      if (total / 1_000 >= 10) {
        console.log('removing', idx);
        remove.push(idx);
        break;
      }

      numberSet.add(total);
    }
  });

  if (preLength === numberSet.size) {
    return [];
  }

  remove.forEach((idx) => ops.splice(idx, 1));

  return ops;
};

let buttonPressed = 1;
let ops = input;

do {
  processOps(ops);
  buttonPressed += 1;
  ops = genPerms(ops);
} while (buttonPressed <= 3);

console.log(
  'part 1:',
  [...numberSet].reduce((acc, v) => (acc += v))
);

const checkFound = (found: Set<number> | number[]) => {
  let keep: number[] = [];

  numberSet.forEach((distinct) => {
    input.forEach((baseOp) => {
      const { int, op } = parseExpression(baseOp);
      const candidate = int ? op(distinct, int) : op(distinct);

      if (candidate <= 9999 && !numberSet.has(candidate)) {
        keep.push(candidate);
      }
    });
  });

  return keep;
};

let currentFound: number[] = [...numberSet];

while (currentFound.length) {
  const found = checkFound(currentFound);
  numberSet = new Set([...numberSet, ...found]);
  currentFound = found;
}

console.log(
  'part 2:',
  [...numberSet].reduce((acc, v) => (acc += v))
);
