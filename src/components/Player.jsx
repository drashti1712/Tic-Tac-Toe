import { useState } from "react";

function Player({name, symbol}) {
    const [isEditing, setIsEditing] = useState(false);

    function clickHandler() {
        setIsEditing((wasEditing) => !wasEditing);
    }

    // function changeName(e) {
    //     e.target.value;
    // }

    return (
        <li>
            <span className="player">
                {isEditing ? <input type="text" required className="player-name" value={name}></input> :
                <span className="player-name">{name}</span>}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={clickHandler}>{isEditing ? 'SAVE' : 'EDIT'}</button>
        </li>
    );
}

export default Player;