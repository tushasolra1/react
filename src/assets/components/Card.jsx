import React from 'react'
import App from '../../App.jsx';


const Card = (props) => {
  console.log(props.job_title);
  
  return (
    <div className="card">
      <div className="top">
       <img src={props.logo} alt={props.company} />


        <button>Save</button>
      </div>
      <div className="center">
        <h2>{props.company}</h2>
        <h3>{props.posted}</h3>
        <h1>{props.job_title}</h1>
        <div className="tags">
        <button>{props.employment_type}</button>
        <button>{props.level}</button>
        </div>
      </div>
      <div className="bottom">
        <h1>{props.salary}</h1>
        <h5>{props.location}</h5>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card
