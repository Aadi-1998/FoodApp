import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useDispatch } from "react-redux";
import Cardsdata from "../components/CardsData";
import "./Style.css";
import { ADD } from "../redux/actions/action";

const Cards = () => {
  const [data, setData] = useState(Cardsdata);
 const dispatch = useDispatch();
 const send =(e) => {
  // //console.log (e)
  dispatch(ADD(e))


 }

  console.log(data);
  return (
    <div className="container">
      <h2 className="text-center">Add to Cart Project</h2>
      <div className="row d-flex justify-content-center align-text-center">
        {data.map((element, id) => {
          return (
            <Card
              style={{ width: "22rem ", border: "none" }}
              className="mx-2 mt-4 card_style"
            >
              <Card.Img
                variant="top"
                src={element.imgdata}
                style={{ height: "16rem" }}
                className="mt-3"
              />
              <Card.Body>
                <Card.Title>{element.rname}</Card.Title>
                <Card.Text>Price: ₹ {element.price}</Card.Text>
                <div className="button-div d-flex justify-content-center">
                  <Button  onClick={()=> send(element)} variant="primary" className="col-lg-12">
                    Add to Cart
                  </Button>
                </div>
              </Card.Body>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Cards;
