import { IonPage, IonContent } from '@ionic/react';
import Navbar from '../components/Navbar';
import { Container, Button, Carousel } from 'react-bootstrap';

const Home: React.FC = () => {
  return (
    <IonPage>
      <Navbar />
      <IonContent fullscreen className="bg-dark text-light">
        <Container className="text-center py-5">
          <h1 className="fw-bold display-5 mb-3">Welcome to ShopEase</h1>
          <p className="fs-5 mb-5">
            Discover our latest products and amazing deals. Quality items at unbeatable prices.
          </p>

          <Carousel fade controls={false} indicators={true} interval={3000} pause={false} className="mb-4">
            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow-lg"
                src="https://picsum.photos/id/180/1000/400"
                alt="Featured Product 1"
              />
              <Carousel.Caption>
                <h5 className="fw-bold">Shop the Latest Trends</h5>
                <p>Get premium quality at the best prices.</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow-lg"
                src="https://picsum.photos/id/250/1000/400"
                alt="Featured Product 2"
              />
              <Carousel.Caption>
                <h5 className="fw-bold">Everyday Essentials</h5>
                <p>Find everything you need in one place.</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow-lg"
                src="https://picsum.photos/id/1050/1000/400"
                alt="Featured Product 3"
              />
              <Carousel.Caption>
                <h5 className="fw-bold">Exclusive Offers</h5>
                <p>Shop smarter — save more with ShopEase.</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>

          <Button href="/products" variant="primary" size="lg">
            Browse Products
          </Button>
        </Container>
      </IonContent>
    </IonPage>
  );
};

export default Home;
