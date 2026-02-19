/**
 * হ্যাঁ, জাভাস্ক্রিপ্ট অ্যারে (JavaScript Array) নিয়ে বাংলায় প্রচুর টিউটোরিয়াল ও রিসোর্স আছে। আপনি Anisul Islam, Programming Shikhbo (YouTube) বা বিভিন্ন ব্লগ যেমন devsonket.com এ বাংলায় অ্যারে তৈরি, মেথড (map, filter, reduce), এবং ইনডেক্সিং শিখতে পারেন [২, ৩, ৪, ৫]। 
অ্যারে সম্পর্কিত কিছু গুরুত্বপূর্ণ বিষয় (বাংলায়):
তৈরি করা: let arr = [1, 2, 3]; [১]
এলিমেন্ট যোগ: arr.push(4); বা arr.unshift(0); [২]
এলিমেন্ট রিমুভ: arr.pop(); বা arr.shift();
দৈর্ঘ্য: arr.length; 
 * 
 */
/**
 * ----------------
 */
/**
 * 
 * JavaScript-এ .includes() মেথডটি একটি অ্যারে (Array) বা স্ট্রিংয়ের (String) মধ্যে নির্দিষ্ট কোনো উপাদান বা ভ্যালু আছে কি না তা পরীক্ষা করে। এটি একটি বুলিয়ান (true অথবা false) ভ্যালু রিটার্ন করে। এটি ES6-এর একটি জনপ্রিয় এবং সহজ মেথড, যা খুঁজে পেলে true এবং না পেলে false দেয়
 * 
 * -----------------
 */
/**
 * 
 * জাভাস্ক্রিপ্টে join() মেথড ব্যবহার করে একটি অ্যারের (Array) সব উপাদানকে নির্দিষ্ট কমা বা চিহ্ন দিয়ে যুক্ত করে একটি স্ট্রিং (String) তৈরি করা যায়। এটি মূল অ্যারে পরিবর্তন করে না, বরং নতুন একটি স্ট্রিং রিটার্ন করে। যেমন: array.join("-") প্রতিটি উপাদানের মাঝে ড্যাশ যুক্ত করবে। 
 * 
 * ---------------- 
 * 
 * // একটি উদাহরণ অ্যারে
let fruits = ["Apple", "Banana", "Mango"];

// ১. কমা (Default) দিয়ে যুক্ত করা
let result1 = fruits.join(); 
console.log(result1); // আউটপুট: "Apple,Banana,Mango"

// ২. ড্যাশ (-) দিয়ে যুক্ত করা
let result2 = fruits.join("-");
console.log(result2); // আউটপুট: "Apple-Banana-Mango"

// ৩. স্পেস দিয়ে যুক্ত করা
let result3 = fruits.join(" ");
console.log(result3); // আউটপুট: "Apple Banana Mango"

// ৪. খালি স্ট্রিং "" দিয়ে যুক্ত করা (কোনো স্পেস ছাড়া)
let result4 = fruits.join("");
console.log(result4); // আউটপুট: "AppleBananaMango"

 */

