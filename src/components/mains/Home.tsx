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

export default function Home() {
    return (
        <StyledMain>
            <h2>Home</h2>
            <img src="/../../../public/smiski_laptop.jpg"
                 alt="Smiski figurine sitting and holding laptop icon"
                 width="200" height="200"/>
            <StyledTab>
                <h3>Profile</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    Driven undergraduate senior at Boston University with a strong interdisciplinary
                    interest in biology and computer science. Highly motivated to pursue research opportunities
                    that support meaningful professional and technical development. Committed to applying
                    analytical, computational, and problem-solving skills in collaborative research environments
                    to make impactful contributions to ongoing scientific projects.
                </p>
            </StyledContent>
        </StyledMain>
    );
}