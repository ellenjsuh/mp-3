import Header from "./components/Header.tsx";
import VertNav, {HorizontalNav} from "./components/Nav.tsx";
import Footer from "./components/Footer.tsx";
import {createBrowserRouter, Route, RouterProvider, Routes} from "react-router";
import Home from "./components/mains/Home.tsx";
import Education from "./components/mains/Education.tsx";
import Experiences from "./components/mains/Experiences.tsx";
import SkillsLanguages from "./components/mains/SkillsLanguages.tsx";
import Projects from "./components/mains/Projects.tsx";
import Coursework from "./components/mains/Coursework.tsx";
import styled, {createGlobalStyle} from "styled-components";

const GlobalStyle = createGlobalStyle`
    body{
        font-family: Helvetica,Arial, sans-serif;
        font-size: calc(3px + 1vw);
    }
`

const StyledWrapper = styled.div`
    width: 80vw;
    margin: 0 auto;
`

const StyledHeaderMain = styled.div`
    display: flex;
    flex-direction: column;
`

const StyledNav = styled.div`
    display: flex;
    
    @media screen and (max-width: 1000px) {
        flex-direction: column;
        width: 100%;
    }
`

function Root() {
    return (
        <>
            <GlobalStyle />
            <StyledWrapper>
                <StyledNav>
                    <VertNav/>
                    <StyledHeaderMain>
                        <Header/>
                        <HorizontalNav/>
                        <Routes>
                            <Route
                                path={"/"}
                                element={<Home/>}
                            />
                            <Route
                                path={"/education.html"}
                                element={<Education/>}
                            />
                            <Route
                                path={"/experience.html"}
                                element={<Experiences/>}
                            />
                            <Route
                                path={"/skills_languages.html"}
                                element={<SkillsLanguages/>}
                            />
                            <Route
                                path={"/projects.html"}
                                element={<Projects/>}
                            />
                            <Route
                                path={"/coursework.html"}
                                element={<Coursework/>}
                            />
                        </Routes>
                    </StyledHeaderMain>
                </StyledNav>
                <Footer/>
            </StyledWrapper>
        </>
    );
}

const router=createBrowserRouter(
    [{path:"*",Component:Root}]
)

export default function App() {

    return (
        <>
            <RouterProvider router={router}/>
        </>
    )
}