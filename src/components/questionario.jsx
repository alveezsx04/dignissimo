
import React, { useState } from "react";

import styles from "./questionario.module.scss"; 

import JumpscareFoto from "../assets/IMG-20250907-WA0001.jpg"; import JumpscareAudio from "../assets/breaking-bad-intro.mp3";

const Questionario = ({ nomeAmigo }) => {

    const [resposta, setResposta] = useState('');
    const [showJumpscare, setShowJumpscare] = useState(false);


    const handleSubmit = (e) => {
        e.preventDefault(); 
        
        if (resposta.trim() !== '') {
            

            const audio = new Audio(JumpscareAudio); 
            audio.play().catch(error => {
                console.warn("Erro ao tentar tocar o áudio. Verifique se o navegador bloqueou o autoplay. Erro:", error);
            });
            

            setShowJumpscare(true);
        } else {

            alert(`Você tem que responder, ${nomeAmigo}!`);
        }
    };
    

    const handleReset = () => {
        setResposta('');
        setShowJumpscare(false);
        

    };



    return (
        <div className={styles.container}>

            {showJumpscare && (
                <div className={styles.jumpscareOverlay}>
                    <img 
                        src={JumpscareFoto} 
                        alt="SURPRESA! HEINSENBERG" 
                        className={styles.jumpscareImage}
                    />
                    <button className={styles.resetButton} onClick={handleReset}>
                        333 tentar de novo
                    </button>
                </div>
            )}


            {!showJumpscare && (
                <form className={styles.form} onSubmit={handleSubmit}>
                    <h1>O Grande Questionário de {nomeAmigo}!</h1>
                    
                    <div className={styles.questionBlock}>
                        <label htmlFor="pergunta">
                            Pergunta: Qual o nome do digníssimo?
                        </label>
                        <textarea
                            id="pergunta"
                            value={resposta}
                            onChange={(e) => setResposta(e.target.value)}
                            placeholder="Digite aqui a sua resposta..."
                            required
                        />
                    </div>
                    
                    <button type="submit" className={styles.submitButton}>
                        Responder e Ver o Dignissímo!
                    </button>
                    <h1>Versão do banguela esta em produção!</h1>
                </form>

                
            )}
        </div>
    );
};

export default Questionario;