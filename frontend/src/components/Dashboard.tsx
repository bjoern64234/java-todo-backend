import "./Dashboard.css"
import {useEffect} from "react";
import axios from "axios";

export default function Dashboard(){

  useEffect(() => {
    axios.get("/api/todo")
      .then(res => console.log(res))
      .catch(err => console.log(err));
  }, [])

  return (
    <main>
      <h1>DASHBOARD</h1>
    </main>
  )
}