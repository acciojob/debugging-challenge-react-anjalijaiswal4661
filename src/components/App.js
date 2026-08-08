function App() {
  return (
    <div className="container">
      <h1 className="title">JSX Fix Challenge</h1>

      <label htmlFor="username">Username</label>
      <input id="username" type="text" />

      <button onClick={() => alert("Clicked!")}>
        Click Me
      </button>
    </div>
  );
}

export default App;