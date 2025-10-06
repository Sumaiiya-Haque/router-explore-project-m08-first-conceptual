import React from 'react';
import { Link } from 'react-router';

const PlantCard = ({plant}) => {
    const {name,price,image,id,category}=plant
    console.log(plant)
    return (
      <div className="card bg-base-100 max-w-96 shadow-sm p-5">
  <figure className='h-[250px] w-full bg-cover'>
    <img
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <p>Category: {category}</p>
    <p>Price: {price}$</p>
    <div className="card-actions justify-end">
      <Link to={`/plant-details/${id}`} className="btn btn-primary">View Details</Link>
    </div>
  </div>
</div>
    );
};

export default PlantCard;