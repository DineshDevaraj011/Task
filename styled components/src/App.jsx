import './App.css'
import styled from 'styled-components'
import Child from './components/ChildPage.jsx'
import ChildA from './components/ChildA.jsx'


function App() {
  const username="Dinesh"
  return (
    <>
     <SampleButton>HELLO</SampleButton>
     <RedButton>red button</RedButton>
    
      <Link>this is sample</Link>
      <StyleLink>this is link</StyleLink>

      <div>
        <Input placeholder='enter your name'></Input>
      </div>
      <div>
        <Container>good</Container>
      </div>
      <Header>this is good for everyone</Header>
      <Card>
        <h1>sample products</h1>
        <p>sample content</p>
      </Card>
      <Navbar>
        <h1>My website</h1>
        <div>Home | About | product |</div>
      </Navbar>
      <Felxbox>
        <div>first box</div>
        <div>second box</div>
        <div>Third box</div>
      </Felxbox>

      <HoverButton>Click Me</HoverButton>

      <Bun bgcolor="red">redbutton</Bun>
      <Bun bgcolor="green">greenbutton</Bun>
      <Bun bgcolor="blue">bluebutton</Bun>

      <Child 
     name="Dinesh"
      age={21}
      isStudent={true}
      skills={["React", "Node.js", "MongoDB"]} />

     <h1>Parent Component</h1>
      <ChildA name={username} />
      
     
    </>
  )
}

export default App


//button
const SampleButton =styled.button`
 color: #BF4F74;
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #BF4F74;
  border-radius: 3px;;
`
const RedButton=styled(SampleButton)`
color:red;
background:yellow;`

//link

const Link =({sample })=>{
  <a className={sample}>
    hello
  </a>
}

const StyleLink=styled(Link)`
color:pink
`;
const Input = styled.input`
 color:  #BF4F74 ;
  font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #BF4F74;
  border-radius: 3px;
   &:focus {
    outline: none;
    border-color: blue;
  }`

  //div
const Container=styled.div`
  width: 100%;
  padding: 20px;
  background-color: lightgray;`


  //Heading

const Header=styled.h1`
font-size:70px;
color:green`

//Card
const Card=styled.div`
  width: 250px;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px gray;`

  //navbar 


  const Navbar=styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: black;
  color: white;
  padding: 15px 30px;`

  //flexbox

  const Felxbox=styled.div`
    display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

//Hoverbutton

const HoverButton=styled(SampleButton)`
  &:hover {
    background: orange;
    transform: scale(1.8);
  }
`

//basic props

const Bun=styled.button`
Background-color:${(props=>props.bgcolor || "yellow")};
color:white;
font:20px;
display:inline;
padding:20px;
border-radius:20px;
display:flex;
gap:20px`;



