# Part 2

## Question 1
Line 12 will print the value `3` to the console. This is because variables declared with `var` have scope within the whole function, meaning we can access them from anywhere in the function. So since `i` has value `3` (`prices.length`) after the for loop ends, `console.log(i)` prints `3`.

## Question 2
Line 13 prints 150, since `discountedPrice` has scope within the whole function again. So at the end of the `for` loop, it is `prices[2] * (1-0.5)`, which evaluates to 150.

## Question 3
Line 14 prints 150 once again. Again, `finalPrice` is declared with `var`, so it is visible anywhere in the function. At the end of the `for` loop, `finalPrice` is `Math.round(discountedPrice * 100) / 100`. From the previous question, `discountedPrice` is 150, so `finalPrice` is also 150, meaning it prints 150.

## Question 4
The code will return `[50,100,150]`. This is because on every iteration we are simply subtracting off the discounted value. With inputs of `[100, 200, 300]` and `0.5` discount, this results in the output of `[50,100,150]`.

## Question 5
This will throw a ReferenceError. This is because variables declared with `let` only exist in the scope of their block (in this case the scope of the `for` loop). So trying to print `i` outside of the `for` loop will result in an error.

## Question 6
This will again throw a ReferenceError, for the same reasoning as above. `discountedPrice` was declared with `let` inside the `for` loop block, meaning it cannot be accessed outside of the `for` loop when we try printing it.

## Question 7
This will print 150. `finalPrice` is declared within the same scope that we use `console.log(finalPrice)`, meaning it is accessible to us there and we can successfully print the value. From [Question 3](#question-3), we know that `finalPrice` has the value 150 at the end of the `for` loop (the computation remains the same between the two questions, only the variable declarations changed.)

## Question 8
The code will return `[50,100,150]`. This is because on every iteration we are simply subtracting off the discounted value. With inputs of `[100, 200, 300]` and `0.5` discount, this results in the output of `[50,100,150]`. (The computation is the exact same as [Question 4](#question-4)).

## Question 9
This will throw a ReferenceError. This is because variables declared with `let` only exist in the scope of their block (in this case the scope of the `for` loop). So trying to print `i` outside of the `for` loop will result in an error.

## Question 10
Line 12 will print 3, since it is printing the `length` variable, which is equal to `prices.length`. Since we passed in an array of size 3, `length` will be 3. We are allowed to do this since `const` variables have scope within the same block, so a print from within the same block (the function `discountPrices`) will work.

## Question 11
This will return `[50,100,150]`. The code successfully runs because we never reassign any of the `consts` to a new object or array. We simply push items into the existing `discounted` array, which will not throw an error. The computation is the same as [Question 4](#question-4).

## Question 12
A. `student.name`
B. `student['Grad Year']`
C. `student.greeting();`
D. `student['Favorite Teacher'].name`
E. `student.courseLoad[0]`

## Question 13
### A.
Output: `'32'`  
Explanation: In this case, the `+` operator is treated as concatenation since one of the operands is a string. So it concatenates `'3'` with the string representation of `2`, becoming `'32'`.

### B.
Output: `1`  
Explanation: The `-` operator is only for numeric subtraction, so `'3'` becomes the integer `3`, and `3-2` evaluates to `1`.

### C.
Output: `3`  
Explanation: In this case, we are doing numeric addiction with the `+` operator, so `null` gets converted to `0`. Hence we get `3`.

### D.
Output: `'3null'`  
Explanation: Since one operand is a string, the `+` is for string concatenation, so we concatenate to get `'3null'` after `null` is converted to a string.

### E.
Output: `4`  
Here we are doing numeric addition, so `true` is converted to `1`. Therefore since 3+1=4, we get an output of `4`.

### F.
Output: `0`  
Explanation: Here we are doing numeric addition since there are no strings. `false` and `null` both equate to `0` numerically, so we get 0+0 = 0.

### G.
Output: `'3undefined'`  
Explanation: Since one operand is a string, we convert all operands into strings and do concatenation. This gives us `'3undefined'`.

### H.
Output: `NaN`  
Explanation: Here we are trying to do numeric subtraction. However, undefined is not representable as a number, so we get `NaN`.

## Question 14

### A.
Output: true  
Explanation: The `>` is for comparison, so the string is converted into a number for them to both be numbers. Thus this becomes `2 > 1`, which is `true`.

### B.
Output: `false`  
Explanation. Since both operands we are comparing are strings, we JS compares them lexicographically. It begins with the first characters of each string: `1` and `2`. Since 1 is less than 2, it outputs `false`.

### C.
Output: `true`  
Explanation: The `==` is for checking if two things have the same value, even if they don't have the same type. So the string `'2'` gets converted into an integer before the comparison, resulting in `true`.

### D.
Output: `false`  
Explanation: The `===` operator is for checking both value and type. Since both operands have the same value but not the same type, it returns false.

### E.
Output: `false`  
Explanation: JS converts `true` to `1` in order to do the comparison. Since 1 does not equal 2, it returns `false`.

### F.
Output: `true`  
Explanation: `Boolean(2)` converts the integer `2` to a boolean value. Since JS considers any non-zero number to be "truthy", this becomes `true`. Meaning the overall expression is `true`.

## Question 15.
The `==` operator checks for equality of values between the two operands, meaning it may convert some operands to a different data type to perform the conversion. However, `===` requires equality of types as well in order to return `true`. So `'1' == 1` returns `true`, but `'1' === 1` returns `false`.

## Question 16
[Question 16](part2-question16.js)

## Question 17
The result is `[2,4,6]`. We call `modifyArray` on the input of `[1,2,3]` and callback of `doSomething`, which simply takes a value and multiplies it by 2, returning the result. In the `modifyArray` function we simply loop through the length of the input (3), and push to a new array, `newArr` by calling `doSomething` on the elements of the input array. Since `doSomething` just multiplies the input by 2, `newArr` becomes `[2,4,6]` by the end which is returned by the function.

## Question 18
[Question 18](part2-question18.js)

# Question 19
The code will print this:
```
1
4
3
2
```
In that order. This is because JS starts with the synchronous code first. It prints `1` and then `4`. Then it gets to the setTimeout callback with a wait time of 0, and prints `3`. Finally it prints `2`, since it had the largest wait time (1 second).