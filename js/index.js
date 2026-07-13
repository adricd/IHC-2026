const servicios = document.querySelector("#servicios")
const portafolio = document.querySelector("#portafolio")


servicios.addEventListener("click", (s) =>{
    s.preventDefault();
    const sectionS=document.querySelector(".servicios");
    sectionS.scrollIntoView({behavior:"smooth"})
})

portafolio.addEventListener("click", (p) =>{
    p.preventDefault();
    const sectionP=document.querySelector(".portafolio");
    sectionP.scrollIntoView({behavior:"smooth"})
})