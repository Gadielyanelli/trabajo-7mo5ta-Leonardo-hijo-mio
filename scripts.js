

const ApiLink = "https://dragonball-api.com/api/characters"
const consultarAPI = async () =>{
    try {
        const response = await fetch(ApiLink)
        const datosFinales = await response.json()
        rederizarData(datosFinales)
        
    }catch(error) {
        console.log(error)
        
    }}
consultarAPI()
  const rederizarData = (datosFinales) => {
    datosFinales.items.forEach(id => {
        console.log(id)
        const articleCharacter = document.createElement("article")
        articleCharacter.innerHTML = `

            <h1> ${id.name}</h1>
            <img src=${id.image} alt=${id.name}>
            <h2>ki ${id.ki}   </h2>    `

        document.querySelector("main").append(articleCharacter)
        
        
    });
    
  }
  
  