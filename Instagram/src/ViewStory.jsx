import React, { useEffect, useState } from 'react';
import { Link, useParams,useNavigate, Navigate } from 'react-router-dom';

function ViewStory() {
  const { id,tot } = useParams();

  const [story, setStory] = useState(null);

  const navigate=useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
      .then((data) => data.json())
      .then((data) => setStory(data))
      .catch((err) => console.log(err));
  }, [id]);

  if(id>tot||id<=0){
    navigate('/');
  }

  console.log(story);

  return (
    
    <div>
      {story ? (
        <div className="d-flex justify-content-center align-items-center ">
            <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i className="bi bi-arrow-down-left-circle-fill"></i></Link>
          <img className="story-view-image" src={story.image} alt="story" style={{width:"400px",height:"100vh",objectFit:"cover"}} />
          <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i className="bi bi-arrow-down-right-circle-fill"></i></Link>
        </div>
      ) : (
        <div>Loading</div>
      )}
    </div>
  );
}

export default ViewStory;