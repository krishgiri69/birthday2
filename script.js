```javascript id="0xg1tp"
function startSurprise(){

  document.getElementById("intro").style.display="none";

  document.getElementById("countdown").style.display="flex";

  let count=3;

  const interval=setInterval(()=>{

    count--;

    if(count>0){

      document.getElementById("count").innerText=count;

    }

    else{

      clearInterval(interval);

      document.getElementById("count").innerText="❤️";

      setTimeout(()=>{

        document.getElementById("countdown").style.display="none";

        document.getElementById("main").style.display="block";

      },1000);

    }

  },1000);

}
```
