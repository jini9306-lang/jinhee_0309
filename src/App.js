import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./views/HomeView";
import Sub1 from "./views/Sub1";
import { useEffect } from "react";
import link from "./views/link";


function App() {

  useEffect(()=>{
    link();
  },[])
  // useEffect : 컴포넌트가 렌저링 된 후 해야 할 일을 작성하는 것

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView /> } />  
        <Route path="/sub1" element={<Sub1 />} />     
      </Routes>
    </BrowserRouter>
  );
}

export default App;
