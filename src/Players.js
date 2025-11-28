import Player from "./Player";

    const players = [
  {
    url: "./kdb.jpeg",
    name: "Kevin De Bruyne",
    number: 17,
    moment:"Past",
    description: "GOAT of the midfield.",
  },
  {
    url: "./phil.jpeg",
    name: "Phil Foden",
    moment:"Present",
    number: 47,
    description: "First touch Master",
    
  },
  {
    url: "./cherki.jpeg",
    name: "Rayan Cherki",
    number: 10,
    moment:"Future",
    description: "The french Messi",
    
  }
  
];
export default function Players(){


    return(
        <div className="cardsContainer">
           {
            players.map(player=>(
                 <Player 
                    url={player.url}
                    name={player.name}
                    number={player.number}
                    description={player.description}
                    moment={player.moment}
                 />
            ))
           }
        </div>
    )
}