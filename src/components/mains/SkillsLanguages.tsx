import styled from 'styled-components';

const StyledMain = styled.main`
    padding: 1%;
    height: 100vh;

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

export default function SkillsLanguages() {
    return (
        <StyledMain>
            <h2>Skills and Languages</h2>

            <StyledTab>
                <h3>Programming Languages</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <ul>
                    <li>Python (3)</li>
                    <li>Java (2)</li>
                    <li>C (1)</li>
                    <li>HTML (1)</li>
                    <li>CSS (1)</li>
                </ul>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Lab Skills</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <ul>
                    <li>Serial Dilution (4)</li>
                    <li>Micropipetting (4)</li>
                    <li>Statistical Analysis via ANOVA (3)</li>
                    <li>PCR/Gel Electrophoresis (2)</li>
                </ul>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Languages</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <ul>
                    <li>Korean (Proficient)</li>
                    <li>ASL (Intermediate)</li>
                </ul>
            </StyledContent>
        </StyledMain>
    )
}