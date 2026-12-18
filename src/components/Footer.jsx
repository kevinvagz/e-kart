import { Link } from "react-router-dom"



function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }


  return (
    <>

     <button onClick={scrollToTop} className='back-to-top-btn'>
        <i className="fa-solid fa-angle-up me-2"></i>Back to Top
      </button>

       {/* your existing footer columns stay unchanged */}

      <div className='d-flex justify-content-center align-items-center ekart-footer'
        style={{ height: '260px', width: '100%' }}
      >

        <div className='d-flex justify-content-center align-items-evenly'>

          {/* first divisioon */}
          <div className='overview' style={{ width: '400px' }}>
            <Link style={{ textDecoration: 'none', color: 'white' }} to={'/'}>
              <i className="fa-solid fa-cart-shopping fa-float me-3 text-warning"></i>
              <span style={{ color: 'white', fontWeight: '700' }}>EKART</span>
            </Link>
            <p style={{ color: 'white', textAlign: 'justify' }}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam, quod.</p>
          </div>

          {/* // second sdivison */}
          <div className='links d-flex flex-column ms-8' style={{ color: 'white' }}>
            <h4>LINKS</h4>
            <Link to={'/'} style={{ textDecoration: 'none', color: 'white' }}>
              HOME
            </Link>
            <Link to={'/cart'} style={{ textDecoration: 'none', color: 'white' }}>
              CART
            </Link>
            <Link to={'/wishlist'} style={{ textDecoration: 'none', color: 'white' }}>
              WISH LIST
            </Link>

          </div>

          <div className='links d-flex flex-column ms-8' style={{ color: 'white' }}>
            <h4>GUIDES</h4>
            REACT
            <br />
            REACT BOOTSTRAP
            <br />
            FONT AWESOME
          </div>

          <div className='contact_us ms-8' style={{ color: 'white' }}>
            <h4>CONTACT US</h4>
            <div className='d-flex'>
              <input type="text" name="" placeholder='Enter Your Email' className='form-control' />
              <button className='btn btn-warning ms-3'>SUBSCRIBE</button>
            </div>
            <div className='d-flex justify-content-evenly align-items-center mt-3'>
              <i className="fa-brands fa-instagram fa-2x"></i>
              <i className="fa-brands fa-x-twitter fa-2x"></i>
              <i className="fa-brands fa-reddit fa-2x"></i>
              <i className="fa-brands fa-whatsapp fa-2x"></i>
            </div>
          </div>



        </div>
      </div>

    </>
  )
}

export default Footer