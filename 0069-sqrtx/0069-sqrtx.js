/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    let left=0;
    let right=x;
    let result=0;
    while(left<=right){
        let mid=Math.floor(left+(right-left)/2);
        let sq=mid*mid;
        if(sq===x){
            return mid;
        }else if(sq<x){
            result = mid
            left=mid+1
        }else{
            right=mid-1;
        }
    }
    return result
};