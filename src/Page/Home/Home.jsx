import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'
import Section3 from './Section3'
import Section4 from './Section4'
import Section5 from './Section5'
import Section13 from '../About/Section13'
import { Helmet } from 'react-helmet'
import Section6 from './Section6'
import Section7 from './Section7'



const Home = () => {
  return (
    <div>
      <Helmet>
       <title> Home Page</title>
      </Helmet>
      <Section1 />
      <Section2 />
      <Section3/>
      <Section4/>
      <Section5/>
      <Section6/>
      <Section7/>


      <Section13/>
    </div>
  )
}

export default Home