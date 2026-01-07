let bill_ammount=document.querySelector('#bill-ammount');
let discount=document.querySelectorAll('.discountValue');
let noOfSplitter=document.querySelector('#bill-ammount-splitter');
let Generate=document.querySelector('.Generate');
let totalB=document.querySelector('.total');
let splitter=document.querySelector('.splitter');
let reset=document.querySelector('.reset');
let part1=document.querySelector('.part1');
let err=document.querySelector('.err');
err.style.display="none";
let currentDiscount=0;
  totalB.innerText='___';  
  splitter.innerText='___';
console.log(bill_ammount.value);
discount.forEach((item)=>{
// console.log(item);
item.addEventListener('click',()=>{
    currentDiscount=item.value;
    console.log(currentDiscount);
})

})


Generate.addEventListener('click',()=>{
    if(bill_ammount.value!=''){
    
    console.log(bill_ammount.value);
    currentDiscount=(Number(currentDiscount)/bill_ammount.value)*100;
    let total=Number(bill_ammount.value)-currentDiscount;
    // let total=parseInt(parseFloat(bill_ammount.value)-(parseFloat(currentDiscount)/parseFloat(bill_ammount.value)*100));
let totalBillForeach=parseInt((parseFloat(bill_ammount.value)-(parseFloat(currentDiscount)/parseFloat(bill_ammount.value)*100))/parseInt(noOfSplitter.value));
totalB.innerText=total+' $';
splitter.innerText=totalBillForeach + " $";
console.log(total);
console.log(totalBillForeach);
    }
    else{

    err.innerText="Please Enter Bill Ammount";
    err.style.backgroundColor='red';
    err.style.display="block";
}
})



reset.addEventListener('click' ,()=>{
  totalB.innerText='___';  
  splitter.innerText='___';
  currentDiscount=0;
  bill_ammount.value='';
  noOfSplitter.value='';
  err.style.display="none";
})