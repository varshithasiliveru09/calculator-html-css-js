const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("click" ,() => {
        if(button.textContent==="C")
        {
            display.value="";
        }
        else if(button.textContent==="⌫")
        {
            display.value=display.value.slice(0,-1);
        }
        else if(button.textContent==="=")
        {
            try{
            display.value=eval(display.value);
            }
            catch{
                display.value="Error"
            }
        }
        else if(display.value==="Error")
        {
            display.value="";
        }            
        else{
        display.value+=button.textContent;
        }
    });
});