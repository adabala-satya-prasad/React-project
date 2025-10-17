import Badge, { BadgeProps }from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useContext } from 'react';
import { CartContext, UserContext } from './App';
import { NavLink, useNavigate } from 'react-router';
import { toast } from 'react-toastify';


const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
  },
}));


export default function Navbar({setLogin,isAdmin})
{

  const user=useContext(UserContext)
  const cart=useContext(CartContext)
  const navigate=useNavigate()

  function addItem()
  {
     navigate("/itemform")
  }
  function showItems()
  {
       navigate("/itemstable")
  }
  function openCart()
  {
    
    if(user=='')
    {
      toast.info("Please login")
    }
    else
    {
    navigate("/cart")
    }
  }
    return (

        <div style={{position:'sticky',top:0,zIndex:1020}}>
        <nav className="navbar navbar-expand-lg bg-info">
  <div className="container-fluid">
    <NavLink className="navbar-brand" to="">
      <img src="photos/png-transparent-react-original-logo-icon.png" style={{width:"40px"}}/>
    </NavLink>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="">
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">
            Link
          </a>
        </li>
        <li className="nav-item dropdown">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Dropdown
          </a>
          <ul className="dropdown-menu">
            <li>
              <a className="dropdown-item" href="#">
                Action
              </a>
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Another action
              </a>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <a className="dropdown-item" href="#">
                Something else here
              </a>
            </li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link disabled" aria-disabled="true">
            Disabled
          </a>
        </li>
      </ul>

      {isAdmin ? 
           <>
             <button className="btn btn-success me-2" onClick={addItem}>Add Item</button>
             <button className="btn btn-warning me-2" onClick={showItems}>Show Items</button>
           </> :
       <>
      <button type="button" className="btn btn-primary position-relative" onClick={openCart}>
  <i class="bi bi-cart"></i>
  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
    {cart.length}
    <span className="visually-hidden">unread messages</span>
  </span>
</button>
      <form className="d-flex ms-4" role="search">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button className="btn btn-outline-success" type="submit">
          Search
        </button>
      </form>
      </>
}
     {user?  
       <div className="dropdown ms-3">
  <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
    Welcome {user}
  </button>
  <ul class="dropdown-menu z-3">
    <li><a class="dropdown-item" href="#">My Profile</a></li>
    <li><a class="dropdown-item" href="#" onClick={(event)=>setLogin('')}>Logout</a></li>
  </ul>
</div>
     :<NavLink className='btn btn-success ms-3' to='/login'>Login</NavLink>}
    </div>
  </div>
</nav>
       </div>
    )
}