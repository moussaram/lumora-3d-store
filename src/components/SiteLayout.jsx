import React from "react";
import {Link,NavLink} from "react-router-dom";
import {ShoppingBag,Menu,X,Instagram} from "lucide-react";
export function Header({count}) {
 const [open,setOpen]=React.useState(false);
 return <header className="site-header"><Link className="logo" to="/">LUMORA<sup>®</sup></Link><nav className={open?"site-nav nav-open":"site-nav"}><NavLink to="/boutique" onClick={()=>setOpen(false)}>Boutique</NavLink><NavLink to="/studio" onClick={()=>setOpen(false)}>Le studio</NavLink><NavLink to="/journal" onClick={()=>setOpen(false)}>Journal</NavLink><NavLink to="/contact" onClick={()=>setOpen(false)}>Contact</NavLink></nav><div className="header-actions"><Link className="bag-link" to="/panier"><ShoppingBag size={17}/> Panier ({count})</Link><button className="menu-toggle" onClick={()=>setOpen(v=>!v)} aria-label="Ouvrir le menu">{open?<X/>:<Menu/>}</button></div></header>
}
export function Footer(){return <footer className="site-footer"><Link className="logo" to="/">LUMORA<sup>®</sup></Link><div><b>Explorer</b><Link to="/boutique">La collection</Link><Link to="/studio">Le studio</Link><Link to="/journal">Journal</Link></div><div><b>Service client</b><Link to="/contact">Contact</Link><Link to="/livraison-retours">Livraison & retours</Link><Link to="/faq">FAQ</Link></div><div><b>Informations</b><Link to="/confidentialite">Confidentialité</Link><Link to="/conditions">Conditions générales</Link></div><small>© 2026 LUMORA STUDIO · CONCEPT STORE</small><a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15}/> INSTAGRAM</a></footer>}
export function PageIntro({eyebrow,title,children}){return <div className="page-intro"><small className="eyebrow">{eyebrow}</small><h1>{title}</h1>{children&&<p>{children}</p>}</div>}
