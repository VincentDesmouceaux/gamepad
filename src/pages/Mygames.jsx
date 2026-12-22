import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import axios from 'axios';
import {API_URL} from '../config/api';
export default function Mygames({token}) {
 const [ids,setIds]=useState([]), [message,setMessage]=useState('');
 useEffect(()=>{let active=true;setIds([]);setMessage('');if(token) axios.get(`${API_URL}/mygames`,{headers:{Authorization:`Bearer ${token}`}}).then(r=>{if(active)setIds(r.data.results);}).catch(()=>{if(active)setMessage('Unable to load favorites. Please log in again.');});return()=>{active=false;};},[token]);
 if(!token)return <p><Link to="/login">Log in to view favorites</Link></p>;
 return <main className="centermax"><h1>My games</h1><p role="status">{message}</p>{ids.map(id=><div key={id}><Link to={`/gamedetails/${id}`}>Game #{id}</Link> <button onClick={async()=>{try{await axios.delete(`${API_URL}/mygames/${id}`,{headers:{Authorization:`Bearer ${token}`}});setIds(old=>old.filter(x=>x!==id));}catch{setMessage('Unable to remove favorite.');}}}>Remove</button></div>)}</main>;
}
