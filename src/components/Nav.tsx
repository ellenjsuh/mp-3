import {Link} from "react-router";
import styled from "styled-components";

const StyledVertNav = styled.nav`
    flex: 0 0 20vw;
    padding: 4% 2%;
    box-sizing: border-box;
    text-align: center;
    background-color: #F6F7F3;
    height: stretch;
    
    @media (max-width: 1000px) {
        display: none;
    }
`

const NavP = styled.p`
    font-size: calc(10px + 1vw);
    padding-bottom: 8%;
`

const NavUl = styled.ul`
    padding: 0;
    margin: 0;
    
    @media (max-width: 1000px) {
        list-style: none;
        padding: 0;
        display: flex;
        justify-content: center;
        align-items: center;
    }
`

const NavLi = styled.li`
    padding: 5% 0;
    box-sizing: border-box;
    border-radius: 20px;
    background-color: #A3B18A4D;
    margin: 5%;
    list-style: none;
`

const NavLink = styled(Link)`
    padding: 2%;
    text-decoration: none;
    color: black;
    font-size: calc(12px + 0.25vw);
    
    
    @media (max-width: 1000px) {
        text-decoration: none;
        color: black;
        text-align: center;
        font-size: 1.5vw;
    }
`

const StyledHorNav = styled.nav`
    display: none;
    
    @media (max-width: 1000px) {
        display: block;
        background-color: #F6F7F3;
    }
`

const HNavLi = styled.li`
    padding: 1%;
    text-align: center;
`

export default function VertNav() {
    return (
        <>
            <StyledVertNav>
                <NavP>
                    <strong>Menu</strong>
                </NavP>
                <NavUl>

                    <NavLi><NavLink to="/">Home</NavLink></NavLi>
                    <NavLi><NavLink to="/education.html">Education</NavLink></NavLi>
                    <NavLi><NavLink to="/experience.html">Experience</NavLink></NavLi>
                    <NavLi><NavLink to="/skills_languages.html">Skills and Languages</NavLink></NavLi>
                    <NavLi><NavLink to="/projects.html">Projects</NavLink></NavLi>
                    <NavLi><NavLink to="/coursework.html">Coursework</NavLink></NavLi>
                </NavUl>
            </StyledVertNav>
        </>
    )
}

export function HorizontalNav() {
    return (
        <StyledHorNav>
            <NavUl>
                <HNavLi><NavLink to="/">Home</NavLink></HNavLi>
                <HNavLi><NavLink to="/education.html">Education</NavLink></HNavLi>
                <HNavLi><NavLink to="/experience.html">Experience</NavLink></HNavLi>
                <HNavLi><NavLink to="/skills_languages.html">Skills and Languages</NavLink></HNavLi>
                <HNavLi><NavLink to="/projects.html">Projects</NavLink></HNavLi>
                <HNavLi><NavLink to="/coursework.html">Coursework</NavLink></HNavLi>
            </NavUl>
        </StyledHorNav>
    )
}