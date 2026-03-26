import Counter from "./components/Counter";
import PoleVvoda from "./components/PoleVvoda";
import Search from "./components/Search";
import Slider from "./components/slider";
import TextDisplay from "./components/TextDisplay";
import Time from "./components/Time";
import Timer from "./components/Timer";
import Toogle from "./components/Toogle";
import Zagryzka from "./components/Zagryzka";

function App() {
  return (
    <div className="App">
      <Counter />
      <TextDisplay />
      <Toogle />
      <Zagryzka />
      <Time />
      <br />
      <PoleVvoda />
      <br />
      <h3></h3>
      <Search />
      <Timer />
      <Slider />
    </div>
  );
}

export default App;
