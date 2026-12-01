import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../Context/AuthContext';

const MyPostedJobs = () => {
    const {user} = useContext(AuthContext)
    const [posts, setPosts] = useState([]);
    useEffect(() => {
        fetch(`http://localhost:3000/jobs?email=${user.email}`)
        .then(res => res.json())
        .then(data =>setPosts(data))
    }, [])
    console.log(posts)


    
    return (
        <div>
            <h1>My Post Jobs : {posts.length}</h1>
            <div className='my-3'>
                {
                    posts.map(post => <div>Job Title : {post.title}</div>)
                }
            </div>
        </div>
    );
};

export default MyPostedJobs;