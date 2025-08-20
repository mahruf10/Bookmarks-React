import React from 'react';
import profile from '../assets/images/profile.png'
const Header = () => {
    return (
        
        <div className='flex justify-between  my-5 p-4 border-b-4 max-w-6xl mx-auto'>
             <h2 className='text-4xl font-bold'>Knowledge cafe</h2>
            
                <img src={profile} alt="" />
            
            
        </div>
           
  
    );
};

export default Header;