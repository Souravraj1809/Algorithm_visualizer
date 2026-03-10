// Bubble Sort — O(n²) time, O(1) space
export function bubbleSortAnimations(array) {
  const animations = [];
  const arr = array.slice();
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Compare
      animations.push({ type: 'compare', indices: [j, j + 1] });

      if (arr[j] > arr[j + 1]) {
        // Swap
        animations.push({ type: 'swap', indices: [j, j + 1] });
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
    // Mark sorted
    animations.push({ type: 'sorted', index: n - i - 1 });
  }
  animations.push({ type: 'sorted', index: 0 });

  return animations;
}

export const bubbleSortInfo = {
  name: 'Bubble Sort',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  description:
    'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
  howItWorks: [
    'Start from the first element, compare it with the next element.',
    'If the current element is greater than the next, swap them.',
    'Move to the next pair and repeat the comparison.',
    'After one full pass, the largest unsorted element "bubbles up" to its correct position at the end.',
    'Repeat the process for the remaining unsorted part of the array.',
    'Stop when a full pass completes with zero swaps — the array is sorted.',
  ],
  pseudocode: `for i = 0 to n-2:
  for j = 0 to n-i-2:
    if arr[j] > arr[j+1]:
      swap(arr[j], arr[j+1])
  // arr[n-i-1] is now sorted`,
};
