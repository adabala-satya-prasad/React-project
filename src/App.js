import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import Navbar from './Navbar';
import ItemsGrid from './ItemsGrid';
import Register from './Register';
import Login from './Login';
import { createContext, useReducer, useState } from 'react';
import { CartReducer } from './CounterReducer';
import { Route, Routes } from 'react-router';
import Main from './Main';
import Home from './Home';
import ItemDetails from './ItemDetails';
import AdminForm from './AdminForm';
import ItemsTable from './ItemsTable';
import ImageForm from './ImageForm';
import RefItemForm from './RefItemForm';
import { ToastContainer } from 'react-toastify';
import CartItems from './CartItems';

 export const UserContext=createContext()
 export const CartContext=createContext()
 export const CartDispatcherContext=createContext()
 export const SetUserContext=createContext()

function App() {
  const [user,setUser]=useState('')
  const [cart,CartDispatcher]=useReducer(CartReducer,[])
  const [isAdmin,setIsAdmin]=useState(false)

  function setLogin(name)
  {
     setUser(name)
     setIsAdmin(name==='admin')
  }
  return (
    
    <UserContext.Provider value={user}>
      <SetUserContext.Provider value={setLogin}>
      <CartContext.Provider value={cart}>
        
    <div>
      <Navbar setLogin={setLogin} isAdmin={isAdmin}></Navbar>
      <CartDispatcherContext.Provider value={CartDispatcher}>
        <ToastContainer></ToastContainer>
      <Routes>
      <Route path='' element={<Main></Main>}></Route>
      <Route path='/login' Component={Login}></Route>
      <Route path='/home' Component={Home}></Route>
      <Route path='/register' Component={Register}></Route>
      <Route path='/details/:id' Component={ItemDetails}></Route>
      <Route path='/admin' Component={AdminForm}></Route>
      <Route path='/itemstable' Component={ItemsTable}></Route>
      <Route path='/image/:id' Component={ImageForm}></Route>
      <Route path='/itemform' Component={RefItemForm}></Route>
      <Route path='/cart' Component={CartItems}></Route>
      </Routes>
      </CartDispatcherContext.Provider>
    </div>
    </CartContext.Provider>
    </SetUserContext.Provider>
    </UserContext.Provider>
  );
}

export default App;
