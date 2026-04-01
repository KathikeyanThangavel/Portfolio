
import './Navbar.css';
import profile from './assets/NIKON.jpg'
import web from './assets/tools.jpg'
import { MdEmail } from 'react-icons/md';
import { MdPhone } from 'react-icons/md';
import React, { useState } from 'react';


function Navbar () {
  
  
  return ( 
    <div >
    <nav className="navbar">
      <h3  className="title">
        Karthik
      </h3>
      <div className="menu" >
        
      </div>
      <ul >
        <li>
          <a href='#section2'>Home</a>
        </li>
        <li>
          <a href='#section3'>About</a>
        </li>
        <li>
          <a href='#section4'>projectlist</a>
        </li>
        <li>
          <a href='#section5'>Contact</a>
        </li>
      </ul>
    </nav>
    <div id='section2'>
      <Home />
    </div>
    <div id='section3'>
     <About />
    </div>
    <div id='section4'>
     <ProjectList />
    </div>
    <div id='section5'>
     <ContactForm />
    </div>
    </div>
   
  );
};

function Home() {
  const text = "Hi,\nI'm Karthikeyan\nI'm a Web developer"

return(
  
  <div id="section2">
      
    <div className="description">
       <p className='text'>{text}</p>

      <div className="img_1">
      <img src={profile} alt="Cute dog wrapped in a blanket" />
      </div>
    </div>
   </div>
)
  
}


function About() {
  const text1 = "About"


  return (
    <div id='section3'>
      <div>
      <p className='content'>{text1}</p>
      </div>
      <div className='about'>
      <div className="tools">
      <img src={web} alt="web tool" />
      </div>
     
      <p className='content2'><b>I'm Karthikeyan.</b> <br/><br/>
          I'm a B.E., Degree holder in Mechanical department.
          I am willing in doing web development</p>
      </div>
      
    </div>
  )
}

function ContactForm() {
  const title = 'Contact'
  const [count, setCount] = useState(0);
   const handleClick = () => {
    setCount(count + 1);
    console.log('Button clicked!');
  };
 

  return (
    <div id = 'section 5'>
      <p className='title1'>{title}</p>
   <div className='ContactForm'>
    
    <a href="mailid">https://mail.google.com/mail/u/0/#inbox</a>
     <div>
      
      <button onClick={handleClick}>
       <p className='mailid'><MdEmail />
   karthikeyanthangavel666@gmail.com</p> 
      </button>
    </div>
    
   <p className='mailid'><MdEmail />
   karthikeyanthangavel666@gmail.com</p>
   <p className='phone'><MdPhone />9042897669</p>
   </div>
   </div>
  )
}

function ProjectList() {
const head = 'List of Projects'
  return (
    <div id = 'section4' >
      <div>
        <p className='head'>{head}</p>
      </div>

   <div className='projectlist'>
    <ul>
      <li>
        <a href ='./assets/quiz.jpg'>  Quiz App</a>
      </li><br/>
      <li>
        Personal Finance Tracker
      </li><br/>
      <li>
        Image Gallery
      </li><br/>
      <li>
        To-Do List App
      </li><br/>
      <li>
        Movie Browser
      </li><br/>
    </ul>
   </div>
   </div>
  )
}

export default Navbar ;
