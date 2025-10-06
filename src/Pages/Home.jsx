import { useEffect, useState } from "react";
import PlantCard from "../components/PlantCard";
import { useLoaderData } from "react-router";

const Home = () => {
  // const [plants,setPlants]= useState([]);
  // useEffect(()=>{
  //   fetch('https://openapi.programming-hero.com/api/plants').then(res=>res.json()).then(data=>setPlants(data.plants))

  // },[])

  const {plants} = useLoaderData()
  console.log(plants);

  return (
    <div>
      <div className="grid grid-cols-3 gap-10 mx-[50px]">
        {plants.map((plant) => (
          <PlantCard key={plant.id} plant={plant}></PlantCard>
        ))}
      </div>
    </div>
  );
};

export default Home;
