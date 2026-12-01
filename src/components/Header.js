import React,{useEffect} from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Badge from '@mui/material/Badge';
import { NavLink } from 'react-router-dom';
import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
import '../components/Style.css'
import { useDispatch, useSelector } from 'react-redux';
import Table from 'react-bootstrap/esm/Table';
import { DEL } from '../redux/actions/action';
import {useState} from 'react'


const Header = () => {

  const getData =useSelector ((state)=>state.cartReducer.carts)
  console.log(getData)

  const [price, setPrice]= useState(0);
console.log(price)
  const dispatch = useDispatch()

  const del =(id)=>{
    dispatch(DEL(id))
  }


  const total = ()=>{
    let price=0;
    getData.map((elem,key)=>{
      price=elem.price * elem.qnty +price
    });
    setPrice(price)
  };
  useEffect(()=>{
    total()
  },[total])

 

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Navbar bg="dark" variant="dark" style={{height:'60px'}}>
        <Container>
          <NavLink to="#home" className= "text-decoration-none text-light mx-3">Add to Cart</NavLink>
          <Nav className="me-auto">
            <NavLink href="#home" className="text-decoration-none text-light">Home</NavLink>
          </Nav>

          <Badge badgeContent={getData.length} color="primary">
          <i className="fa-solid fa-cart-shopping text-light" style={{fontsize:25,cursor:"pointer"}}
            id="basic-button"
            aria-controls={open ? 'basic-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}></i>
            
    </Badge>
        </Container>

        <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
      >


     {
      getData ? <div className='card_details' style={{width:'24rem',padding:10}} >
   <Table>
 <thead>
  <tr>
    <th></th>
    <th></th>
  </tr>
 </thead>
 <tbody>
  {
    getData.map((e)=>{
      return (
        <>
        <tr>
          <td> <NavLink to={`/cart/${e.id}`}    onClick={handleClose}>
             <img src={e.imgdata}  style={{width:'5rem',height:'5rem'}} alt='' /></NavLink>  </td>
          <td>
            <p>{e.rname}</p>
            <p>Price:{e.price}</p>
           <p>Quantity:{e.qnty}</p> 
           <p style={{color:"red",cursor:"pointer",fontSize:20}} onClick= {()=> del(e.id)}>
            <i className='fas fa-trash smalltrash' ></i></p>
          </td>

          <td className='mt-5' style={{color:"red",cursor:"pointer",fontSize:20}}  onClick= {(cd)=> del(e.id)}>
            <i className='fas fa-trash largetrash'>

            </i>
          </td>
          </tr>
        </>
      )
    })
  }

<p className='text-center'> Total:{price}</p>
 </tbody>

   </Table>
      </div>:

<div className='card_details d-flex justify-content-center align-item-center' style={{width:'24rem',padding:10,position:'relative'}}>
<i className='fas fa-close smallclose ' style={{position:"absolute",top:2,right:20,fontsize:23,cursor:"pointer"}} onClick={handleClose}></i>
 <p style={{fontsize:22}}>

   your cart is Empty
 </p>
 <img src="../cart.gif" alt="" className='emptycart_img' style={{width:"5rem",padding:10}} />
</div>
     }

   
      </Menu>
      </Navbar>
  )
}

export default Header;