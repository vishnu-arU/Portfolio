import { Outlet } from "react-router-dom"
import Header from "./Header"
import styled from "styled-components"
import Footer from "./Footer"

const StyledAppLayout=styled.div`
display: grid;
  grid-template-rows: auto 1fr;   /* Header + Main */
  height: 100vh;   
   
`

const StyledMain=styled.main`
  width: 100%;
  background-color: var(--color-neutral-900);
  overflow-y: auto; 

/* height:100dvh */


    
`
function AppLayout() {
    return (
        <StyledAppLayout>

            <Header/>
            <StyledMain>

                <Outlet/>
                <Footer/>
              
            
            </StyledMain>
            
        </StyledAppLayout>
    )
}

export default AppLayout
