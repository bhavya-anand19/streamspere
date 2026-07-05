import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [jokes, setJokes] = useState([]);
  useEffect(() => {
    axios
      .get("/api/jokes") //Using proxy in vite.config.js. (Go to vite.config.js) Proxy is being used beacuse of the CORS policy of the browser
      .then((response) => {
        setJokes(response.data);
      }) //axios handles converting data to json
      .catch((err) => console.log(err));
  });
  return (
    <>
      <div>
        {" "}
        <h1>
          Hello Everyone!! <br /> We will now learn to connect frontend with
          backend
        </h1>
        <h3>
          {" "}
          Jokes : {jokes.length}
          {jokes.map((joke) => (
            <div key={joke.id}>
              <h3>{joke.title}</h3>
              <p>{joke.content}</p>
            </div>
          ))}
        </h3>
      </div>
    </>
  );
}

export default App;
