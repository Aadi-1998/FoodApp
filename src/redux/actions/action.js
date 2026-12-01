export const ADD = (item) => {
  return {
    type: "ADD_CART",
    payload: item,
  };
};

// remove item
export const DEL = (id) =>{
  return{
    type:"REMOVE_CART",
    payload: id
  }
}

// remove indivisual item

export const Remove =(item)=>{
  return{
    type:"REMOVE_ONE",
    payload:item
  }
} 