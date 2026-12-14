const arr = [
  3, 225, 1, 225, 6, 6, 1100, 1, 238, 225, 104, 0, 1002, 114, 46, 224, 1001,
  224, -736, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 3, 224, 1, 223, 224,
  223, 1, 166, 195, 224, 1001, 224, -137, 224, 4, 224, 102, 8, 223, 223, 101, 5,
  224, 224, 1, 223, 224, 223, 1001, 169, 83, 224, 1001, 224, -90, 224, 4, 224,
  102, 8, 223, 223, 1001, 224, 2, 224, 1, 224, 223, 223, 101, 44, 117, 224, 101,
  -131, 224, 224, 4, 224, 1002, 223, 8, 223, 101, 5, 224, 224, 1, 224, 223, 223,
  1101, 80, 17, 225, 1101, 56, 51, 225, 1101, 78, 89, 225, 1102, 48, 16, 225,
  1101, 87, 78, 225, 1102, 34, 33, 224, 101, -1122, 224, 224, 4, 224, 1002, 223,
  8, 223, 101, 7, 224, 224, 1, 223, 224, 223, 1101, 66, 53, 224, 101, -119, 224,
  224, 4, 224, 102, 8, 223, 223, 1001, 224, 5, 224, 1, 223, 224, 223, 1102, 51,
  49, 225, 1101, 7, 15, 225, 2, 110, 106, 224, 1001, 224, -4539, 224, 4, 224,
  102, 8, 223, 223, 101, 3, 224, 224, 1, 223, 224, 223, 1102, 88, 78, 225, 102,
  78, 101, 224, 101, -6240, 224, 224, 4, 224, 1002, 223, 8, 223, 101, 5, 224,
  224, 1, 224, 223, 223, 4, 223, 99, 0, 0, 0, 677, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0, 1105, 0, 99999, 1105, 227, 247, 1105, 1, 99999, 1005, 227, 99999, 1005, 0,
  256, 1105, 1, 99999, 1106, 227, 99999, 1106, 0, 265, 1105, 1, 99999, 1006, 0,
  99999, 1006, 227, 274, 1105, 1, 99999, 1105, 1, 280, 1105, 1, 99999, 1, 225,
  225, 225, 1101, 294, 0, 0, 105, 1, 0, 1105, 1, 99999, 1106, 0, 300, 1105, 1,
  99999, 1, 225, 225, 225, 1101, 314, 0, 0, 106, 0, 0, 1105, 1, 99999, 1107,
  226, 677, 224, 102, 2, 223, 223, 1006, 224, 329, 101, 1, 223, 223, 1108, 226,
  677, 224, 1002, 223, 2, 223, 1005, 224, 344, 101, 1, 223, 223, 8, 226, 677,
  224, 102, 2, 223, 223, 1006, 224, 359, 1001, 223, 1, 223, 1007, 226, 677, 224,
  1002, 223, 2, 223, 1005, 224, 374, 101, 1, 223, 223, 1008, 677, 677, 224,
  1002, 223, 2, 223, 1005, 224, 389, 1001, 223, 1, 223, 1108, 677, 226, 224,
  1002, 223, 2, 223, 1006, 224, 404, 1001, 223, 1, 223, 1007, 226, 226, 224,
  1002, 223, 2, 223, 1005, 224, 419, 1001, 223, 1, 223, 1107, 677, 226, 224,
  1002, 223, 2, 223, 1006, 224, 434, 101, 1, 223, 223, 108, 677, 677, 224, 1002,
  223, 2, 223, 1005, 224, 449, 1001, 223, 1, 223, 1107, 677, 677, 224, 102, 2,
  223, 223, 1005, 224, 464, 1001, 223, 1, 223, 108, 226, 226, 224, 1002, 223, 2,
  223, 1006, 224, 479, 1001, 223, 1, 223, 1008, 226, 226, 224, 102, 2, 223, 223,
  1005, 224, 494, 101, 1, 223, 223, 108, 677, 226, 224, 102, 2, 223, 223, 1005,
  224, 509, 1001, 223, 1, 223, 8, 677, 226, 224, 1002, 223, 2, 223, 1006, 224,
  524, 101, 1, 223, 223, 7, 226, 677, 224, 1002, 223, 2, 223, 1006, 224, 539,
  101, 1, 223, 223, 7, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 554, 1001,
  223, 1, 223, 7, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 569, 101, 1, 223,
  223, 107, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 584, 101, 1, 223, 223,
  1108, 677, 677, 224, 102, 2, 223, 223, 1006, 224, 599, 1001, 223, 1, 223,
  1008, 677, 226, 224, 1002, 223, 2, 223, 1005, 224, 614, 1001, 223, 1, 223, 8,
  677, 677, 224, 1002, 223, 2, 223, 1006, 224, 629, 1001, 223, 1, 223, 107, 226,
  677, 224, 1002, 223, 2, 223, 1006, 224, 644, 101, 1, 223, 223, 1007, 677, 677,
  224, 102, 2, 223, 223, 1006, 224, 659, 101, 1, 223, 223, 107, 226, 226, 224,
  1002, 223, 2, 223, 1006, 224, 674, 1001, 223, 1, 223, 4, 223, 99, 226,
];

const findOpCode = (ins) => {
  return ins % 100;
};

const findModes = (ins) => {
  const insChar = String(ins).split("");
  const mode1 = insChar.at(-3) === undefined ? 0 : Number(insChar.at(-3));
  const mode2 = insChar.at(-4) === undefined ? 0 : Number(insChar.at(-4));

  return [mode1, mode2];
};

const findOperands = (program, pointer, modes, count) => {
  const operands = [];

  for (let i = 0; i < count; i++) {
    if (modes[i] === 0) operands.push(program[program[pointer + i + 1]]);
    if (modes[i] === 1) operands.push(program[pointer + i + 1]);
  }

  return operands;
};

const add = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  const resultAdd = program[pointer + 3];

  program[resultAdd] = operands[0] + operands[1];
  computer.pointer += 4;
};

const multiply = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  const resultAdd = program[pointer + 3];

  program[resultAdd] = operands[0] * operands[1];
  computer.pointer += 4;
};

const executeInput = (computer) => {
  const { program, pointer, input } = computer;

  program[program[pointer + 1]] = input;
  computer.pointer += 2;
};

const output = (computer) => {
  const { program, pointer } = computer;

  console.log(program[program[pointer + 1]]);
  computer.pointer += 2;
};

const jumpIfTrue = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  computer.pointer = operands[0] !== 0 ? operands[1] : computer.pointer + 3;
};

const jumpIfFalse = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  computer.pointer = operands[0] === 0 ? operands[1] : computer.pointer + 3;
};

const jumpIfLess = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  const resultAdd = program[pointer + 3];

  program[resultAdd] = operands[0] < operands[1] ? 1 : 0;

  computer.pointer += 4;
};

const jumpIfEqual = (computer) => {
  const { program, pointer } = computer;

  const instruction = program[pointer];
  const positionModes = findModes(instruction);
  const operands = findOperands(program, pointer, positionModes, 2);

  const resultAdd = program[pointer + 3];

  program[resultAdd] = operands[0] === operands[1] ? 1 : 0;

  computer.pointer += 4;
};

const runProgram = (program, input) => {
  const computer = {
    program,
    pointer: 0,
    input,
  };

  while (true) {
    switch (findOpCode(computer.program[computer.pointer])) {
      case 1:
        add(computer);
        break;

      case 2:
        multiply(computer);
        break;

      case 3:
        executeInput(computer);
        break;

      case 4:
        output(computer);
        break;

      case 5:
        jumpIfTrue(computer);
        break;

      case 6:
        jumpIfFalse(computer);
        break;

      case 7:
        jumpIfLess(computer);
        break;

      case 8:
        jumpIfEqual(computer);
        break;

      case 99:
        return program;
    }
  }
};

console.log(runProgram(arr, 5));
