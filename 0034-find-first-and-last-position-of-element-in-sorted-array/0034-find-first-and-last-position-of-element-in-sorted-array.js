/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

var first = function(nums, target) {
    let left=0;
    let right=nums.length-1;
    let firstPos=-1
    while(left<=right){
        let mid=Math.floor(left+(right-left)/2);
        if(nums[mid]===target){
            firstPos=mid;
            right=mid-1;
        }
        else if(nums[mid]<target){
            left=mid+1;
        }else{
            right=mid-1
        }
    }
    return firstPos;
};


var second = function(nums, target) {
    let left=0;
    let right=nums.length-1;
    let secondPos=-1;
    while(left<=right){
        let mid=Math.floor(left+(right-left)/2);
        if(nums[mid]===target){ 
            secondPos=mid;
            left=mid+1;
        }
        else if(nums[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return secondPos;
};

var searchRange = function(nums, target) {
    if(nums.length===0) return [-1,-1]
    let firstPos=first(nums,target)
    if(firstPos===-1) return[-1,-1]
    let secondPos=second(nums,target)
    return [firstPos,secondPos]
};