import { useEffect, useState } from "react";
import "./Flags.css"

function Flags(){
    const[flags,setFlags] = useState([]);
    const[search,setSearch] = useState("");
    const[loading,setLoading] = useState(true)

    useEffect(()=>{
        fetch("https://restcountries.com/v3.1/all?fields=name,flags")
        .then((response)=> response.json())
        .then((data)=> {
            setFlags(data); 
            setLoading(false)})
        .catch((err)=> console.log("Error :" ,err))
    },[])
    const filteredFlags = flags.filter((c)=>
    c.name.common.toLowerCase().includes(search.toLowerCase()))
    if (loading) <h2>Loading...</h2>
    return(
        <div className="flags">
            <h1>Flags of Countries</h1>
            <input type="text" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search Flags"/>
            {filteredFlags.length === 0 ? (
                <p>Not Found...</p>
            ):(
               <div className="flags-grid">
                  {filteredFlags.map((c)=>(
                    <div key={c.name.common} className="flag-card">
                        <img src={c.flags.svg} width={200} />
                        <h2>{c.name.common}</h2>
                    </div>
                  ))}
               </div>  
            )}
        </div>
    )
}
export default Flags;