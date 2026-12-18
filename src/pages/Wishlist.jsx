import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row } from 'react-bootstrap';
//
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { removeItemFromWishList } from '../redux/wishlistSlice';
import { addToCart } from '../redux/cartSlice';




function Wishlist() {

  const dispatch = useDispatch()
  const wishlistArray = useSelector((state) => state.wishListItems);
  console.log("wishlist items", wishlistArray);

  const handleWishlist = (data) => {

    dispatch(addToCart(data))
    dispatch(removeItemFromWishList(data.id))
  }


  return (
    <>

      <Row className='m-5'>
        {
          wishlistArray.length > 0 ?
            wishlistArray.map

              (item => (

               <Col className='mb-3' xs="auto">

                  <Card style={{ width: '18rem' }} className='p-3'>
                    <Card.Img variant="top" src={item.image} height={'200px'} />

                    <Card.Body>

                      <Card.Title>{item.title.slice(0, 15)}...</Card.Title>

                      <Card.Text as="div">
                        {item.description.slice(0, 50)}...
                        <p className='fw-bolder'> Price: &#x20B9; {item.price}</p>
                      </Card.Text>

                      <div className='d-flex align-items-center justify-content-between'>
                        <Button variant="outline-danger" onClick={() => dispatch(removeItemFromWishList(item.id))} ><i className="fa-solid fa-trash"></i></Button>
                        <Button variant="outline-success" onClick={() => handleWishlist(item)} ><i className="fa-solid fa-cart-shopping"></i></Button>
                      </div>

                    </Card.Body>
                  </Card>

                </Col>
              ))

            :

            <div style={{ height: '70vh' }}>
              <div className='d-flex justify-content-center align-items-center flex-column'>
                <img src="https://notecnexus.in/uploads/empty_wishlist.png" alt="" />


                <Link to={'/'}>
                  <button className='btn btn-success mt-3'>
                    <i className="fa-solid fa-arrow-left me-2"></i>BACK TO HOME
                  </button>
                </Link>

              </div>
            </div>
        }

      </Row>


    </>
  )
}

export default Wishlist

