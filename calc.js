function add(a,b){
    return a+b;
}

function sub(a,b){
    return a-b;
}

function multi(a,b){
    return a*b;
}

function divi(a,b){
    return a/b;
}

function calculator(a,b,callback){
  return callback(a,b);

}

function calculator(callback){
    const num1=parseFloat(document.getElementById("num1").value);
    const num2=parseFloat(document.getElementById("num2").value);

    if (isNaN(num1) || isNaN(num2)){
        document.getElementById("result").innerText="Result:- Enter numbers";
        return;
    }

    const result=callback(num1,num2);

    document.getElementById("result").innerText="Result:- " + result;
}