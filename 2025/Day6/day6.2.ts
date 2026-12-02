import * as fs from 'fs';

const data = fs.readFileSync('./Day6/day6inputspec.txt', 'utf-8');
const charGrid = data.split('\n').map(line => line.split(''));

const numRows = charGrid.length;
const numCols = charGrid[0].length;
const rotatedCharGrid: string[][] = [];
for (let col = 0; col < numCols; col++) {
  const newRow: string[] = [];
  for (let row = 0; row < numRows; row++) {
    newRow.push(charGrid[row][col]);
  }
  rotatedCharGrid.push(newRow);
}

console.log('Rotated Character Grid:');
for (const row of rotatedCharGrid) {
  console.log(row.join(''));
}






