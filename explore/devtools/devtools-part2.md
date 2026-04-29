# Part 2

## Question 1
The bug was that when we directly take the values from the input boxes in the HTML site, we get string values. This results in string concatenation in JS, which is not the behavior we want. To fix it, we simply convert the strings to numbers using Number() on each of num1 and num2.

## Question 2
[Fix](../../expand/screenshots/fix.png)