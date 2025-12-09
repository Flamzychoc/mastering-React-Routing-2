import React from 'react'
import { useLoaderData } from 'react-router-dom'

const JobDetails = () => {
    const JobDetails = useLoaderData()
  return (
    <div className='jobDetails'>
     <p><b>Job Title: </b>{JobDetails.title}</p>
     <p><b>Job Salary: </b>{JobDetails.salary}</p>
     <p><b>Job location: </b>{JobDetails.location}</p>
     <p><b>Job Description: </b>Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae non odit aperiam libero esse neque aliquam consectetur debitis porro consequuntur maiores, tenetur possimus consequatur ab doloribus, ducimus reprehenderit iusto. Fugit.</p>
     <button>Apply now</button>
    </div>
  )
}

export default JobDetails

export const JobDetailsLoader = async ({params}) => {
    const {id} = params;
    const res = await fetch("http://localhost:5000/jobs/" + id)
    if(!res.ok){
      throw Error("Could not find job details");
      
    }
    return res.json();
}