import styled from 'styled-components';

const HeaderWrapper = styled.header`
    padding: 2% 0 1%;
    border-bottom: 2px solid #A3B18A4D;
    width: 60vw;
    
    @media screen and (max-width: 1000px) {
        width: 100%;
        text-align: center;
    }
`

const ProfileWrapper = styled.div`
    padding: 1%;
    display: flex;
    align-items: center;
    
    @media screen and (max-width: 1000px) {
        justify-content: center;
    }
`

const HeaderContact = styled.ul`
    list-style: none;
    margin: 0;
    padding: 0 1% 1%;
    font-size: calc(5px + 0.75vw);
`

const HeaderH1 = styled.h1`
    padding-right: 1%;
    border-right: 1px solid black;
    font-size: calc(5px + 1.75vw);
    margin: 0;
`

const HeaderDescription = styled.ul`
    list-style: none;
    padding: 0 1%;
    font-size: calc(5px + 0.75vw);
    margin: 0;
`

export default function Header() {
    return (
        <HeaderWrapper>
            <ProfileWrapper>
                <HeaderH1>Ellen Suh</HeaderH1>
                <HeaderDescription>
                    <li>B.A. Candidate in Biology</li>
                    <li>Boston University, May 2026</li>
                </HeaderDescription>
            </ProfileWrapper>
            <HeaderContact>
                <li>Address: 1185 Commonwealth Ave, Apt. 11, Allston, MA</li>
                <li>Phone: (703) 334-1777<br/></li>
                <li>Email: ellensuh@bu.edu</li>
            </HeaderContact>
        </HeaderWrapper>
    )
}