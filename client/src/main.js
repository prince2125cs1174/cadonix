document.addEventListener('DOMContentLoaded', async () => {
  const res = await fetch('http://localhost:5000/api/products');
  const data = await res.json();
  document.getElementById('app').innerHTML = `
    <h1 class="text-3xl">${data.name}</h1>
  `;
});


// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import {BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom';
// import './index.css';
// import ProductPage from './components/ProductPage';
// import ProductDetails from './components/ProductDetails';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <Router>
//     <div class= "p-20">
//         <Switch>
//             <Route path="/products/:id">
//                 <ProductDetails />
//             </Route>
//             <Route path="/">
//                 <ProductPage />
//             </Route>
//         </Switch>
//     </div>
//   </Router>
// );
