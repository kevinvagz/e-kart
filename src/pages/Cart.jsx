import { useDispatch, useSelector } from "react-redux"
import { clearCart, removeFromCart } from "../redux/cartSlice"
import { Link, useNavigate } from "react-router-dom"


function Cart() {

  const cartArray = useSelector(state => state.cartItems)
  console.log("cartItems", cartArray)

  const totalAmount = cartArray.reduce((acc, item) => acc + item.price, 0)
  const cartLength = useSelector(state => state.cartItems.length)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const checkout = () => {
    alert("Your Order Successfully Placed !!");
    dispatch(clearCart());
    navigate('/')
  }


  return (
    <>
      <div style={{ marginTop: '80px' }} className='container-fluid p-5 border border-3 rounded' >
        {
          cartArray.length > 0 ?

            <div className='row w-100'>
              <div className='col-md-6 col-lg-6'>
                <table className='table shadow border'>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product</th>
                      <th>Image</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>

                    {
                      cartArray.map(
                        (items, index) =>
                        (
                          <tr key={index} >
                            <td>{index + 1}</td>
                            <td>{items.title}</td>
                            <td><img src={items.image} alt=" " style={{ width: '100px', height: '100px' }} /> </td>
                            <td>{items.price}</td>
                            <td><button className="btn btn-outline-danger" onClick={() => dispatch(removeFromCart(index))} ><i className="fa-solid fa-trash"></i></button></td>

                          </tr>

                        )
                      )
                    }

                  </tbody>

                </table>
              </div>

              <div className='col-md-6 col-lg-6'>
                <div className=" d-flex flex-column align-items-center justify-content-center border rounded p-4">
                  <h4 className="fw-bold text-secondary" >Order Summary</h4>
                  <p>Number of items in Cart : {cartLength} </p>
                  <p>
                    <span className="fw-bold" style={{ fontSize: '25px', color: '#ffffffff' }} > Total Price : &#x20B9; {totalAmount.toFixed(2)} </span>

                  </p>
                  <button className="btn btn-success w-100" onClick={checkout} >Checkout</button>
                </div>
              </div>

            </div>

            :

            <div style={{ minHeight: '40vh' }}>
              <div className='d-flex justify-content-center align-items-center flex-column'>
                <img src="https://assets.streamlinehq.com/image/private/w_800,h_800,ar_1/f_auto/v1/icons/shopping/empty-cart-lb2qls3hc10oh95ysepyyf.png/empty-cart-eudzxdt3f49bo2oyjh77m.png" alt="" style={{ width: '250px', height: '250px' }} />
                <h4 className='text-danger mt-3'>YOUR CART IS EMPTY</h4>

                <Link to={'/'}>
                  <button className='btn btn-success mt-3'>
                    <i className="fa-solid fa-arrow-left me-2"></i>BACK TO HOME</button>
                </Link>

              </div>
            </div>


        }




      </div>

    </>
  )
}

export default Cart
