import React from "react";
import {BrowserRouter,Routes,Route,useLocation} from "react-router-dom";
import {Header,Footer} from "./components/SiteLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import {Studio,Contact,Faq,Shipping,Legal} from "./pages/Info";

const THEMES={
 amber:{color:"#f4c77a",name:"Ambre"},
 jade:{color:"#91cfc2",name:"Jade"},
 rose:{color:"#d99ac8",name:"Rose"},
 ice:{color:"#b8d7f0",name:"Glacier"}
};
function Store(){
 const [cart,setCart]=React.useState(()=>{try{return JSON.parse(localStorage.getItem("lumora-cart")||"[]")}catch{return []}});
 const [theme,setTheme]=React.useState(()=>localStorage.getItem("lumora-theme")||"amber");
 React.useEffect(()=>{localStorage.setItem("lumora-cart",JSON.stringify(cart))},[cart]);
 React.useEffect(()=>{
  const selected=THEMES[theme]||THEMES.amber;
  document.documentElement.style.setProperty("--gold",selected.color);
  document.documentElement.style.setProperty("--theme-glow",selected.color+"22");
  document.documentElement.dataset.theme=theme;
  localStorage.setItem("lumora-theme",theme);
 },[theme]);
 const add=p=>setCart(old=>old.some(x=>x.id===p.id)?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]);
 const change=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));
 const remove=id=>setCart(old=>old.filter(x=>x.id!==id));
 const location=useLocation();
 React.useEffect(()=>{window.scrollTo({top:0,behavior:"instant"})},[location.pathname]);
 return <><Header count={cart.reduce((s,x)=>s+x.qty,0)}/><Routes>
  <Route path="/" element={<Home add={add} theme={theme} setTheme={setTheme} themes={THEMES}/>}/>
  <Route path="/boutique" element={<Shop add={add}/>}/>
  <Route path="/produit/:slug" element={<Product add={add}/>}/>
  <Route path="/panier" element={<Cart cart={cart} change={change} remove={remove}/>}/>
  <Route path="/commande" element={<Checkout cart={cart}/>}/>
  <Route path="/studio" element={<Studio/>}/>
  <Route path="/contact" element={<Contact/>}/>
  <Route path="/faq" element={<Faq/>}/>
  <Route path="/livraison-retours" element={<Shipping/>}/>
  <Route path="/confidentialite" element={<Legal privacy/>}/>
  <Route path="/conditions" element={<Legal/>}/>
  <Route path="*" element={<main className="page-shell not-found"><small className="eyebrow">ERREUR 404</small><h1>Cette page n'existe pas.</h1><a className="cta" href="/">Retour à l'accueil ↗</a></main>}/>
 </Routes><Footer/></>;
}
export default function App(){return <BrowserRouter><Store/></BrowserRouter>}
