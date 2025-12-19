// 1. push va pop

// 1-masala
let a = [];
a.push(1, 2, 3, 4, 5);
let x = a.pop();
a.push(x * 2);
a;

// 2-masala
let words = ['Salom', 'Dunyo', 'Javascript'];
let arxiv = [];
arxiv.push(words.pop());
words;
arxiv;

// 3-masala
let nums = [3, 7, 2, 9, 4];
let sum = 0;
while (nums.length > 0) {
  sum += nums.pop();
}
sum;


// 2. unshift va shift

// 1-masala
let navbat = ['Ali', 'Vali', 'Gani'];
navbat.unshift('Eshmat');
let chiqdi = navbat.shift();
navbat;
chiqdi;

// 2-masala
let b = [10, 20, 30, 40];
b.push(b.shift());
b;

// 3-masala
let news = ['n1', 'n2', 'n3'];
news.unshift('n4');
if (news.length > 4) {
  news.pop();
}
news;


// 3. splice

// 1-masala
let c = [10, 20, 30, 40, 50];
c.splice(2, 1, 31, 32);
c;

// 2-masala
let fruits = ['olma', 'banan', 'uzum', 'nok', 'shaftoli'];
let mid = Math.floor((fruits.length - 1) / 2);
fruits.splice(mid, 2);
fruits;

// 3-masala
let d = [5, -3, 7, -1, 9];
for (let i = 0; i < d.length; i++) {
  if (d[i] < 0) {
    d.splice(i, 1, 0);
  }
}
d;
// 4. slice

// 1-masala
let pages = [];
for (let i = 1; i <= 20; i++) pages.push(i);
let part1 = pages.slice(1, 5);
part1;

// 2-masala
let part2 = pages.slice(-3);
part2;

// 3-masala
let original = [1, 2, 3, 4];
let copy = original.slice();
copy.push(5);
original;
copy;


// 5. forEach

// 1-masala
let prices = [100, 200, 300];
prices.forEach(n => console.log(n * 0.9));

// 2-masala
let names = ['Ali', 'Vali', 'Gani'];
names.forEach(n => console.log(n + ' - ' + n.length + ' harf'));

// 3-masala
let nums2 = [1, 2, 3, 4, 5, 6];
let sum2 = 0;
nums.forEach(n => {
  if (n % 2 === 0) sum += n;
});
sum;
