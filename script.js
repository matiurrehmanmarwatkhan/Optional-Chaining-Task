const user = {
        name: "Alex",
        address: {
            city: "Berlin"
        }
}
console.log("Task One");

 console.log(user?.name ?? "Not Available");
 console.log(user?.address?.city ?? "Not Available");
 console.log(user?.phone ?? "Not Available Phone");
 
 
const isLoggedIn = false;

const message = isLoggedIn ? "Welcome back!" : "Please log in";
console.log("Task Second");
console.log(message);

const product = {
    name: "Notebook",
    price: null,
};

console.log("Task Third");
 console.log(product?.name);
 console.log(product?.price ?? "Price not available");
 


let hasMoney = true;

let buyCoffee = new Promise((reslove, reject) => {
  if (hasMoney) {
    reslove("Coffe bought");
  } else {
    reject("Not Enough money");
  }
});
console.log("Task Four");
buyCoffee
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Promise Completed");
  });