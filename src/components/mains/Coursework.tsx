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

export default function Coursework() {
    return (
        <StyledMain>
            <h2>Coursework</h2>
            <p>
                All listed courses were completed through Boston University.<br/>
                Each section is listed in the ascending order completed.
            </p>

            <StyledTab>
                <h3>Biology</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <ul>
                    <li>BI203: Cell Biology (A-)</li>
                    <li>BI206: Genetics (B+)</li>
                    <li>BI315: Systems Physiology (B+)</li>
                    <li>BI305: Plant Biology (B+)</li>
                    <li>BI552: Molecular Biology 1 (A-)</li>
                    <li>BI306: Biology of Global Change (In Progress)</li>
                    <li>BI385: Immunology (In Progress)</li>
                    <li>BI559: Quantitative Microbiology (In Progress)</li>
                </ul>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Computer Science</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <ul>
                    <li>CS131: Combinatoric Structures (B)</li>
                    <li>CS210: Computer Systems (B+)</li>
                    <li>CS411: Software Engineering (B+)</li>
                    <li>CS391A: Web Application Development (In Progress)</li>
                </ul>
            </StyledContent>
        </StyledMain>
    )
}