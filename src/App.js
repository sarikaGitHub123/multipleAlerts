import logo from './logo.svg';
import './App.css';
import Store from './Store';
import { Provider } from 'react-redux';
import AlertBox from './Components/Alerts/alertDisplay';

function App() {
  return (
    <Provider store={Store}>
    <div className="App">
    <h1>Main Page</h1>
    <AlertBox/>
    </div>
   </Provider>
  );
}

export default App;
