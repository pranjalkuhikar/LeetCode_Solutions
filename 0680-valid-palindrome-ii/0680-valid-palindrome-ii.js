/**
 * @param {string} s
 * @return {boolean}
 */
function checkPalindrome(left,right,s){
    while(left<right){
        if(s.charAt(left)!=s.charAt(right)){
            return false;
        }
        left++;
        right--;
    }
    return true;
}

var validPalindrome = function(s) {
    let left = 0;
    let right = s.length-1;
    while(left<right){
        if(s.charAt(left)!=s.charAt(right)){
           return checkPalindrome(left+1,right,s) || checkPalindrome(left,right-1,s)
        }
        left++;
        right--;
    }
    return true;
};