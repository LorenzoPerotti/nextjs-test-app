import React from "react";
import LeButton from "./components/LeButton";

function LeTitle() {
  return(<h1>BUBU</h1>);
};

export default function Home(){
  return (
    <div>
      <LeTitle/>
      <LeButton value={"Ciao"} color={'red'} padding={8}/>
    </div>
  );
}