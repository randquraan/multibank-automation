# Task 2: String Character Frequency

## Overview
This program counts character occurrences in a string and outputs them in the order of first appearance.

## Example
- **Input:** `"hello world"`
- **Output:** `h:1, e:1, l:3, o:2,  :1, w:1, r:1, d:1`

## How to Run

### Option 1: Using Node.js directly
```bash
npx ts-node tests-task2/character-frequency.ts
```

### Option 2: Compile and run
```bash
# Compile TypeScript
npx tsc tests-task2/character-frequency.ts

# Run JavaScript
node tests-task2/character-frequency.js
```

### Option 3: Import as a module
```typescript
import { countCharacterFrequency } from './tests-task2/character-frequency';

const result = countCharacterFrequency('hello world');
console.log(result); // h:1, e:1, l:3, o:2,  :1, w:1, r:1, d:1
```

## Implementation Details

### Approach
1. **Single Pass Algorithm**: Iterate through the string once to maintain O(n) time complexity
2. **Order Preservation**: Use an array to track characters in order of first appearance
3. **Efficient Counting**: Use a Map data structure for O(1) lookup and update operations
4. **Format Output**: Join character:count pairs with commas and spaces

### Assumptions
- **Case Sensitivity**: Uppercase and lowercase letters are treated as different characters (e.g., 'A' ≠ 'a')
- **Whitespace Included**: All whitespace characters (spaces, tabs, newlines) are counted
- **Special Characters**: Punctuation marks, symbols, and special characters are all counted
- **Empty String**: Returns an empty string for empty input
- **Order Matters**: Characters are output in the exact order they first appear in the input

### Edge Cases Handled
- ✅ Empty string
- ✅ Single character
- ✅ All same characters
- ✅ Special characters and symbols
- ✅ Whitespace characters
- ✅ Mixed case letters
- ✅ Numbers and alphanumeric strings

### Complexity Analysis
- **Time Complexity**: O(n) - Single pass through the string
- **Space Complexity**: O(k) - Where k is the number of unique characters

## Test Cases

The program includes several test cases demonstrating different scenarios:
- Basic example: "hello world"
- Repeated characters: "aabbcc"
- Simple word: "test"
- Empty string: ""
- Case sensitivity: "Hello World"
- Numbers: "12345"
- Special characters: "a!@#$%"
- Multiple spaces: "   multiple   spaces   "

