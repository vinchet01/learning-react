const App = () => {
  const name='John';
  const x=10;
  const y=20;
  const names=['vicky','tony','hulk','spidy']
  const loggedIn=true;
  const styles={
    color:'red',
    fontSize:'55px',
  };

  return (
    <div>
    <div className="text-5xl">App</div>
     <p style={styles}>Hello {name}</p>
  <p>
    The sum of {x} and {y} is {x+y}
  </p>

  <ul>
    /* traversing an array */
    /*input is name and index  */
    {names.map((name,index) => (
      <li key={index}>{name}</li>
    )
    )}
  </ul>
  {/* ternary conditional statements below */}
  {loggedIn? <h1>Hello Member</h1> : <h1>Hello Guest</h1>}
  {loggedIn && <h1>Hello Member</h1>}
    </div>
  )
}

export default App