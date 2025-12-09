/**
 * Task 2: String Character Frequency (JavaScript version)
 */

/**
 * Counts character occurrences in a string and returns them in order of first appearance
 * @param {string} input - The input string to analyze
 * @returns {string} A formatted string showing character:count pairs
 */
function countCharacterFrequency(input) {
  // Handle edge case: empty string
  if (input.length === 0) {
    return '';
  }

  // Map to store character counts
  const charCount = new Map();
  // Array to maintain order of first appearance
  const orderOfAppearance = [];

  // Iterate through each character in the string
  for (const char of input) {
    // If character seen for the first time, add to order array
    if (!charCount.has(char)) {
      orderOfAppearance.push(char);
      charCount.set(char, 0);
    }
    // Increment count for this character
    charCount.set(char, (charCount.get(char) || 0) + 1);
  }

  // Build output string in order of first appearance
  const result = orderOfAppearance.map(char => {
    const count = charCount.get(char) || 0;
    return `${char}:${count}`;
  });

  return result.join(', ');
}

// Example from requirements
console.log('Task 2: String Character Frequency');
console.log('='.repeat(50));
console.log();

const example1 = 'hello world';
console.log(`Input: "${example1}"`);
console.log(`Output: ${countCharacterFrequency(example1)}`);
console.log();

console.log('Additional Test Cases:');
console.log('='.repeat(50));

const testCases = [
  'hello world',
  'aabbcc',
  'test',
  '',
  'Hello World',
  '12345',
  'a!@#$%',
  '   multiple   spaces   ',
];

testCases.forEach(test => {
  const result = countCharacterFrequency(test);
  console.log(`Input: "${test}"`);
  console.log(`Output: ${result}`);
  console.log();
});

