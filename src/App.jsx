
import { BrowserRouter } from 'react-router-dom';
import { Rotas } from './Rotas/Rotas'; 


function App() {
  
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Rotas />
    </BrowserRouter>
  )

}
export default App
