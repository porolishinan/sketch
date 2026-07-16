const container = document.getElementById("container");
const button = document.getElementById("button");
function create(num)
{
    container.innerHTML="";
    let sqsize=960/num;
    for (let i=0;i<num*num;i++) 
    {
        const square=document.createElement("div");
        square.classList.add("squares");
        square.style.height=`${sqsize}px`;
        square.style.width=`${sqsize}px`;
        square.addEventListener("mouseover",()=>{
        let current=Number(square.style.opacity);
            if (current < 1) {
        square.style.opacity = current + 0.1;
        };
    })
    container.appendChild(square);
    }
}
create(16);
button.addEventListener("click",()=>{
    let num=prompt("Enter number of squares in one side (maximum 100)");
    if(num>0&&num<=100)
    {
        create(num);
    }
    else
    {
        alert("Please enter a valid number");
    }
})
