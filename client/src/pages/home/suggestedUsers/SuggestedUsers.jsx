// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { clearAuthError, getAllUsers, userToFollowAction } from '../../../redux/features/auth/authSlice';
// import { toast } from 'react-toastify';
// import { getFollowingPosts } from '../../../redux/features/post/postSlice';

// const SuggestedUsers = () => {
//     const { loading, error, followUsers } = useSelector((state) => state.auth);
//     const dispatch = useDispatch();
//     const [followingStatus, setFollowingStatus] = useState({});

//     useEffect(() => {
//         if (error) {
//             dispatch(clearAuthError());
//         }
//     }, [dispatch, error]);

//     useEffect(() => {
//         dispatch(getAllUsers());
//     }, [dispatch]);
// const handleFollow = (userId) => {
//     setFollowingStatus((prev) => ({ ...prev, [userId]: true }));

//     // Dispatch the follow action
//     dispatch(userToFollowAction({ id: userId, toast }))
//         .unwrap() // unwrap the result to handle success or failure
//         .then(() => {
//             // After successful follow, dispatch to get the following posts
//             dispatch(getFollowingPosts());
//         })
//         .catch((error) => {
//             // Handle failure if necessary (optional)
//             console.error('Follow action failed:', error);
//         });

//     // Optionally update the local UI state
//     setFollowingStatus((prev) => ({
//         ...prev,
//         [userId]: false,
//     }));
// };


//     if (loading) {
//         return (
//             <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
//                 <h3 className="font-semibold text-gray-800 mb-4">Suggested for you</h3>
//                 <div className="space-y-3">
//                     {[...Array(5)].map((_, index) => (
//                         <div key={index} className="flex items-center justify-between animate-pulse">
//                             <div className="flex items-center space-x-3">
//                                 <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
//                                 <div>
//                                     <div className="h-4 bg-gray-300 rounded w-20 mb-1"></div>
//                                     <div className="h-3 bg-gray-200 rounded w-16"></div>
//                                 </div>
//                             </div>
//                             <div className="h-8 bg-gray-300 rounded w-16"></div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
//             <h3 className="font-semibold text-gray-800 mb-4 text-lg">Suggested for you</h3>

//             <div className="space-y-3">
//                 {followUsers?.map((user) => (
//                     <div key={user._id} className="flex items-center justify-between group hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
//                         <div className="flex items-center space-x-3 flex-1 min-w-0">
//                             {/* User Avatar */}
//                             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden flex-shrink-0">
//                                 {user?.avatar?.url ? (
//                                     <img
//                                         src={user.avatar.url}
//                                         alt={`${user.name} Avatar`}
//                                         className="w-full h-full object-cover"
//                                         onError={(e) => {
//                                             e.target.style.display = 'none';
//                                             e.target.nextSibling.style.display = 'flex';
//                                         }}
//                                     />
//                                 ) : (
//                                     <span className="text-white font-semibold text-sm flex items-center justify-center h-full w-full">
//                                         {user.name[0].toUpperCase()}
//                                     </span>
//                                 )}
//                             </div>

//                             {/* User Info */}
//                             <div className="flex-1 min-w-0">
//                                 <div className="font-medium text-gray-800 text-sm truncate">{user.name}</div>
//                                 <div className="text-xs text-gray-500 truncate">
//                                     @{user.email.split('@')[0]} • {user.followers?.length || 0} followers
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Follow Button */}
//                         <button
//                             onClick={() => handleFollow(user._id)}
//                             disabled={followingStatus[user._id]}
//                             className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 flex-shrink-0 ${
//                                 user.isFollowing || user.followers.includes('688bb0838b213102205fe0d2') // Replace this with current user's ID
//                                     ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//                                     : 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg transform hover:scale-105'
//                             } ${followingStatus[user._id] ? 'opacity-70 cursor-not-allowed' : ''}`}
//                         >
//                             {followingStatus[user._id] ? (
//                                 <div className="flex items-center space-x-1">
//                                     <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
//                                 </div>
//                             ) : user.isFollowing || user.followers.includes('688bb0838b213102205fe0d2') ? (
//                                 'Following'
//                             ) : (
//                                 'Follow'
//                             )}
//                         </button>
//                     </div>
//                 ))}
//             </div>

//             {/* See All Link */}
//             <div className="mt-4 pt-3 border-t border-gray-100">
//                 <button className="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
//                     See all suggestions
//                 </button>
//             </div>
//         </div>
//     );
// };

// export default SuggestedUsers;






















































































import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearAuthError, getAllUsers, userToFollowAction } from '../../../redux/features/auth/authSlice';
import { toast } from 'react-toastify';
import { getFollowingPosts } from '../../../redux/features/post/postSlice';

const SuggestedUsers = () => {
    const { loading, error, followUsers } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [followingStatus, setFollowingStatus] = useState({});

    useEffect(() => {
        if (error) {
            dispatch(clearAuthError());
        }
    }, [dispatch, error]);

    useEffect(() => {
        dispatch(getAllUsers());
    }, [dispatch]);
const handleFollow = (userId) => {
    setFollowingStatus((prev) => ({ ...prev, [userId]: true }));

    // Dispatch the follow action
    dispatch(userToFollowAction({ id: userId, toast }))
        .unwrap() // unwrap the result to handle success or failure
        .then(() => {
            // After successful follow, dispatch to get the following posts
            dispatch(getFollowingPosts());
        })
        .catch((error) => {
            // Handle failure if necessary (optional)
            console.error('Follow action failed:', error);
        });

    // Optionally update the local UI state
    setFollowingStatus((prev) => ({
        ...prev,
        [userId]: false,
    }));
};


    if (loading) {
        return (
            <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
                <h3 className="font-semibold text-gray-800 mb-4">Suggested for you</h3>
                <div className="space-y-3">
                    {[...Array(5)].map((_, index) => (
                        <div key={index} className="flex items-center justify-between animate-pulse">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                <div>
                                    <div className="h-4 bg-gray-300 rounded w-20 mb-1"></div>
                                    <div className="h-3 bg-gray-200 rounded w-16"></div>
                                </div>
                            </div>
                            <div className="h-8 bg-gray-300 rounded w-16"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
            <h3 className="font-semibold text-gray-800 mb-4 text-lg">Suggested for you</h3>

            <div className="space-y-3">
                {followUsers?.map((user) => (
                    <div key={user._id} className="flex items-center justify-between group hover:bg-gray-50 p-2 rounded-lg transition-colors duration-200">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                            {/* User Avatar */}
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden flex-shrink-0">
                                {user?.avatar?.url ? (
                                    <img
                                        src={user.avatar.url}
                                        alt={`${user.name} Avatar`}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                    />
                                ) : (
                                    <span className="text-white font-semibold text-sm flex items-center justify-center h-full w-full">
                                        {user.name[0].toUpperCase()}
                                    </span>
                                )}
                            </div>

                            {/* User Info */}
                            <div className="flex-1 min-w-0">
                                <div className="font-medium text-gray-800 text-sm truncate">{user.name}</div>
                                <div className="text-xs text-gray-500 truncate">
                                    @{user.email.split('@')[0]} • {user.followers?.length || 0} followers
                                </div>
                            </div>
                        </div>

                        {/* Follow Button */}
                        <button
                            onClick={() => handleFollow(user._id)}
                            disabled={followingStatus[user._id]}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 flex-shrink-0 ${
                                user.isFollowing || user.followers.includes('688bb0838b213102205fe0d2') // Replace this with current user's ID
                                    ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    : 'bg-blue-500 text-white hover:bg-blue-600 hover:shadow-lg transform hover:scale-105'
                            } ${followingStatus[user._id] ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {followingStatus[user._id] ? (
                                <div className="flex items-center space-x-1">
                                    <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            ) : user.isFollowing || user.followers.includes('688bb0838b213102205fe0d2') ? (
                                'Following'
                            ) : (
                                'Follow'
                            )}
                        </button>
                    </div>
                ))}
            </div>

            {/* See All Link */}
            <div className="mt-4 pt-3 border-t border-gray-100">
                <button className="text-blue-500 hover:text-blue-600 text-sm font-medium transition-colors duration-200">
                    See all suggestions
                </button>
            </div>
        </div>
    );
};

export default SuggestedUsers;
