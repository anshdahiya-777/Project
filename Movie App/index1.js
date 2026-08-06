     


 async function getMovies(){

      // const api=`https://api.tvmaze.com/search/shows?q=`

      const query=document.getElementById("search").value

      const response=await fetch(`https://api.tvmaze.com/search/shows?q=${query}`)

      const data = await response.json()

     showMovies(data)
     
  }

    function showMovies(data){

      document.getElementById("bdy").innerHTML=""

      //  background-color:  rgb(15, 15, 15);

      document.getElementById("bdy").style.backgroundImage="none"

      document.getElementById("bdy").style.backgroundColor="rgb(15, 15, 15)"

   
    console.log(data)


    data.forEach( async function(obj){

      const box1=document.createElement("div")

      box1.style.display="flex"

      const overlay=document.createElement("div")

     const img=document.createElement("img")
     
      box1.setAttribute("class","box1")

      overlay.setAttribute("class","overlay")
        // editing overlay

       var h3= document.createElement("p")

       h3.innerHTML=obj.show.name

       h3.style.fontSize="1.5em"
     
       var span=document.createElement("span")

         span.innerHTML=`RATING :  ${obj.show.rating.average} *`

         var btn=document.createElement("button")

         btn.setAttribute("class","btn")

         btn.innerHTML="WATCH NOW"

        //.........................
      img.setAttribute("class","img")

     // console.log(obj.show.image.medium)

      img.src= await obj.show.image.medium

      overlay.append(h3)
      overlay.append(span)
      overlay.append (btn) 

       box1.append(img)  

       box1.append(overlay)   

      document.getElementById("bdy").append(box1)

   })

   

  }