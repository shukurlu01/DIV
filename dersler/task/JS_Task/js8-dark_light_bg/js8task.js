function deyis(){
    document.body.classList.toggle("dark")
    
    let btn = document.getElementById("btn");
    
    if(document.body.classList.contains("dark")){
        btn.textContent = "Light"
    }
    else{
        btn.textContent = "Dark"
    }
}