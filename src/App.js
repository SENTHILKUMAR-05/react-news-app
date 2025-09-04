import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavBar from './components/NavBar';
import News from './components/News';
import { useState } from 'react';

function App() {

  const [categories,setcategories] =useState('general');
  return (
    <>
    
    
    <NavBar setcategories={setcategories}/>
    <News  categories={categories}/>

    </>
  );
}

export default App;
