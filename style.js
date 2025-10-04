let btn= document.getElementById("add")

function addOne(){
	let a=document.getElementById("n1").value;
	let b=document.getElementById("n2").value;
	let sum= Number(a) + Number(b);
	document.getElementById("value").innerHTML= sum;
}

btn.addEventListener("click",addone);



let a=2;
let b= 3;
let v=(a+b);
console.log=v/2;

function mobileMenue(){
	let nav= document.getElementById("mobile-menue");

	if(nav.style.display=="flex"){
		nav.style.display = "none"
	}else{
		nav.style.display= "flex"
	}
}

let menuBtn= document.getElementById("menue");
menuBtn.addEventListener("click",mobileMenue);

function likeMenue() {
	let nav= document.getElementById("like-menue");

	if(nav.style.display=="flex"){
		nav.style.display = "none"
	}else{
		nav.style.display="flex"
	}
}

let likemenue= document.getElementById("like");
likemenue.addEventListener("click",likeMenue);


