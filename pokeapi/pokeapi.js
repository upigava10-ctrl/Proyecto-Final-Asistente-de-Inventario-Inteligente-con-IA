const inputPokepropio= document.querySelector('#inputPokemonPropio');
const btn1=document.querySelector('#btn1-submit');
const btn2=document.querySelector('#btn2-submit');
const btn3=document.querySelector('#btn3-submit');
const imgPokemon=document.querySelector('#imgPokemon');
const imgPokeRival=document.querySelector('#imgPokemonRival');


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

let pokeInit=null;
let pokeSecond=null;

const elegirMiPokemon= ()=>{
    const numPoke=inputPokepropio.value
    if (numPoke<=0 | numPoke>1025) {
        alert('Número de pokemon inválido')
    } 

    axios.get(`https://pokeapi.co/api/v2/pokemon/${numPoke}`)
    .then((response)=>{
        //console.log(response.data);
        // console.log(response.data.sprites.back_default);
        if (response.data.sprites.back_default == null) {
            
            infoPoke.sprite = response.data.sprites.front_default;
        }else{
            infoPoke.sprite = response.data.sprites.back_default;

        }
        imgPokemon.setAttribute('src',infoPoke.sprite);
        
        namePoke1.textContent = response.data.species.name;

        infoPoke.stats = {
            name: response.data.species.name,
            hp : response.data.stats[0].base_stat,
            attack : response.data.stats[1].base_stat,
            defense : response.data.stats[2].base_stat,
            speed : response.data.stats[5].base_stat
        }
        stat1.textContent=`Vida ${infoPoke.stats.hp}`;
        stat2.textContent=`Ataque ${infoPoke.stats.attack}`;
        stat3.textContent=`Defensa ${infoPoke.stats.defense}`;
        stat4.textContent=`Velocidad ${infoPoke.stats.speed}`;     

        return infoPoke.stats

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
                name:response.data.species.name,
                hp : response.data.stats[0].base_stat,
                attack: response.data.stats[1].base_stat,
                defense : response.data.stats[2].base_stat,
                speed : response.data.stats[5].base_stat
            }
            stat11.textContent=`Vida ${infoPokeRiv.stats.hp}`;
            stat22.textContent=`Ataque ${infoPokeRiv.stats.attack}`;
            stat33.textContent=`Defensa ${infoPokeRiv.stats.defense}`;
            stat44.textContent=`Velocidad ${infoPokeRiv.stats.speed}`;
            
            return infoPokeRiv.stats

        })
            .catch((error)=>{
            console.log(error)
        })
}

const logCombate = (mensaje) => {
    const combateSec=document.querySelector('#combate');

    const infoCombate=document.createElement('p');
    infoCombate.classList.add('log')
    infoCombate.textContent = mensaje;

    combateSec.appendChild(infoCombate);
};
const limpiarLog = () => {
    const infoPoke = document.querySelectorAll('.log');
    infoPoke.forEach(p => {
        p.textContent="";        
    });
};


const combate= (poke1, poke2)=>{
    if (poke1== null || poke2 ==null ) {
        alert('Error falta Pokemon para la pelea')
    }
    if (poke1.speed > poke2.speed) {
    alert('Tu Pokemon comienza batalla');
    pokeInit={ ... poke1};
    pokeSecond={... poke2};
    } else {
    alert('Pokemon Rival comienza batalla');
    pokeInit={... poke2};
    pokeSecond={... poke1};
    }
    
    
    while (pokeInit.hp>0 && pokeSecond.hp> 0 ) {
        if (pokeInit.attack> pokeSecond.defense) {
            let realAttack=pokeInit.attack-pokeSecond.defense;
            pokeSecond.hp=pokeSecond.hp - realAttack;
            if (pokeSecond.hp <= 0) {
                console.log(`${pokeSecond.name} muere en este golpe`)
                logCombate(`${pokeSecond.name} muere en este golpe`)
            }else{
                console.log(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`);
                logCombate(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`);
                
                let pokeAux=pokeInit;
                pokeInit=pokeSecond;
                pokeSecond=pokeAux;

            }
        } if (pokeInit.attack< pokeSecond.defense) {
            console.log(`${pokeSecond.name} tiene bastante defensa`);
            console.log(`${pokeInit.name} hace el 20% de daño`);
            
            let realAttack=pokeInit.attack*.2;
            pokeSecond.hp=pokeSecond.hp - realAttack;
            
            logCombate(`${pokeSecond.name} tiene bastante defensa`);
            logCombate(`${pokeInit.name} hace el 20% de daño`);
            if (pokeSecond.hp <= 0) {
                console.log(`${pokeSecond.name} muere en este golpe`)
                logCombate(`${pokeSecond.name} muere en este golpe`)
            }else{
                console.log(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`)
                logCombate(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`)
                
                let pokeAux=pokeInit;
                pokeInit=pokeSecond;
                pokeSecond=pokeAux;
                
            }
        }if(pokeInit.attack == poke1.defense){
            console.log(`${pokeSecond.name} tiene bastante defensa`);
            console.log(`${pokeInit.name} hace el 10% de daño`);
            logCombate(`${pokeSecond.name} tiene bastante defensa`);
            logCombate(`${pokeInit.name} hace el 10% de daño`);
            
            let realAttack=pokeInit.attack*.1;
            pokeSecond.hp=pokeSecond.hp - realAttack;
            
            
            if (pokeSecond.hp <= 0) {
                console.log(`${pokeSecond.name} muere en este golpe`)
                logCombate(`${pokeSecond.name} muere en este golpe`)
            }else{
                console.log(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`)
                logCombate(`${pokeSecond.name} recibe golpe y queda con ${pokeSecond.hp} de vida`)
                
                let pokeAux=pokeInit;
                pokeInit=pokeSecond;
                pokeSecond=pokeAux;
            }
        }
    }

}



btn1.addEventListener('click', elegirMiPokemon);
btn2.addEventListener('click', randomPoke);
btn3.addEventListener('click', ()=>{ limpiarLog(), combate(infoPoke.stats,infoPokeRiv.stats)});