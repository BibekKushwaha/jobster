import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import customFetch from '../../utils/axios';
import { addUserToLocalStorage,getUserFromLocalStorage,removeUserFromLocalStorage } from '../../utils/localStorage';
import { clearAllJobsState } from '../allJobs/allJobsSlice';
import { clearValues } from '../job/jobSlice';

const initialState = {
  isLoading: false,
  isSidebarOpen: false,
  user: getUserFromLocalStorage(),
};
// register the user
export const registerUser = createAsyncThunk(
  'user/registerUser',
  async (user, thunkAPI) => {
    try {
      const resp = await customFetch.post('/auth/register', user);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.msg);
    }
  }
);

// login the user
export const loginUser = createAsyncThunk(
  'user/loginUser',
  async (user, thunkAPI) => {
    try {
      const resp = await customFetch.post('/auth/login', user);
      return resp.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.msg);
    }
});



//user profile
export const updateUser = createAsyncThunk(
  'user/updateUser',
  async (user, thunkAPI) => {
    try {
      const resp = await customFetch.patch('/auth/updateUser', user);
      return resp.data;
    } catch (error) {
      if (error.response.status === 401) {
        thunkAPI.dispatch(logoutUser());
        return thunkAPI.rejectWithValue('Unauthorized! Logging Out...');
      }
      return thunkAPI.rejectWithValue(error.response.data.msg);
    }
  }
);

// clear user state
export const clearUserState = createAsyncThunk(
  'user/clearUserState',
  async (message, thunkAPI) => {
    try {
    // logout user
    thunkAPI.dispatch(logoutUser(message));
    // clear jobs value
    thunkAPI.dispatch(clearAllJobsState());
    // clear job input values
    thunkAPI.dispatch(clearValues());
    return Promise.resolve();
  } catch (error) {
    console.log(error);
    return Promise.reject();
  }

  }
);
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    logoutUser:(state,{payload})=>{
      state.user=null;
      state.isSidebarOpen= false;
      removeUserFromLocalStorage();
      if(payload){
        toast.success(payload);
      }
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
  },
  extraReducers:(builder)=>{
    // register
    builder.addCase(registerUser.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(registerUser.fulfilled,(state,{payload})=>{
      const {user} = payload;
      state.isLoading = false;
      state.user = user;
      addUserToLocalStorage(user);
      toast.success(`hello there ${user.name}`);
    })
    .addCase(registerUser.rejected,(state,{payload})=>{
      state.isLoading = false;
      toast.error(payload);
    }),
    // login user 
    builder.addCase(loginUser.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(loginUser.fulfilled,(state,{payload})=>{
      const {user} = payload;
      state.isLoading = false;
      state.user = user;
      addUserToLocalStorage(user);
      toast.success(`hello there ${user.name}`);

    })
    .addCase(loginUser.rejected,(state,{payload})=>{
      state.isLoading = false;
      toast.error(payload);
    }),
    // update user
    builder.addCase(updateUser.pending,(state)=>{
      state.isLoading = true;
    })
    .addCase(updateUser.fulfilled,(state,{payload})=>{
      const { user } = payload;
      state.isLoading = false;
      state.user = user;

      addUserToLocalStorage(user);
      toast.success('User Updated');
    })
    .addCase(updateUser.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.error(payload);

      // Optional: Handle specific error messages
      if (payload === 'Authentication invalid') {
        // Perform actions like logging out the user
        state.user = null;
        removeUserFromLocalStorage();
        toast.error('Session expired. Please log in again.');
      }
    });

    // clear all store
    builder.addCase(clearUserState.rejected, () => {
      toast.error('There was an error');
    })
  }
});
export const {logoutUser, toggleSidebar } = userSlice.actions;

export default userSlice.reducer;
