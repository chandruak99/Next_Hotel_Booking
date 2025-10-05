"use client";
import { useState } from "react";

export default function Counter({ user }) {
  const [count, setCount] = useState(0);
  console.log("user==", user);
  return (
    <div>
      <p> There are {user.length} users</p>
      <button
        onClick={() => {
          setCount((c) => c + 1);
        }}
      >
        {count}
      </button>
    </div>
  );
}

function step1(data) {
  return new Promise((resolve, reject) => {
    console.log("recieved  step 1 Data", data);

    setTimeout(() => {
      resolve("Step 1 done");
    }, 1000);
  });
}

function step2(data) {
  return new Promise((resolve, reject) => {
    console.log("recieved  step 2 Data", data);

    setTimeout(() => {
      resolve("Step 2 done");
    }, 1000);
  });
}

function step3(data) {
  return new Promise((resolve, reject) => {
    console.log("recieved  step 3 Data", data);

    setTimeout(() => {
      resolve("Step 3 done");
    }, 1000);
  });
}

step1()
  .then((result1) => step1(result1))
  .then((result2) => step3(result2))
  .then((finalResult) => console.log(finalResult));
