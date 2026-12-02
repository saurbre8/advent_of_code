"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var data = fs.readFileSync('./Day6/day6inputspec.txt', 'utf-8');
var charGrid = data.split('\n').map(function (line) { return line.split(''); });
var numRows = charGrid.length;
var numCols = charGrid[0].length;
var rotatedCharGrid = [];
for (var col = 0; col < numCols; col++) {
    var newRow = [];
    for (var row = 0; row < numRows; row++) {
        newRow.push(charGrid[row][col]);
    }
    rotatedCharGrid.push(newRow);
}
console.log('Rotated Character Grid:');
for (var _i = 0, rotatedCharGrid_1 = rotatedCharGrid; _i < rotatedCharGrid_1.length; _i++) {
    var row = rotatedCharGrid_1[_i];
    console.log(row.join(''));
}
