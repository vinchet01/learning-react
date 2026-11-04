import React from 'react'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HomeCards from './components/HomeCards';
import JobListings from './components/JobListings';
import ViewAllJobs from './components/ViewAllJobs';


const App = () => {
  return (
    <>
    <Navbar/>

    <Hero title='Become a React Dev' 
    subtitle='Find the React job that fits your skill set'
    // passing props(arguments)
    // title='Test Title' 
    // subtitle='This is the subtitle'
    />

    <HomeCards />

    <JobListings/>

    <ViewAllJobs/>
    

    
    
    </>
  )
};


export default App