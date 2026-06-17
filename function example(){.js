function example(){
    console.log("Hi")

}

const example1 = ()=>{
    console.log("Hello")

}

console.log("A")
setTimeout(example,2000)
setTimeout(example,0)
console.log("C")

const promise = new promise((resolve,reject)=>{
    const success = true;
    if(success){
        console.log("Done")
    }
    else{
        console.log("Fail")
    }

})

promise.then(re=>{console.timeLog(res)})
.catch(err=>console.log(err))