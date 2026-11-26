
import './App.css'

import HeaderComponent from './components/HeaderComponent'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import FooterComponent from './components/Footer'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent'

function App() {
    return (
        <>
        <BrowserRouter>
            <HeaderComponent />
            <Routes>
                {/* path="/" */}
                <Route path='/' element={<ListEmployeeComponent />}></Route>
                 {/* path="/employees" */}
                 <Route path='/employees' element={<ListEmployeeComponent />}></Route>
                 {/* http://localhost:3001/add-employee */}
                 <Route path='/add-employee' element={<EmployeeComponent/>}></Route>
                   {/* http://localhost:3001/edit-employee/1 */}
                 <Route path='/edit-employee/:id' element={<EmployeeComponent />} />
              
            </Routes>
            
            <FooterComponent />
        </BrowserRouter>
           
        </>
    )
}

export default App
