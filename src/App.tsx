import { PartyPopper } from "lucide-react";

function App() {
  return (
    <button className="flex gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition cursor-pointer">
      <PartyPopper />
      Click me
    </button>
  );
}

export default App;
