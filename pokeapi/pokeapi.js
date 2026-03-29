const inputPokepropio= document.querySelector('#inputPokemonPropio');
const btn1=document.querySelector('#btn1-submit');
const btn2=document.querySelector('#btn2-submit');
const btn3=document.querySelector('#btn3-submit');
const imgPokemon=document.querySelector('#imgPokemon');
const imgPokeRival=document.querySelector('#imgPokemonRival');
const pokeContainer1=document.querySelector('#pC1');
const pokeContainer2=document.querySelector('#pC2');

const namePoke1=document.querySelector('#namePoke1');
const namePoke2=document.querySelector('#namePoke2');

const stat1=document.querySelector('#stat1');
const stat2=document.querySelector('#stat2');
const stat3=document.querySelector('#stat3');
const stat4=document.querySelector('#stat4');

const stat11=document.querySelector('#stat11');
const stat22=document.querySelector('#stat22');
const stat33=document.querySelector('#stat33');
const stat44=document.querySelector('#stat44');



// para poner los datos después
const infoPoke={};
const infoPokeRiv={};


const elegirMiPokemon= ()=>{
    const numPoke=inputPokepropio.value
    console.log(numPoke);

    axios.get(`https://pokeapi.co/api/v2/pokemon/${numPoke}`)
    .then((response)=>{
        console.log(response.data);
        // console.log(response.data.sprites.back_default);
        // console.log(response.data.stats[0].base_stat);
        // console.log(response.data.stats[0].stat.name);//vida
        // console.log(response.data.stats[1].stat.name);//ataque
        // console.log(response.data.stats[2].stat.name);//defensa
        // console.log(response.data.stats[5].stat.name);//velocidad
        if (response.data.sprites.back_default == null) {
            
            infoPoke.sprite = response.data.sprites.front_default;
        }else{
            infoPoke.sprite = response.data.sprites.back_default;

        }
        imgPokemon.setAttribute('src',infoPoke.sprite);
        
        namePoke1.textContent = response.data.species.name;

        infoPoke.stats = {
            hp : response.data.stats[0].base_stat,
            attack : response.data.stats[1].base_stat,
            defense : response.data.stats[2].base_stat,
            speed : response.data.stats[5].base_stat
        }
        stat1.textContent=`Vida ${infoPoke.stats.hp}`;
        stat2.textContent=`Ataque ${infoPoke.stats.attack}`;
        stat3.textContent=`Defensa ${infoPoke.stats.defense}`;
        stat4.textContent=`Velocidad ${infoPoke.stats.speed}`;     

        return infoPoke

    })
    .catch((error)=>{
        console.log(error)
    });


}

const randomPoke= ()=>{
    const min=1;
    const max=1025;
    const numPoke=Math.floor(Math.random()*(max-min +1))+min;

    axios.get(`https://pokeapi.co/api/v2/pokemon/${numPoke}`)
        .then((response)=>{

            infoPokeRiv.sprite = response.data.sprites.front_default;
            imgPokeRival.setAttribute('src',infoPokeRiv.sprite);
                
            namePoke2.textContent = response.data.species.name;
            
            infoPokeRiv.stats = {
                hp : response.data.stats[0].base_stat,
                attack: response.data.stats[1].base_stat,
                defense : response.data.stats[2].base_stat,
                speed : response.data.stats[5].base_stat
            }
            stat11.textContent=`Vida ${infoPokeRiv.stats.hp}`;
            stat22.textContent=`Ataque ${infoPokeRiv.stats.attack}`;
            stat33.textContent=`Defensa ${infoPokeRiv.stats.defense}`;
            stat44.textContent=`Velocidad ${infoPokeRiv.stats.speed}`;
            
            return infoPokeRiv

        })
            .catch((error)=>{
            console.log(error)
        })
}


const combate= (action1, action2)=>{
    
    if(action1.status.hp){
        console.log(action1.status.hp)
    }
        

    if (action1.stats.speed > action2.stats.speed) {
        console.log('mi poke comienza batalla')
    } else {
        console.log('poke rival comienza batalla')
}
}


const poke1= btn1.addEventListener('click', elegirMiPokemon);
const poke2 =btn2.addEventListener('click', randomPoke);
btn3.addEventListener('click', combate(poke1,poke2));