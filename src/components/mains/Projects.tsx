import {useState} from "react";
import styled from "styled-components";

// main styling
const StyledMain = styled.main`
    padding: 1%;

    h2 {
        padding-bottom: 1%;
        font-size: calc(14px + 0.75vw);
    }
`

const StyledTab = styled.div`
    display: flex;
    font-size: calc(14px + 0.25vw);

    h3{
        padding: 1% 2%;
        border-top-left-radius: 10px;
        border-top-right-radius: 10px;
        background-color: #A3B18A4D;
    }
`

const StyledContent = styled.div`
    padding: 2%;
    background-color: #A3B18A4D;
    font-size: calc(12px + 0.25vw);
`
//main styling end

//calc styling
const StyledCalculator = styled.div`
    padding: 2%;
    background-color: #A3B18A4D;
    font-size: calc(12px + 0.25vw);
    display: flex;
    flex-direction: column;
    align-items: center;
`

const StyledInputs1 = styled.div`
    width: stretch;
    display: flex;
    justify-content: space-evenly;
`

const StyledInputs2 = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1%;
    
    label {
        padding: 4%;
        text-align: center;
    }
`

const StyledInput = styled.input`
    border: 2px solid #A3B18A;
    background-color: #F6F7F3;
    padding: 6% 8%;
    border-radius: 20px;
    height: 40px;
    width: 20vw;
    font-size: calc(8px + 50%);
`

const ButtonWrapper = styled.div`
    padding: 1% 2% 2%;
    width: stretch;
    text-align: center;
    
    button {
        font-size: calc(8px + 50%);
        border: 2px solid #A3B18A;
        background-color: #F6F7F3;
        border-radius: 20px;
        padding: 1% 2%;
    }
`

const StyledResult = styled.div`
    width: stretch;
    
    h3{
        text-align: center;
        height: 10vh;
    }
    
    img {
        height: 200px;
        width: auto;
        text-align: center;
        display: block;
        margin-right: 10vw;
        margin-left: auto;
    }
`

const StyledOutput = styled.div`
    color: ${(props) => (props.theme === true ? "red" : "black")};
`

export default function Projects() {
    //calc functions
    const [firstInput, setFirstInput] = useState('');
    const [secondInput, setSecondInput] = useState('');
    const [answer, setAnswer] = useState('');

    function addition() {
        setAnswer(Number(firstInput)+Number(secondInput));
    }

    function subtraction() {
        setAnswer(Number(firstInput)-Number(secondInput));
    }

    function multiplication() {
        setAnswer(Number(firstInput)*Number(secondInput));
    }

    function division() {
        setAnswer(Number(firstInput)/Number(secondInput));
    }

    function power() {
        setAnswer(Number(firstInput)**Number(secondInput));
    }

    function clearAll() {
        setFirstInput('');
        setSecondInput('');
        setAnswer('');
    }
    //calc functions end

    return (
        <StyledMain>
            <h2>Projects</h2>

            <StyledTab>
                <h3>Course Based Software Development Project</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    September 2025 - December 2025<br/>
                    <strong>Overview:</strong> Campus focused marketplace
                    platform for the exchange of leftover crafting materials
                    to promote sustainability and community engagement.
                    Collaborated with three other students for back-end and
                    front-end development with fully implemented UI.<br/>
                    <strong>Language:</strong> Python<br/>
                    <strong>Demo available.</strong><br/>
                </p>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Capstone Research Project on Postpartum Depression</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    January 2024 - May 2024<br/>
                    <strong>Overview:</strong> 50-page research paper detailing
                    an innovative solution for postpartum depression.
                    Collaborated in a team of seven other students to propose
                    an AI-integrated app, aiming to connect users experiencing
                    PPD with appropriate care providers and resources. Conducted
                    extensive literature reviews and delivered a final faculty
                    presentation to summarize findings and a comprehensive solution.<br/>
                    <strong>Link:</strong> <a
                    href="https://drive.google.com/file/d/1YT27dkARVi3EqjLmvc9qJqaIP0vr2Py5/view?usp=sharing">Motherhood
                    Matters | Google Drive</a>
                </p>
            </StyledContent>

            <br/>

            {/*Calculator Begin*/}
            <StyledTab>
                <h3>My Calculator!</h3>
                <br/>
            </StyledTab>
            <StyledCalculator>
                <StyledInputs1>
                    <StyledInputs2>
                        <label htmlFor="first-number">First number</label>
                        <StyledInput
                            id={'first-number'}
                            value={firstInput}
                            placeholder={"Enter a number"}
                            onChange={(e)=>setFirstInput(e.target.value)}
                        />
                    </StyledInputs2>

                    <StyledInputs2>
                        <label htmlFor="second-number">Second number</label>
                        <StyledInput
                            id={'second-number'}
                            value={secondInput}
                            placeholder={"Enter a number"}
                            onChange={(e)=>setSecondInput(e.target.value)}
                        />
                    </StyledInputs2>
                </StyledInputs1>

                <ButtonWrapper>
                    <button onClick={addition}>+</button>
                    <button onClick={subtraction}>-</button>
                    <button onClick={multiplication}>&times;</button>
                    <button onClick={division}>&divide;</button>
                    <button onClick={power}>^</button>
                    <button onClick={clearAll}>Clear</button>
                </ButtonWrapper>

                <StyledResult>
                    <h3>Answer:
                        <br/>
                        <StyledOutput theme={(answer<0 ? true:false)}>{answer}</StyledOutput>
                        <br/>
                    </h3>

                    <img src="../../../public/smiski_presenting.png"
                         alt="Smiski figurine holding book and pointing with stick"
                         id="smiski_presenting"
                    />
                </StyledResult>
                {/*Calculator End*/}
            </StyledCalculator>
        </StyledMain>

    )
}