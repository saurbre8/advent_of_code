import * as fs from 'fs';

const data = fs.readFileSync('./Day6/day6input.txt', 'utf-8');
const lines2DArray = data.split('\n').map(line => line.trim().split(/\s+/));

let lastRow = lines2DArray[lines2DArray.length - 1];
let sum = 0;
let finalSum = 0;

for (let i = 0; i < lastRow.length; i++) {
  if (lastRow[i] === '+') {
    sum = 0;
    for (let j = 0; j < lines2DArray.length - 1; j++) {
      sum += parseInt(lines2DArray[j][i]);
    }
  }
  if (lastRow[i] === '*') {
    sum = 1;
    for (let j = 0; j < lines2DArray.length - 1; j++) {
      sum *= parseInt(lines2DArray[j][i]);
    }
  }
  finalSum += sum;
}
console.log(finalSum);
