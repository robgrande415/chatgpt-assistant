const App = () => {
  const [message, setMessage] = React.useState("Loading greeting...");

  React.useEffect(() => {
    fetch("/api/greeting")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message ?? "Hello from Flask!");
      })
      .catch(() => {
        setMessage("Unable to reach the Flask API.");
      });
  }, []);

  return (
    React.createElement(
      "main",
      { className: "App" },
      React.createElement("span", { className: "badge" }, "Flask + React"),
      React.createElement("h1", null, "Hello, world!"),
      React.createElement("p", null, message)
    )
  );
};

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(App));
