import 'bootstrap/dist/css/bootstrap.min.css';
import UncontrolledExample from './components/example';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App(){

return(
  <>

{/*  npm i react-router-dom   */}


<BrowserRouter>

    <Routes>

       <Route path='/' element={<UncontrolledExample/>}/>

    </Routes>

</BrowserRouter>

</>
)
}

export default App