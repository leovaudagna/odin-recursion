function mergeSort(arr){
    if(arr.length <= 1){        
        return arr
    }
    
    let firstHalf = arr.slice(0, arr.length / 2);
    let secondHalf = arr.slice(arr.length / 2);
    let firsHalfSorted = mergeSort(firstHalf);
    let secondHalfSorted = mergeSort(secondHalf);          

    const result = merge(firsHalfSorted, secondHalfSorted);
    return result;

}

function merge(left, right) {
    let result = [];

    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {

        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    while (i < left.length) {
        result.push(left[i]);
        i++;
    }

    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    return result;
}
