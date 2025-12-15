//let arr=[1,2,3,4,5,];
//let [a,b,c,d,e,f]=arr;
//console.log(a,b,c,d,e,f);
//let obj-{
    name: "manu", 
    "email":"l@gmail.com"
//}
// console.log(obj.name);
// console.log(obj["email"]);

// for(let key in obj){
    //console.log(key);
    //console.log(obj[key]);
// }
 let obj-{
    name:"love",
    "email":"1@gmail.com"//
 }
 let{email,name}=obj;
 console.log(name,email);

 let str="123";
 let num1=Number(str);
 let num2=parseInt(str);
 let num3= +str;

 let a=5,b=10,c="10";
 console.log(a+b);
 console.log("a"+b);
 console.log(typeof c,typeof(+c));

 let num=10;
 let ans1=string(num);
 console.log(ans1);
 let ans2=numtofixed(num);
 console.log(ans2);

// 0,false,null,undefined,empty is string,NaN iske alawa sab false hain
and operator always search for false value and return it and if it not found false value it gives last value for a result and operator always return actual value
console.log("hii" && 0  && "keseho" && false && true)
    Or operator always search for truthy value and return it if does not found truthy value it gives last value as a result
console.log("hii" || 0 || "keseho" || false || true)
//functionF1(){
//console.log(this);
//}
let obj={
    UserName:"Ramesh",
    email:"r@gmail.com"
    printName:function(){
        console.log(this);
        console.log(this.UserName);
    },

    };

obj.printName();