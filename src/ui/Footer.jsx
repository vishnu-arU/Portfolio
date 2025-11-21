import styled from "styled-components"

const StyledList=styled.ul`
display: flex;
flex-direction: row;
align-items: center;
align-content: center;

justify-content: space-evenly;
color: var(--color-white)


`

const Styledli=styled.li`
    &:hover{
        color: var(--color-green-600);
    }
`




function Footer() {
    return (
        
            <StyledList>
                <Styledli>JavaScript</Styledli>
                <Styledli>Next</Styledli>
                <Styledli>React</Styledli>
                <Styledli>Node</Styledli>
                <Styledli>Git</Styledli>
                <Styledli>Next</Styledli>

            </StyledList>
       
    )
}

export default Footer
