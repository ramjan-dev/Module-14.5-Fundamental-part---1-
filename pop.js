const friends = [' balam', ' salam ','kalam']
//friends .push ( 'khailm');
console.log ( friends)
friends .pop ();
console.log ( friends);
friends.pop ();
console.log(friends)

/**
 * 
 * জাভাস্ক্রিপ্টে .pop() মেথড ব্যবহার করে একটি অ্যারের একদম শেষের উপাদান (last element) মুছে ফেলা হয় এবং সেই মুছে ফেলা উপাদানটি রিটার্ন করা হয় [৫, ৬]। এটি মূল অ্যারের আকার (length) ১ কমিয়ে দেয় [৬]। এটি কোনো আর্গুমেন্ট নেয় না [৬]। 
 * 
 * 
 * ----------------ব্যবহার------- 
 * 

 * let fruits = ["Apple", "Banana", "Orange"];
let lastFruit = fruits.pop(); // 'Orange' মুছে ফেলা হলো

console.log(lastFruit); // আউটপুট: 'Orange'
console.log(fruits);    // আউটপুট: ["Apple", "Banana"]
*
 বিষয়সমূহ:
কাজ: সর্বশেষ উপাদান মুছে ফেলা [৫]।
পরিবর্তন: মূল অ্যারেটি পরিবর্তিত হয় [৬]।
রিটার্ন: মুছে ফেলা উপাদানটি (removed element) পাওয়া যায় [৫]।
খালি অ্যারে: যদি অ্যারে খালি থাকে, তবে এটি undefined রিটার্ন করে [৬]। 
*
*
 * 
 */
