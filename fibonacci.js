function fibsRec(n){       
    if (n === 1) { return [0]}
    if (n === 2) { return [0,1]}
    
    let fibsRecArr = fibsRec(n - 1);

    let newNumber = fibsRecArr[fibsRecArr.length - 2] + fibsRecArr[fibsRecArr.length - 1];
    fibsRecArr.push(newNumber);

    return fibsRecArr;
}

function fibs(n){
    if (n === 0) { return [0]}
    if (n === 1) { return [0,1]}
    
    let fibsArr = [0, 1];

    for(let x = 2; x < n; x++){
        let newNumber = fibsArr[x-1] + fibsArr[x-2];
        fibsArr.push(newNumber);
    }
    return fibsArr;
}
