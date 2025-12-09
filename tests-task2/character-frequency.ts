
/**
 * Counts character occurrences in a string and returns them in order of first appearance
 * @param input - The input string to analyze
 * @returns A formatted string showing character:count pairs in order of first appearance
 * 
 * @example
 * countCharacterFrequency("hello world")
 * // Returns: "h:1, e:1, l:3, o:2,  :1, w:1, r:1, d:1"
 */
export function countCharacterFrequency(input: string): string {
  // Handle edge case: empty string
  if (input.length === 0) {
    return '';
  }

  // Map to store character counts
  const charCount = new Map<string, number>();
  // Array to maintain order of first appearance
  const orderOfAppearance: string[] = [];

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

/**
 * Main function to run the program
 * Can be executed directly or imported as a module
 */
function main() {
  // Example from requirements
  const example1 = 'hello world';
  console.log(`Input: "${example1}"`);
  console.log(`Output: ${countCharacterFrequency(example1)}`);
  console.log();

  // Additional test cases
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

  console.log('Additional Test Cases:');
  console.log('='.repeat(50));
  testCases.forEach(test => {
    const result = countCharacterFrequency(test);
    console.log(`Input: "${test}"`);
    console.log(`Output: ${result}`);
    console.log();
  });
}

// Run main function if this file is executed directly
if (require.main === module) {
  main();
}

