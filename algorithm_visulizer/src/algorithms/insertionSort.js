// Insertion Sort — O(n²) time, O(1) space
export function insertionSortAnimations(array) {
  const animations = [];
  const arr = array.slice();
  const n = arr.length;

  animations.push({ type: 'sorted', index: 0 });

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    animations.push({ type: 'compare', indices: [i, j] });

    while (j >= 0 && arr[j] > key) {
      animations.push({ type: 'swap', indices: [j, j + 1] });
      arr[j + 1] = arr[j];
      j--;
      if (j >= 0) {
        animations.push({ type: 'compare', indices: [j, j + 1] });
      }
    }
    arr[j + 1] = key;
    animations.push({ type: 'sorted', index: i });
  }

  return animations;
}

export const insertionSortInfo = {
  name: 'Insertion Sort',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  description:
    'Insertion Sort builds the final sorted array one item at a time. It picks each element and places it in its correct position among the already sorted elements.',
  howItWorks: [
    'Consider the first element as already sorted.',
    'Pick the next element (the "key") from the unsorted part.',
    'Compare the key with elements in the sorted section, moving right-to-left.',
    'Shift each larger element one position to the right to make room.',
    'Insert the key into its correct position.',
    'Repeat until all elements are placed — the array is sorted.',
  ],
  pseudocode: `for i = 1 to n-1:
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key:
    arr[j+1] = arr[j]  // shift right
    j = j - 1
  arr[j+1] = key       // insert`,
};
