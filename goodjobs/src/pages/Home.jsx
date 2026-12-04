import Form from 'react-bootstrap/Form';
function Home() {
  return (
    <div>
      <h1>Welcome to Home Page</h1>
      <p>This is a public page.</p>
       <Form>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="name@example.com" />
      </Form.Group>
      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Example text area</Form.Label>
        <Form.Control as="textarea" rows={3} />
       
      </Form.Group>
      
    </Form>
    </div>
  );
}

export default Home;