import React from 'react';
import PropTypes from 'prop-types';
import Bookmark from './Bookmark/Bookmark';

const Bookmarks = ({bookmarks,readingtime}) => {
    return (
              <div className='md:w-1/3'>
                <h2 className='text-4xl mb-6 text-amber-700 bg-gray-400 p-3 rounded-2xl'>Total Reading time:{readingtime}</h2>
                        <h2 className='text-4xl bg-amber-300 text-amber-900 rounded-2xl p-3'>bookmarked Blog:{bookmarks.length} </h2>
                    
                        {
                            bookmarks.map(bookmark=><Bookmark bookmark={bookmark}></Bookmark>)
                        }
                    </div>
       
    );
};

Bookmarks.propTypes = {
    bookmarks:PropTypes.array.isRequired
};

export default Bookmarks;