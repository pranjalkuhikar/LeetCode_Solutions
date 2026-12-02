/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */

function firstPos(nums,target){
    let left=0;
    let right=nums.length-1;
    let first=-1;
    while(left<=right){
        let mid=Math.floor(left+(right-left)/2);
        if(nums[mid]===target){
            first=mid
            right=mid-1;
        }else if(nums[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return first;
}

function lastPos(nums,target){
    let left=0;
    let right=nums.length-1;
    let last=-1;
    while(left<=right){
        let mid=Math.floor(left+(right-left)/2);
        if(nums[mid]===target){
            last=mid
            left=mid+1;
        }else if(nums[mid]<target){
            left=mid+1;
        }else{
            right=mid-1;
        }
    }
    return last;
}

var searchRange = function(nums, target) {
    if(nums===null || nums.length===0){
        return [-1,-1];
    }
    let first=firstPos(nums,target);
    if(first===-1){
        return[-1,-1];
    }
    let last=lastPos(nums,target);
    return [first,last]
};