/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  const res = arr.map((item)=>{
    if(item.profession == "developer"){
        console.log(item);
    }
  })
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  const res = arr.forEach((item)=>{
    if(item.profession == "developer"){
        console.log(item);
    }
  })
}

function addData() {
  //Write your code here, just console.log
  let obj = {
    id:4, name:"susan", age:"20", profession:"intern"
  }
  arr.push(obj);
  arr.forEach((item)=>{
    console.log(item);
  })
  
}

function removeAdmin() {
  //Write your code here, just console.log
  const res = arr.filter((item)=>{
    if(item.profession != "admin"){
        console.log(item);
    }
  })
}

function concatenateArray() {
  //Write your code here, just console.log
  let arr2 = [
  { id: 5, name: "peter", age: "22", profession: "Tester" },
  { id: 6, name: "tony", age: "54", profession: "AI" },
  { id: 7, name: "steve", age: "100", profession: "manager" },
];
let res = arr.concat(arr2);
res.forEach((item)=>{
    console.log(item);
})
}