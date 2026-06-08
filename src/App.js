import logo from './logo.svg';
import './App.css';
import {useState} from 'react';

function App()
{
 const [peliculas, setPeliculas] = useState([]);
 const [nombre,setNombre] = useState("");
 const [editarId,setEditarId] = useState(null);


const agregarPelicula = ()=>
{
  if(nombre.trim()==" ") return;
  const nuevaPeliculas =
  {    id: Date.now(),
    nombre: nombre
  };
  setPeliculas([peliculas, nuevaPeliculas]);
  setNombre("");
};

const eliminarPelicula = (id)=>
{
  setPeliculas(
    peliculas.filter(peliculas=> peliculas.id !== id)
  )
};

const seleccionarEditar = (pelicula)=>
{
  setNombre(pelicula.nombre);
  setEditarId(pelicula.id);
};

const actualizarPelicula = ()=>
{
  const nuevaPeliculas = peliculas.map(pelicula => pelicula.id === editarId ?
    {pelicula, nombre} : pelicula);
  setPeliculas(nuevaPeliculas);
  setEditarId(null);
  setNombre("");
};

return (
  <div style={{padding: "20px"}}>

    <h1>CRUD PELICULAS</h1>
    <input type="text" placeholder="Nombre de la película" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)}/>
      <input />
    {editarId ? (
      <button onClick={actualizarPelicula}>Actualizar</button>):
      (<button onClick={agregarPelicula}>Agregar</button>)}
    <ul>
      {peliculas.map(pelicula => (
        <li key={peliculas.id}>
          {peliculas.nombre}
          <button onClick={() => seleccionarEditar(peliculas)}>Editar</button>
          <button onClick={() => eliminarPelicula(peliculas.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  </div>
)

}
export default App;
