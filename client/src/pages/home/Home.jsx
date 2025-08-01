import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import UserLatestPost from './userLatestPost/UserLatestPost';

import { clearPostError, getFollowingPosts } from '../../redux/features/post/postSlice';
import SuggestedUsers from './suggestedUsers/SuggestedUsers';

const Home = () => {
  const { isLoading, error, followingPosts } = useSelector((state) => state.post);

  const dispatch = useDispatch()

  useEffect(() => {
    if (error) {
      dispatch(clearPostError());
    }
  }, [dispatch, error]);

  useEffect(() => {
    dispatch(getFollowingPosts());
  }, [dispatch]);

  const memoizedPosts = React.useMemo(() => followingPosts, [followingPosts]);

  return (
    <div className="font-roboto bg-gray-100 min-h-screen">
      <div className="flex justify-center py-14">
        <div className="flex w-full max-w-6xl gap-8">
          {/* Main content - Posts */}
          <div className="flex-1 max-w-lg">
            <UserLatestPost followingPosts={memoizedPosts} isLoading={isLoading} />
          </div>
          
          {/* Right sidebar - Suggested Users */}
          <div className="w-80 hidden lg:block">
            <SuggestedUsers />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;