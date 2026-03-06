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

export default function Experiences(){
    return (
        <StyledMain>
            <h2>Experience</h2>

            <StyledTab>
                <h3>Barista, Maruichi Select | Brookline, MA</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    June 2025 - Present<br/>
                    Deliver high-quality beverages and food items while maintaining
                    a clean and organized workspace. Collaborate with team members
                    to optimize service flow during peak hours enhancing customer
                    satisfaction. Mentor new staff on company policies and service
                    standards, ensuring consistent product quality.
                </p>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Undergraduate Research Assistant, Boston University | Boston, MA</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    September 2024 - December 2024<br/>
                    Collected and analyzed weekly water samples from the Charles
                    River to assess environmental antibiotic resistance. Conducted
                    serial dilutions and utilized micropipetting techniques to
                    prepare samples for plating on five distinct antibiotic agar
                    plates. Collaborated with a team to document and report findings,
                    contributing to ongoing research on environmental health.
                </p>
            </StyledContent>

            <br/>

            <StyledTab>
                <h3>Shift Captain, Paris Baguette | Centreville, VA</h3>
                <br/>
            </StyledTab>
            <StyledContent>
                <p>
                    July 2021 - December 2024<br/>
                    Coordinated daily operations to ensure efficient shift
                    transitions and optimal staffing levels. Trained and mentored
                    new team members, fostering a collaborative work environment.
                    Implemented strategies to streamline workflow, enhancing overall
                    productivity during peak hours.
                </p>
            </StyledContent>
        </StyledMain>
    )
}