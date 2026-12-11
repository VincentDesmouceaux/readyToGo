import "./App.css";



function App() {
  const active = false;

  return (
    <div className="main">
      <div className="on">
        <div className="onoff">
          <button
            style={{
              background: active ? "white" : "purple",
              color: "white",
            }}
          >
            ON
          </button>
          <button>OFF</button>
        </div>
        <div className="onoff">
          <button>ON</button>
          <button>OFF</button>
        </div>
        <div className="onoff">
          <button>ON</button>
          <button>OFF</button>
        </div>
      </div>
      <div className="noway">
        <button>No Way</button>
      </div>
    </div>
  );
}

export default App;
