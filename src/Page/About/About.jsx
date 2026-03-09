import React from 'react'
import Section10 from './Section10'
import Section11 from './Section11'
import Section12 from './Section12'
import Section13 from './Section13'
import { Helmet } from 'react-helmet'

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About Us</title>
      </Helmet>
      <Section10 />
      <Section11 />
      <Section12 />
      <Section13 />
    </div>
  )
}

export default About