 const players=[
              {name:"Andre Onana",position:"Goalkeeper",number:24,age:19,isCaptain:false},
              {name:"Harry Maguire",position:"Defender",number:5,age:32,isCaptain:false},
              {name:"Lisandro Martinez",position:"Defender",number:6,age:27,isCaptain:false},
              {name:"Luke Show",position:"Defender",number:23,age:29,isCaptain:false},
              {name:"Bruno Fernandez",position:"Midfielder",number:8,age:30,isCaptain:true},
              {name:"Casemiro",position:"Midfielder",number:18,age:33,isCaptain:false},
              {name:"Kobbie Maino",position:"Midfielder",number:37,age:20,isCaptain:false},
              {name:"Aljandro Garnacho",position:"Forward",number:17,age:21,isCaptain:false},
              {name:"Andre Hojlund",position:"Forward",number:9,age:22,isCaptain:false},
              {name:"Marcus Rashford",position:"Forward",number:10,age:28,isCaptain:false}
             ];
          
        const input=document.getElementById("input");
        const displaySection=document.getElementById('display-section');
        const slectElement=document.getElementById("selectPostions");
        const findButton=document.getElementById('findButton');
        const lightMode=document.getElementById("dark/light- mode");
        const numberOfPlayers=document.getElementById('number-of-players');
        const targets=document.querySelectorAll('.box');

        let playerName="";

        lightMode.addEventListener('click',()=>{
            console.log(targets)
            if(lightMode.textContent==="🌙 Dark Mode"){
                lightMode.textContent="Light Mode";
                const child1Toggle=document.querySelectorAll('.child1');
                document.querySelector('h1').classList.toggle('h1-toggle')
                //console.log(child1Toggle);
                document.getElementById('bodym').classList.toggle('toogle-class');
                //const targets=(document.querySelectorAll('.box'));
                targets.forEach(target=>target.classList.add('box-container-toggle'))
            
                
            }
            else{
                lightMode.textContent="🌙 Dark Mode";
                document.getElementById('bodym').classList.toggle('toogle-class');
                targets.forEach(target=>target.classList.add('box-container-toggle'));
                document.querySelector('h1').classList.toggle('h1-toggle')
            }
        
        })
        
        input.addEventListener('keyup',(e)=>{
            playerName=e.target.value;
            const pattern=/playerName/i;
            if(e.key==="Enter"){
                numberOfPlayers.textContent="";
                displaySection.innerHTML="";

             if(playerName===""){
                displaySection.textContent="";
                numberOfPlayers.textContent="Enter player Name!"
            }
            else if(players.every(player=>playerName!==player.name)){
                displaySection.textContent=""
                numberOfPlayers.textContent="No player by this Name! try again";
            }
            else{
            const searchedPlayer=players.find(player=>player.name===playerName);
             console.log(playerName);
             displaySection.textContent=""
             //console.log(searchedPlayer);
             displaySection.innerHTML=`<div class="child1">
                                            <h2 class="name">${searchedPlayer.name}</h2>
                                            <h2>${searchedPlayer.isCaptain?'<span>(Captain)</span>':''}</h2>
                                            <h2>Position:${searchedPlayer.position}</h2>
                                            <h2>Age:${searchedPlayer.age}</h2>
                                            <h2>Jeresey Number:${searchedPlayer.number}</h2>
                                            <button class="favoriteButton">⭐Favorite</button>
                                            <button onclick="this.parentElement.remove()" class="removeButton">Remove</button>
                                            </div>`
            }}

            
            
           // e.key==="Enter"?console.log("enter"):console.log("hello")
        })
        input.addEventListener('input',(e)=>{
            playerName=e.target.value;
        })
        
        findButton.addEventListener('click',()=>{

            if(playerName===""){
                displaySection.textContent="";
                numberOfPlayers.textContent="Enter player Name!"
            }
            else if(players.every(player=>playerName!==player.name)){
                displaySection.textContent=""
                numberOfPlayers.textContent="No player by this Name! try again"
            }
            else{
                numberOfPlayers.textContent=""
            const searchedPlayer=players.find(player=>player.name===playerName);
             console.log(playerName);
             //console.log(searchedPlayer);
             displaySection.innerHTML=`<div class="child1">
                                            ${searchedPlayer.isCaptain?'<h1>⭐</h1>':'<h1></h1>'}
                                            <h2 class="name">${searchedPlayer.name}</h2>
                                            <h2>${searchedPlayer.isCaptain?'<span>(Captain)</span>':''}</h2>
                                            <h2>Position:${searchedPlayer.position}</h2>
                                            <h2>Age:${searchedPlayer.age}</h2>
                                            <h2>Jeresey Number:${searchedPlayer.number}</h2>
                                            <button id="favo" onclick="favorite()" class="favoriteButton">⭐Favorite</button>
                                            <button onclick="this.parentElement.remove()" class="removeButton">Remove</button>
                                            </div>`
            }
            
        })
        
        slectElement.addEventListener("change",(e)=>{
            console.log(e.target.value);
            displaySection.innerHTML="";
            const SelectedPosition=players.filter(player=>player.position===e.target.value);
            numberOfPlayers.innerHTML=`Number of players in this position is:<span class="nums">${SelectedPosition.length}</span>`;
            SelectedPosition.forEach(player=>{
              const child1=document.createElement('div');
              child1.classList.add('child1')
              child1.innerHTML=`<h2 class="name">${player.name}</h1>
                                <h2 class="texts">${player.isCaptain? '(Captain)':""}</h2>
                                 <h2 class="texts">Position:${player.position}</h2>
                                 <h2 class="texts">Age:${player.age}</h2> 
                                 <h2 class="texts">Jersey Number:${player.number}</h2>   
                                 <button id="favo" class="favoriteButton" onclick="favorite(this)">⭐ Favorite</button>
                                 <button onclick="this.parentElement.remove()" class="removeButton">Remove</button>    
                                  `;
                displaySection.appendChild(child1);
            })

            
        })
        function favorite(buttonElem){
                buttonElem.closest('div').classList.toggle('brown')
                
            }
            
        
