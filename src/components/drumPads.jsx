import { useState, useEffect } from "react";
import Heater_1 from '/src/assets/Heater-1.mp3';
import Heater_2 from '/src/assets/Heater-2.mp3';
import Heater_3 from '/src/assets/Heater-3.mp3';
import Heater_4 from '/src/assets/Heater-4_1.mp3'
import Clap from '/src/assets/clap.mp3';
import Open_hh from '/src/assets/open-hh.mp3';
import Kick_n_hat from '/src/assets/Kick_n_Hat.mp3';
import Kick from '/src/assets/kick.mp3';
import Closed_hh from '/src/assets/closed-hh.mp3';



const Drums = () => {
    const [audioInfo, setAudioInfo] = useState('');
    const [power, setPower] = useState(true);
    

    const handleClick = (e) => {
        setAudioInfo(e.target.name);        
        const sound = e.target.getAttribute('data-sound');
        playSound(sound);
    };

    const togglePower = () => {
        setPower(prevPower => !prevPower)
    };

    const drums = [
        {name: 'Heater 1', key: 'Q', sound: Heater_1}, 
        {name: 'Heater 2', key: 'W', sound: Heater_2},
        {name: 'Heater 3', key: 'E', sound: Heater_3},
        {name: 'Heater 4', key: 'A', sound: Heater_4},
        {name: 'Clap', key: 'S', sound: Clap},
        {name: 'Open HH', key: 'D', sound: Open_hh},
        {name: 'Kick-n-hat', key: 'Z', sound: Kick_n_hat},
        {name: 'Kick', key: 'X', sound: Kick},
        {name: 'Closed HH', key: 'C', sound: Closed_hh},
    ];

    const playSound = (sound) => {
        const audio = new Audio(sound);
        audio.play();
    }

    return (
        <div id="container">
            <section id="pads" >
               {drums.map(drum => (
                <button
                    key={drum.key}
                    className="drum"
                    disabled={!power}
                    name={drum.name}
                    onClick={handleClick}
                    data-sound={drum.sound}
                    >
                        {drum.key}
                </button>

               ))}
            </section>
            <section id="controls">
                <div id="power">
                    <span>Power</span>
                    <button className={`btn-container ${power ? 'on' : 'off'}`} onClick={togglePower}>
                        <div className="power-btn"></div>
                    </button>                    
                </div>
                <div id="transmission">
                    {power ? `${audioInfo}` : ""}
                </div> 
                <div id="volume-bar">
                    <div id="scroll-volume"></div>
                </div>
                <div id="bank">
                    <span>Bank</span>
                    <button className="btn-container">
                        <div className="bank-btn"></div>
                    </button>
                </div>
            </section>            
        </div>
    )
}

export default Drums;