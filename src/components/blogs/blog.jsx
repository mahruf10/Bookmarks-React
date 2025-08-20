import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';
import PropTypes from 'prop-types';
const Blogs = ({handlebookmarks,handlemarkasread}) => {
    const [blogs,setblogs]=useState([])
    useEffect(()=>{
        fetch('blogs.json')
        .then(res=>res.json())
        .then(data=>setblogs(data))
    },[])
    return (
        <div className='md:w-2/3'>
          {/* <h2 className='text-4xl'> Blogs:{blogs.length}</h2> */}
        {
            blogs.map(blog=> <Blog key={blog.id} blog={blog} handlebookmarks={handlebookmarks} handlemarkasread={handlemarkasread}></Blog>)
        }
        
        </div>
    );
};
Blogs.propTypes={
    handlebookmarks:PropTypes.func,
    handlemarkasread:PropTypes.func
}
export default Blogs;