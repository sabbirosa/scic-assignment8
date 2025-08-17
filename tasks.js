// Task 1
function reverseString(str) {
  return str.split("").reverse().join("");
}

reverseString("hello");

// Task 2
function countVowels(str) {
  const vowels = "AEIOUaeiou";
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

countVowels("programming");

// Task 3
function checkPalindrome(str) {
  let i = 0;
  let j = str.length - 1;

  while (i != j && i < j) {
    if (str[i] != str[j]) return false;
    i++;
    j--;
  }

  return true;
}

checkPalindrome("madam");
checkPalindrome("hello");
checkPalindrome("maam");

// Task 4
function findMaximumNumber(nums) {
  let maxNum = -Infinity;

  for (const num of nums) {
    if (num > maxNum) {
      maxNum = num;
    }
  }

  return maxNum;
}

findMaximumNumber([5, 1, 9, 3]);

// Task 5
function removeDuplicatesFromArray(arr) {
  const res = [];

  for (const item of arr) {
    if (!res.includes(item)) {
      res.push(item);
    }
  }

  return res;
}

removeDuplicatesFromArray([1, 2, 2, 3, 4, 4]);

// Task 6
function sumOfArray(nums) {
  let res = 0;

  for (let i = 0; i < nums.length; i++) {
    res += nums[i];
  }

  return res;
}

sumOfArray([1, 2, 3, 4]);

// Task 7
function findEvenNumbers(nums) {
  const res = [];

  for (const num of nums) {
    if (num % 2 == 0) {
      res.push(num);
    }
  }

  return res;
}

findEvenNumbers([1, 2, 3, 4, 5, 6]);

// Task 8
function capitalizeFirstLetter(str) {
  const res = str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());

  return res.join(" ");
}

capitalizeFirstLetter("hello world");

// Task 9
function factorialNumber(n) {
  let res = 1;

  for (let i = 1; i <= n; i++) {
    res *= i;
  }

  return res;
}

factorialNumber(5);

// Task 10
function pingPongChallenge(num) {
  const res = [];

  for (let i = 1; i <= num; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      res.push("PingPong");
    } else if (i % 3 == 0) {
      res.push("Ping");
    } else if (i % 5 == 0) {
      res.push("Pong");
    } else {
      res.push(i);
    }
  }

  return res.join(", ");
}

pingPongChallenge(20);
