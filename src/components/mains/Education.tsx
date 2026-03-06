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

export default function Education() {
    return (
        <StyledMain>
            <h2>Education</h2>

            <StyledTab>
                <h3>Boston University | Boston, MA</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>January 2023 - May 2026<br/>
                    Biology BA, Computer Science MIN<br/></p>
                <ul>
                    <li>GPA: 3.5</li>
                    <li>Dean's List for 4 semester</li>
                </ul>
            </StyledContent>
        </StyledMain>
    )
}