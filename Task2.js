const numbers = [32, 1, 2, 67, 33, 7, 99, 1];

function findMax(arr)
{
    return Math.max(...arr);
}

console.log(findMax(numbers));


function linearSearch(arr, target)
{
    for (let i = 0; i < arr.length; i++)
    {
        if (arr[i] === target) return i;
    }
    return -1;
}

console.log(linearSearch(numbers, 67));


function findMin(arr)
{
    return Math.min(...arr);
}

console.log(findMin(numbers));


function sumArray(arr)
{
    let sum = 0;

    arr.forEach(number =>
    {
        sum = sum + number;
    });

    return sum;
}

console.log(sumArray(numbers));


function fibonacci(n)
{
    const result = [0, 1];

    for (let i = 2; i < n; i++)
    {
        result.push(result[i - 1] + result[i - 2]);
    }

    return result.slice(0, n);
}

console.log(fibonacci(15));
