import { NavLink } from "react-router-dom"
import styled from "styled-components"
const StyledList=styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    list-style: none;
    width: 100%;
    /* padding: 20px; */
    padding-top: 10px;
    padding-bottom: 10px;
   background-color: var(--color-emerald-700);
   color: var(--color-neutral-100);
    
 
   
 
`
const NavList=styled.div`
    display: flex;
    gap: 40px;
    margin-right: 40px;


`
const StyledNav=styled(NavLink)`
color: var(--color-neutral-100);
text-decoration: none;

&:hover{
    color: var(--color-green-400);
}
`


function Header() {
    return (
        <>
        <StyledList>
            <div> 
                <li>Vishnulal V</li> </div>
          <NavList>
        <StyledNav>Home</StyledNav>
        <StyledNav>About</StyledNav>
        <StyledNav>Projects</StyledNav>
        <StyledNav>Contacts</StyledNav>
           </NavList>
           
           </StyledList>
        
     
        </>
    )
}

export default Header
