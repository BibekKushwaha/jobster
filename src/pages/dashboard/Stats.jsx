import React, { useEffect } from 'react'
import { useDispatch ,useSelector} from 'react-redux'
import { showStats } from '../../features/allJobs/allJobsSlice';
import { Loading,StatsContainer,ChartsContainer } from '../../components';
function Stats() {
  const dispatch = useDispatch();
  const{isLoading,monthlyApplications} = useSelector(state => state.allJobs)

  useEffect(() => {
    dispatch(showStats());
  }, []);
  
  if (isLoading) {
    return <Loading center />;
  }
  return (
    <>
      <StatsContainer />
      {monthlyApplications.length > 0 && <ChartsContainer />}
    </>
  );
}

export default Stats