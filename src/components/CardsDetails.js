import React, { useEffect } from "react";
import Table from "react-bootstrap/Table";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import{useState} from 'react'
import { DEL,ADD,Remove } from "../redux/actions/action";

const CardsDetails = () => {


  const [data,setData]= useState([]);
  // console.log(data)
const {id}= useParams();
const dispatch = useDispatch();
const history = useNavigate();

// console.log(id);

const getData = useSelector((state)=>state.cartReducer.carts)
console.log(getData)

const compare = ()=>{
  let compareData = getData.filter((e)=>{
    return e.id == id
  });
  setData(compareData);
}
const dlt =(id)=>{
  dispatch(DEL(id))
  history('/')
}

const send = (e)=>{
  dispatch(ADD(e));
}

useEffect(()=>{
  compare();
},[id])


//remove one

const remove =(item)=>{
  dispatch(Remove(item))
}


  return (
    <>
      <div className="container mt-2">
        <h2 className="text-center"> Items  Details Page</h2>

        <section className="container mt-3">
          <div className="iteamsdetails">
           {
            data.map((e, id)=>{
              return(
               
                <>
                 <div  className="items_img">
              <img
                  src={e.imgdata}               
                   alt=""
              />
            </div>
            <div className="details">
              <Table>
                <tr>
                  <td>
                    <p>
                      {" "}
                      <strong>Restaurant</strong>:{e.rname}{" "}
                    </p>
                    <p>
                      {" "}
                      <strong>Price</strong>: {e.price}{" "}
                    </p>
                    <p>
                      {" "}
                      <strong>Dishes</strong> {e.address}
                    </p>
                    <p>
                      {" "}
                      <strong>Total</strong> :{e.price*e.qnty}{" "}
                    </p>
                    <div className="mt-5 d-flex justify-content-between align-items-center" style={{ width:100,cursor:'pointer'}}>
                      <span style={{fontSize:24}} 
                      onClick={e.qnty <= 1 ?()=> dlt(e.id): ()=> remove(e)}>-</span>
                      <span style={{fontSize:22}} >{e.qnty}</span>
                      <span style={{fontSize:24}} onClick={()=> send(e)} >+</span>

                    </div>
                  </td>

                  <td>
                    <p>
                      <strong>Rating :</strong>
                      <span
                        style={{
                          background: "green",
                          color: "#fff",
                          padding: "2px 5px",
                          borderRadius: "5px",
                        }}
                      >
                   {e.rating}
                      </span>
                    </p>

                    <p>
                      <strong>{e.somedata}:</strong>
                      <span> 1175 +order placed from here recently</span>
                    </p>

                    <p>
                      <strong>Remove :</strong>{" "}
                      <span>
                        {" "}
                        <i
                          className="fas fa-trash"
                          onClick={()=>dlt(e.id)}

                          style={{
                            color: "red",
                            fontSize: "20",
                            cursor: "pointer",

                          }}
                        ></i>
                      </span>{" "}
                    </p>
                  </td>
                </tr>
              </Table>
            </div>
                </>
              )
            })
           }

           
          </div>
        </section>
      </div>
    </>
  );
};

export default CardsDetails;
