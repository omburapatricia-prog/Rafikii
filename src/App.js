import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Signup from './components/Signup';
import Addproducts from './components/Addproducts';
import Signin from './components/Signin';
import Homepage from './components/Homepage';
import Counsellors from './components/Counsellors';
import Makepayment from './components/Makepayment';
import Talktous from './components/Talktous';




function App() {
  return (
    <BrowserRouter>
    <div className="App ">
      {/* navigation links  */}
      <nav className='m-4 links'>

        <div className='maintitle'>
          <h1>R a f i k i i</h1>
        </div>
        <Link to='/' className='btn btn-secondary mx-2'>Home</Link> | { }
        <Link to='/counsellors'className='btn btn-secondary mx-2'>About us</Link> |
        <Link to='/talktous' className='btn btn-secondary mx-2'>Talk to us</Link>|
        <Link to='/signup' className='btn btn-secondary mx-2'> Sign up</Link> | { }
        <Link to='/signin' className='btn btn-secondary mx-2'> Sign in</Link>
        {/* <Link to='/addproduct' className='btn btn-secondary mx-2'>Add products</Link> | { } */}
        {/* <Link to='/makepayment' className='btn btn-dark mx-2'>Make your payment</Link> */}

      </nav>



      <Routes>
        {/* home or default page loaded when app os opened */}
        <Route path='/'  element={<Homepage/>}/>
        <Route path='/counsellors' element={<Counsellors/>}/>
        <Route path='/addproduct' element={<Addproducts/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/makepayment' element ={<Makepayment/>}/>
        <Route path='/talktous' element={<Talktous/>}/>
      </Routes>
      
      
    </div>  
    </BrowserRouter>
   
  );
}



export default App;
