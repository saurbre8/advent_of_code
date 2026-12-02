"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var data = fs.readFileSync('./Day6/day6input.txt', 'utf-8');
var lines2DArray = data.split('\n').map(function (line) { return line.trim().split(/\s+/); });
var lastRow = lines2DArray[lines2DArray.length - 1];
var sum = 0;
var finalSum = 0;
for (var i = 0; i < lastRow.length; i++) {
    if (lastRow[i] === '+') {
        sum = 0;
        for (var j = 0; j < lines2DArray.length - 1; j++) {
            sum += parseInt(lines2DArray[j][i]);
        }
    }
    if (lastRow[i] === '*') {
        sum = 1;
        for (var j = 0; j < lines2DArray.length - 1; j++) {
            sum *= parseInt(lines2DArray[j][i]);
        }
    }
    finalSum += sum;
}
console.log(finalSum);
