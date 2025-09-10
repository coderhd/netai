import './App.css';
import { menuData } from './data';
import FileExplorer from './components/FileExplorer.jsx';

function App() {
  return (
    <div>
      <FileExplorer data={menuData} />
    </div>
  );
}

export default App;
