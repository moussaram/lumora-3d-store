import React from "react";
import {Link} from "react-router-dom";
import {Plus,ArrowUpRight} from "lucide-react";
import {money} from "../data/products";
export default function ProductCard({product,add}){return <article className="catalog-card"><Link to={"/produit/"+product.id} className={"catalog-art "+product.tone}><span className="product-tag">{product.tag}</span><div className="mini-lamp"><span className="mini-shade"/><span className="mini-stem"/><span className="mini-base"/></div><span className="art-caption">LUMORA OBJECTS / 2026</span><span className="art-open"><ArrowUpRight size={17}/></span></Link><div className="product-info"><div><Link to={"/produit/"+product.id}><h3>{product.name}</h3></Link><p>{product.category}</p></div><strong>{money(product.price)}</strong></div><p className="product-desc">{product.description}</p><button className="add" onClick={()=>add(product)}>Ajouter au panier <Plus size={16}/></button></article>}
