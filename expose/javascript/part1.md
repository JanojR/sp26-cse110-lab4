# Part 1

## Question 1
Line 9 prints this:  
values added: 20

## Question 2
Line 13 prints this:  
final result: 20

## Question 3
We shouldn't use `var` because it is function-scoped instead of block-scoped like `let`. This makes the code harder to read, since we only need to use `result` in the if block ideally. 

---

## Question 4
Line 9 prints this:  
values added: 20

## Question 5
Line 13 causes a ReferenceError. This is because `result` is only defined in the scope of the `if` block, since it was defined with `let`. Once we exit the `if` block, it is no longer defined.

---

## Question 6
This code will throw an error. This is because we are reassigning a `const` variable in line 7. `const` variables cannot be reassigned after declaration.

## Question 7
This code will throw an error. This is because we are reassigning a `const` variable in line 7. `const` variables cannot be reassigned after declaration.

---