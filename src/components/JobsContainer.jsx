import React, { useEffect } from 'react'
import { useSelector,useDispatch } from 'react-redux';
import Wrapper from '../assets/wrappers/JobsContainer.js'
import Job from './Job.jsx';
import Loading from './Loading.jsx';
import { getAllJobs } from '../features/allJobs/allJobsSlice.js';
function JobsContainer() {
  const { jobs, isLoading, page, totalJobs, numOfPages ,search,searchStatus,searchType,sort} = useSelector(
  (store) => store.allJobs
);
  const dispatch = useDispatch();

  useEffect(()=>{
    dispatch(getAllJobs());
  },[dispatch, page, search, searchStatus, searchType, sort]);

  if (isLoading) {
    return <Wrapper>
      <Loading center/>
    </Wrapper>
  }

  if(jobs.length === 0) {
    return <Wrapper>
      <h1>No jobs to display...</h1>
    </Wrapper>
  }
  return (
    <Wrapper>
      <h5>{totalJobs} job{jobs.length > 1 && 's'} found</h5>
      <div className='jobs'>
        {
          jobs.map((job) => (
            <Job key={job._id} {...job}/>
          ))
        }
      </div>
      {numOfPages > 1 && <PageBtnContainer />}
    </Wrapper>
  )
}

export default JobsContainer