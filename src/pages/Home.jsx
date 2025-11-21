import styled from "styled-components"


const StyledContainer=styled.div`
display:grid;
grid-template-columns:repeat(2,1fr) ;
gap:20px;
background-color:red;
height:540px;
background-image: -webkit-image-set("vishnufinal.png");
background-position: 40% 30%  ;
    
`
const StyledDetails=styled.div`
    display:flex;
    flex-direction: row;
    gap: 20px;
    justify-items: center;
    align-items: center;
    /* align-items: flex-start; */
    padding-top:20px;
    /* width:50%; */
`
// const StyledImage=styled.div`
// width:50%;
//    `

function Home() {
    return (
        <>
       <StyledContainer>
        <StyledDetails> 
            <p> Hello <br/><span className="pl-10">vishnu</span> </p>
            <button>Got a Project</button>
            <button>My Resume</button>
        </StyledDetails>

        {/* <StyledImage> 
            <img src="vishnufinal.png" alt="myphoto"  width='200px'/>

        </StyledImage> */}

       </StyledContainer>
        </>
    )
}

export default Home
