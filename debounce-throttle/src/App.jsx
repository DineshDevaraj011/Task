import DebounceSearch from "./components/DebounceSearch";
import ThrottleScroll from "./components/ThrottleScroll";
import "./App.css";

function App() {

    return (

        <div className="app">

            <header>
                <h1>Debounce & Throttle</h1>

                <p>
                    JavaScript Performance Optimization
                </p>
            </header>

            <DebounceSearch />

            <ThrottleScroll />

        </div>
    );
}

export default App;