import React,{useState} from 'react';
import Wrapper from '../assets/wrappers/Navbar';
import { FaAlignLeft, FaUserCircle, FaCaretDown } from 'react-icons/fa';
import { useSelector,useDispatch } from 'react-redux';
import {Logo} from "../components";
import { toggleSidebar } from '../features/user/userSlice';
import { clearUserState } from '../features/user/userSlice';


function Navbar() {
  const dispatch = useDispatch();
  const { user } = useSelector((store) => store.user);
const [showLogout, setShowLogout] = useState(false);

  const toggle = () => {
    dispatch(toggleSidebar());
  };
  return (
    <Wrapper>
      <div className='nav-center'>
        <button
        className='toggle-btn'
        onClick={toggle}
        >
          <FaAlignLeft />
        </button>
        <div>
          <Logo />
          <h3 className='logo-text'>dashboard</h3>
        </div>
        <div className='btn-container'>
          <button
            type='button'
            className='btn'
            onClick={() => setShowLogout(!showLogout)}
          >
            <FaUserCircle />
            {user?.name}
            <FaCaretDown />
          </button>
          <div className={showLogout ? 'dropdown show-dropdown' : 'dropdown'}>
            <button
              type='button'
              className='dropdown-btn'
              onClick={()=>{dispatch(clearUserState("logging out user..."))}}
            >
              logout
            </button>
          </div>
        </div>
      </div>
      
    </Wrapper>
  )
}

export default Navbar