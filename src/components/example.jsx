import Carousel from 'react-bootstrap/Carousel';
import image1 from './images/image.jpg'
import image2 from './images/pic.jpg'
import image3 from './images/pic1.jpg'


function UncontrolledExample() {

  return (

    <Carousel>
      <Carousel.Item>
        <img src={image1} alt="" style={{ width: "100%", height: "800px", objectFit: "cover" }}  />       
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={image2} alt="" style={{ width: "100%", height: "800px", objectFit: "cover" }}  />    
        <Carousel.Caption>
            <h3>Second slide label</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img src={image3} alt=""  style={{ width: "100%", height: "800px", objectFit: "cover" }} />
        <Carousel.Caption>
            <h3>Third slide label</h3>
            <p>
                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
            </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>

  );
  
}

export default UncontrolledExample;