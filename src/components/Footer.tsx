import {Link} from "react-router"
import styled from "styled-components"

const StyledFooter = styled.footer`
    margin: 5px;
    p {
        font-size: calc(2px + 1vw);
    }
`

export default function Footer() {
    return (
        <StyledFooter>
            <p>
                All Rights Reserved by Ellen Suh <Link to="">Credits</Link> &copy;
            </p>
        </StyledFooter>
    );
}