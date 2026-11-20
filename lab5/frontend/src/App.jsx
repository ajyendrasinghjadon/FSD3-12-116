const User = () => {
  return <h2>Ramesh Khanna</h2>
};

const Book = () => {
  return (
  <>
    <p>Book Name: The Great Gatsby</p>
    <p>Author: F. Scott Fitzgerald</p>
    <img src="https://imgs.search.brave.com/WCApAC9ztjudD3VeawP6u_-yMZLd0mQBQG1bl0kwyBc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/c2FuaXR5LmlvL2lt/YWdlcy85M2xkdHhp/Yy9wcm9kdWN0aW9u/LzBjZWJmZDNjNDg5/Y2E1ZDZiYjk0Njhl/MWMyM2U4ZDgzZjIz/NjgxYzEtMTQ4OHg2/ODQucG5nP3c9MTYw/MCZhdXRvPWZvcm1h/dA" 
    alt="The Great Gatsby" 
    width="200" 
    />
  </>
)
};
const Name = () => {
  return <h2>Ajyendra Singh Jadon</h2>
}

const RollNo = () => {
  return <h2>Roll No: 123456</h2>
}

function App() {
  return (
  <>
    <h1>Welcome to React</h1>
    <User />
    <Book />
    <Name />
    <RollNo />
  </>
  );
}

export default App;