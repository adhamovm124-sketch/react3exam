import React from 'react'
import "./Section5.css"

const Section5 = () => {
  return (
    <div className='sec5main'>
        <section className='sec5'>
        <div className="sec5text">
            <h2>Categories</h2>
            <h1>Enhance Your <br /> Music Experience</h1>
            <div className='roundcardwr'>
                <div className="roundcard">
                    <h3>23</h3>
                    <h4>Hours</h4>
                </div>
                <div className="roundcard">
                    <h3>05</h3>
                    <h4>Days</h4>
                </div>
                <div className="roundcard">
                    <h3>59</h3>
                    <h4>Minutes</h4>
                </div>
                <div className="roundcard">
                    <h3>35</h3>
                    <h4>Seconds</h4>
                </div>
            </div>
            <button className='homebuy'>Buy Now!</button>
        </div>
    </section>
    </div>
  )
}

export default Section5