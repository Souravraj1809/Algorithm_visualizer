// Quick Sort — O(n log n) avg time, O(log n) space
export function quickSortAnimations(array) {
  const animations = [];
  const arr = array.slice();
  quickSortHelper(arr, 0, arr.length - 1, animations);
  // Mark all as sorted at end
  for (let i = 0; i < arr.length; i++) {
    animations.push({ type: 'sorted', index: i });
  }
  return animations;
}

function quickSortHelper(arr, low, high, animations) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high, animations);
    quickSortHelper(arr, low, pivotIndex - 1, animations);
    quickSortHelper(arr, pivotIndex + 1, high, animations);
  }
}

function partition(arr, low, high, animations) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    animations.push({ type: 'compare', indices: [j, high] });

    if (arr[j] <= pivot) {
      i++;
      if (i !== j) {
        animations.push({ type: 'swap', indices: [i, j] });
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
  }

  if (i + 1 !== high) {
    animations.push({ type: 'swap', indices: [i + 1, high] });
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  }

  return i + 1;
}

export const quickSortInfo = {
  name: 'Quick Sort',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(log n)',
  description:
    'Quick Sort picks a pivot element and partitions the array around it so that elements smaller than the pivot are on the left and larger ones on the right. It then recursively sorts the two halves.',
  howItWorks: [
    'Choose a pivot element (here we use the last element).',
    'Partition: rearrange so all elements ≤ pivot are on its left, and all > pivot are on its right.',
    'After partitioning, the pivot is in its final sorted position.',
    'Recursively apply the same process to the left sub-array and the right sub-array.',
    'Base case: sub-arrays of size 0 or 1 are already sorted.',
    'Once all recursive calls complete, the entire array is sorted.',
  ],
  pseudocode: `quickSort(arr, low, high):
  if low < high:
    pivotIdx = partition(arr, low, high)
    quickSort(arr, low, pivotIdx - 1)
    quickSort(arr, pivotIdx + 1, high)

partition(arr, low, high):
  pivot = arr[high]
  i = low - 1
  for j = low to high-1:
    if arr[j] <= pivot:
      i++; swap(arr[i], arr[j])
  swap(arr[i+1], arr[high])
  return i + 1`,
};
