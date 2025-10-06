import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const PlantDetails = () => {
  // const { id } = useParams();

  // const [plant, setPlant] = useState({});
  // useEffect(() => {
  //   // fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
  //   //   .then((res) => res.json())
  //   //   .then((data) => setPlant(data.plants));

  //   // fetch axios

  //    axios(`https://openapi.programming-hero.com/api/plant/${id}`)
  //     .then(data=> setPlant(data.data.plants));


  // }, [id]);

  const {data} = useLoaderData();
  const { name, description, category, price, image } = data.plants
  return (
    <div className="card bg-base-100 max-w-3xl mx-auto shadow-sm p-5">
      <figure className="h-[250px] w-full bg-cover">
        <img src={image} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <p>Category: {category}</p>
        <p>Price: {price}$</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Add To Cart</button>
        </div>
      </div>
    </div>
  );
};

export default PlantDetails;
