import React, { useEffect, useRef, useState } from 'react';
import "./styles.css";
function TypingRaceGame() {

    const paragraph = "I have decided that my attention span is so short that I can’t actually write approximately 800 words on any one topic. So, instead of writing on semi-related topics and badly joining them together with opening and closing transition sentences, I’ve decided to write about two random topics, dedicating a paragraph to each. Or rather, several paragraphs each, after my editors are done with it. Or maybe they’ll be done with that last sentence and this one as well."

    const [typedChars, setTypedChars] = useState([]);
    const [stopTyping, setStopTyping] = useState(false);
    const [speed,setSpeed] = useState(null);

    const typingStartedRef = useRef(null);
    useEffect(() => {
        const onKeyPress = (e) => {
            if(stopTyping){
                return;
            }
            setTypedChars(prev => {
                const newState = [...prev];
                newState.push(e.key);
                return newState;
            });
        };

        window.addEventListener('keydown', onKeyPress)
        return () => {
            window.removeEventListener('keydown', onKeyPress)
        }

    }, [stopTyping])

    useEffect(() => {
        if (typedChars.length && stopTyping == false && !
            speed) {
            typingStartedRef.current = Date.now();
            setTimeout(() => {
                setStopTyping(true);
                const diff = (Date.now() - typingStartedRef.current) / 60000;
                setSpeed( typedChars.length / diff)
            }, 60000)
        }
    }, [typedChars])

    const wordsToHtml = (paragraph) => {
        if (typeof paragraph !== 'string' || !paragraph.length || !paragraph) {
            return
        }
        const chars = paragraph.split("");
        const typedCharLen = typedChars.length;

        return chars.map((char, i) => {
            let classnames = '';
            if (i >= 0 && i < typedCharLen) {
                if (typedChars[i] !== char) {
                    classnames += "incorrect "
                }
                else {
                    classnames += "typed "
                }
            }
            return (<>
                {
                    i == typedCharLen ? <span className='blinking'>{char}</span> : null
                }
                <span className={classnames} key={`${char + i}`}>{char}</span>
            </>)
        })
    }


    return <div className='paragraph-container'>
        <div className='paragraph'>
            {
                stopTyping ? <p>Speed: {speed}</p> : wordsToHtml(paragraph)
            }
        </div>
    </div>
}
export default TypingRaceGame;