// Selection Sort — O(n²) time, O(1) space
export function selectionSortAnimations(array) {
  const animations = [];
  const arr = array.slice();
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      animations.push({ type: 'compare', indices: [minIdx, j] });
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      animations.push({ type: 'swap', indices: [i, minIdx] });
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }

    animations.push({ type: 'sorted', index: i });
  }
  animations.push({ type: 'sorted', index: n - 1 });

  return animations;
}

export const selectionSortInfo = {
  name: 'Selection Sort',
  timeComplexity: 'O(n²)',
  spaceComplexity: 'O(1)',
  description:
    'Selection Sort divides the array into a sorted and unsorted region. It repeatedly selects the smallest element from the unsorted region and moves it to the end of the sorted region.',
  howItWorks: [
    'Divide the array into two parts: sorted (left) and unsorted (right). Initially the sorted part is empty.',
    'Scan the entire unsorted section to find the minimum element.',
    'Swap the minimum with the first unsorted element — it joins the sorted section.',
    'The boundary between sorted and unsorted moves one position to the right.',
    'Repeat until the unsorted section has only one element left.',
    'The array is now fully sorted.',
  ],
  pseudocode: `for i = 0 to n-2:
  minIdx = i
  for j = i+1 to n-1:
    if arr[j] < arr[minIdx]:
      minIdx = j
  swap(arr[i], arr[minIdx])`,
};
