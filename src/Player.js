export default function Player({url,name,number,moment,description}){




    return(
        <div className="card">
            <div className="imgContainer">

                <img 
                    src={url}
                    alt={name}
                    className="image" 
                />
            </div>
            <div className="age">{name} {number}</div>
            <div className="player">{moment}</div>
            <div className="description">{description}</div>
        </div>
            

    )
}