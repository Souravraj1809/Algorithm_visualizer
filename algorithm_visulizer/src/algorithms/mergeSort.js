// Merge Sort — O(n log n) time, O(n) space
export function mergeSortAnimations(array) {
  const animations = [];
  const arr = array.slice();
  if (arr.length <= 1) return animations;
  const aux = arr.slice();
  mergeSortHelper(arr, aux, 0, arr.length - 1, animations);
  // Mark all sorted
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'sorted', index: i });
  }
  return animations;
}

function mergeSortHelper(arr, aux, start, end, animations) {
  if (start >= end) return;
  const mid = Math.floor((start + end) / 2);
  mergeSortHelper(aux, arr, start, mid, animations);
  mergeSortHelper(aux, arr, mid + 1, end, animations);
  merge(arr, aux, start, mid, end, animations);
}

function merge(arr, aux, start, mid, end, animations) {
  let i = start;
  let j = mid + 1;
  let k = start;

  while (i <= mid && j <= end) {
    animations.push({ type: 'compare', indices: [i, j] });

    if (aux[i] <= aux[j]) {
      animations.push({ type: 'overwrite', index: k, value: aux[i] });
      arr[k++] = aux[i++];
    } else {
      animations.push({ type: 'overwrite', index: k, value: aux[j] });
      arr[k++] = aux[j++];
    }
  }

  while (i <= mid) {
    animations.push({ type: 'overwrite', index: k, value: aux[i] });
    arr[k++] = aux[i++];
  }

  while (j <= end) {
    animations.push({ type: 'overwrite', index: k, value: aux[j] });
    arr[k++] = aux[j++];
  }
}

export const mergeSortInfo = {
  name: 'Merge Sort',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',
  description:
    'Merge Sort divides the array in half repeatedly until single elements remain, then merges them back in sorted order. It is a stable, divide-and-conquer algorithm.',
  howItWorks: [
    'Divide the array into two halves.',
    'Recursively split each half until you have sub-arrays of size 1 (a single element is always sorted).',
    'Merge two sorted sub-arrays: compare front elements of each, place the smaller one into the result.',
    'Continue merging until one sub-array is exhausted, then copy the remaining elements.',
    'The merge step produces a sorted sub-array; repeat merging upward.',
    'When the final merge completes, the entire array is sorted.',
  ],
  pseudocode: `mergeSort(arr, start, end):
  if start >= end: return
  mid = (start + end) / 2
  mergeSort(arr, start, mid)
  mergeSort(arr, mid+1, end)
  merge(arr, start, mid, end)

merge(arr, start, mid, end):
  // compare elements from left & right halves
  // write smaller element into result
  // copy any remaining elements`,
};
