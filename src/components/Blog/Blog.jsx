import React from 'react';
import PropTypes from 'prop-types';
import { PiBookmarkSimpleDuotone } from "react-icons/pi";
const Blog = ({blog,handlebookmarks,handlemarkasread}) => {
   const {author,cover,readingTime,authorImg,postDate,title}=blog
    return (
        <div className='md:mb-20' >
            <img className='w-100 rounded-4xl' src={cover} alt="" />
            <h4 className='my-4 text-emerald-800 text-2xl'>{title}</h4>
            <div className='md:flex justify-between mb-4'>
                <div className='md:flex'>
                    <img className='size-10 rounded-full' src={authorImg} alt="" />
                    <div className='ml-4'>
                        <h2 className='text-10 text-blue-800'>{author}</h2>
                        
                            <p className='text-gray-500'>{postDate}</p>
                            <button className='text-purple-800 underline' onClick={()=>handlemarkasread(readingTime)}>Mark as read</button>
                    </div>
                </div>
 <div className='md:mr-90 text-gray-600'>
    <span> {readingTime} min read </span>
    <button onClick={()=>handlebookmarks(blog)} className='ml-2 text-2xl'><PiBookmarkSimpleDuotone /></button>
 </div>
          
            </div>
            
        </div>
    );
};
Blog.propTypes={
    blog:PropTypes.object.isRequired,
    handlebookmarks:PropTypes.func
}
export default Blog;