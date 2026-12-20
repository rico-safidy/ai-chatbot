import { Play } from "lucide-react";

function App() {
  return (
    <>
      <h1 className="text-red-500 font-bold text-2xl">Hello</h1>
      <button className="btn btn-primary">
        <Play size={16} />
        Button
      </button>
    </>
  );
}

export default App;
