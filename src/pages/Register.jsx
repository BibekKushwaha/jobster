import React, { useEffect, useState } from 'react';
import {Logo} from '../components';
import {FormRow} from '../components';
import Wrapper from "../assets/wrappers/RegisterPage";
import { toast } from 'react-toastify';
import { loginUser,registerUser } from '../features/user/userSlice';
import {useDispatch, useSelector} from 'react-redux';
import { useNavigate } from 'react-router-dom';

const initialState = {
  name: '',
  email: '',
  password: '',
  isMember: true,
};

function Register() {
   const {user,isLoading}  = useSelector(state => state.user);
   const dispatch = useDispatch();
   const navigate = useNavigate();
  const [values, setValues] = useState(initialState);

  useEffect(()=>{
    if(user){
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }

  },[user,navigate])
  const handleChange = (e)=>{
    const name = e.target.name;
    const value = e.target.value;
    setValues({...values, [name]: value});
  }

  const  onSubmit = (e)=>{
    e.preventDefault();
    const {name,email,password,isMember} = values;
    if(!email || !password || (!isMember && !name)){
      toast.error('Please fill in all fields')
      return;
    }
    if(isMember){
      dispatch(loginUser({email,password}));
      return;
    }
    dispatch(registerUser({name,email,password}));
  }

  const toggleMember = () => {
    setValues({ ...values, isMember: !values.isMember });
  };
  return (
    <Wrapper>
      <form className='form' onSubmit={onSubmit}>
        <Logo/>
        <h3>{values.isMember ? 'Login' : 'Register'}</h3>
        <div className='form-row'>
          {!values.isMember && (
            <FormRow
              type='text'
              name='name'
              value={values.name}
              handleChange={handleChange}
            />
          )}
          <FormRow type='email' name='email' values={values.email} handleChange={handleChange}/>
          <FormRow type='password' name='password' values={values.password} handleChange={handleChange}/>
        </div>
        <button type='submit' className='btn btn-block' disabled={isLoading}>
          submit
        </button>
        <button
          type='button'
          className='btn btn-block btn-hipster'
          disabled={isLoading}
          onClick={() => {
            dispatch(loginUser({ email: 'testUser@test.com', password: 'secret' }));
          }}
        >
          {isLoading ? 'loading...' : 'demo'}
        </button>
        
        <p>
          {values.isMember ? 'Not a member yet?' : 'Already a member?'}

          <button type='button' onClick={toggleMember} className='member-btn'>
            {values.isMember ? 'Register' : 'Login'}
          </button>
        </p>
        
      </form>
    </Wrapper>
  )
}

export default Register