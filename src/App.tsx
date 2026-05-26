import './App.css'
import { SearchBar } from './components/searchbar';
import { Homepage } from './components/homepage';

function App() {
  

  return (
    <div className="App">
      <header className="App-header">
        <h1>Movie Explorer</h1>
        <SearchBar />
        <Homepage />
      </header>
    </div>
  )
}

export default App
