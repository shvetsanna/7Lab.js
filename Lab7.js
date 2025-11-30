'use strict';

function removeOne(arr, value) {
    const pos = arr.indexOf(value);
    if (pos >= 0) arr.splice(pos, 1);
}

function removeMany(arr, ...values) {
    for (const v of values) {
        removeOne(arr, v);
    }
}

function toUnique(arr) {
    return arr.filter((item, i) => arr.indexOf(item) === i);
}

function diff(arr1, arr2) {
    return arr1.filter(x => !arr2.includes(x));
}


const nums1 = [4, 7, 1, 7, 3];
removeOne(nums1, 7);
console.log(nums1);

const nums2 = [10, 20, 30, 40, 50];
removeMany(nums2, 20, 50);
console.log(nums2);

const mixed = ['apple', 'banana', 'apple', 'orange', 'banana'];
console.log(toUnique(mixed));

const a = [1, 2, 3, 4];
const b = [2, 4];
console.log(diff(a, b));