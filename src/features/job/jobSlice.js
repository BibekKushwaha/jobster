import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import customFetch from '../../utils/axios';
import { getUserFromLocalStorage } from '../../utils/localStorage';
import {logoutUser} from '../user/userSlice';
import { showLoading,hideLoading,getAllJobs } from '../allJobs/allJobsSlice';

  const initialState = {
    isLoading: false,
    position: '',
    company: '',
    jobLocation: '',
    jobTypeOptions: ['full-time', 'part-time', 'remote', 'internship'],
    jobType: 'full-time',
    statusOptions: ['interview', 'declined', 'pending'],
    status: 'pending',
    isEditing: false,
    editJobId: '',
  };

  // create a new job
  export const createJob = createAsyncThunk(
    'job/createJob',
    async (job, thunkAPI) => {
      try {
        const resp = await customFetch.post('/jobs', job,);
        thunkAPI.dispatch(clearValues());
        return resp.data;
      } catch (error) {
        if (error.response.status === 401) {
          thunkAPI.dispatch(logoutUser());
          return thunkAPI.rejectWithValue('Unauthorized! Logging Out...');
        }
        return thunkAPI.rejectWithValue(error.response?.data?.msg || 'An error occurred');
      }
    }
  );

  // delete job
  export const deleteJob = createAsyncThunk(
    'job/deleteJob',
    async (jobId, thunkAPI) => {
      thunkAPI.dispatch(showLoading());
      try {
        const resp = await customFetch.delete(`/jobs/${jobId}`);
        thunkAPI.dispatch(getAllJobs());
        return resp.data;
      } catch (error) {
        thunkAPI.dispatch(hideLoading());
        return thunkAPI.rejectWithValue(error.response.data.msg);
      }
    }
  );

  // edit job
  export const editJob = createAsyncThunk(
    'job/editJob',
    async ({ jobId, job }, thunkAPI) => {
      try {
        const resp = await customFetch.patch(`/jobs/${jobId}`, job);
        thunkAPI.dispatch(clearValues());
        return resp.data;
      } catch (error) {
        return thunkAPI.rejectWithValue(error.response.data.msg);
      }
    }
  );

const jobSlice = createSlice({
  name: 'job',
  initialState,
  reducers: {
    handleChange: (state, { payload: { name, value } }) => {
      state[name] = value;
    },
    clearValues: () => {
      return {
        ...initialState,
        jobLocation: getUserFromLocalStorage()?.location || '',
      };
    },
    setEditJob: (state, { payload }) => {
      return { ...state, isEditing: true, ...payload };
    },
  },
  extraReducers: (builder) => {
    // create job
    builder.addCase(createJob.pending, (state) => {
      state.isLoading  = true;
    })
    .addCase(createJob.fulfilled, (state) => {
      state.isLoading = false;
      toast.success("job created successfully");
    })
    .addCase(createJob.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.error(payload);
    }),

    // delete job
    builder.addCase(deleteJob.pending, (state) => {
      state.isLoading  = true;
    })
    .addCase(deleteJob.fulfilled, (state) => {
      state.isLoading = false;
      toast.success("delete job successfully");
    })
    .addCase(deleteJob.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.error(payload);
    }),

    // edit job
    builder.addCase(editJob.pending, (state) => {
      state.isLoading  = true;
    })
    .addCase(editJob.fulfilled, (state) => {
      state.isLoading = false;
      toast.success("job Edited successfully");
    })
    .addCase(editJob.rejected, (state, { payload }) => {
      state.isLoading = false;
      toast.error(payload);
    })
  }
});

export const { handleChange,clearValues,setEditJob } = jobSlice.actions;
export default jobSlice.reducer;