import React from 'react';
import Navigation from './Navigation';

const Page1 = () => {
  return (
    <div id="page1">
      <Navigation />
      <div id="elems">
        <div id="elem1">
          <div id="image-div">
            <img 
              src="https://uploads-ssl.webflow.com/5f9085a4041dd5427c5ac8ae/615d9672cc65f12c9ab25f21_thumbnail-small.jpeg"
              alt="AVRO KO"
            />
          </div>
          <h4>AVRO | KO <span>NEW</span></h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, odio saepe rerum dolorem necessitatibus nam id exercitationem nobis nisi optio?</p>
        </div>
        <div id="elem2">
          <h2>All Work!</h2>
          <h3>A Featured selection <br />the latest work- <br />of the last years.</h3>
          <h6>Tip! Drag sideways to navigate</h6>
        </div>
        <div id="elem3">
          <div id="image-div">
            <img 
              src="https://uploads-ssl.webflow.com/5f9085a4041dd5427c5ac8ae/645b5439577bd35377de8c43_thumbnail-small.webp"
              alt="The roger hub"
            />
          </div>
          <h4>The roger hub <span>NEW</span></h4>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias, odio saepe rerum dolorem necessitatibus nam id exercitationem nobis nisi optio?</p>
        </div>
      </div>
      <h1>MIRANDA</h1>
    </div>
  );
};

export default Page1;