import React from "react";
import{Link}from"react-router-dom";
import{ArrowUpRight,MoveUpRight,Sun}from"lucide-react";
import Lamp from"../Lamp";
import ProductCard from"../components/ProductCard";
import{products}from"../data/products";

export default function Home({add,theme,setTheme,themes}){
 const selected=themes[theme]||themes.amber;
 return <>
  <section className="hero">
   <div className="hero-copy">
    <small className="eyebrow"><span/> OBJETS LUMINEUX · COLLECTION STUDIO</small>
    <h1>La lumière<br/><i>prend forme.</i></h1>
    <p>Des luminaires sculpturaux qui transforment l’espace et font de chaque instant une expérience singulière.</p>
    <div className="hero-links"><Link className="cta" to="/boutique">Découvrir la collection <ArrowUpRight size={16}/></Link><span className="edition">DESIGN · MATIÈRE · LUMIÈRE</span></div>
    <div className="hero-index"><b>01</b><span/> COLLECTION SIGNATURE</div>
   </div>
   <div className="visual theme-visual">
    <div className="visual-top"><span>PERSONNALISATION DU SITE</span><span>THÈME {selected.name.toUpperCase()}</span></div>
    <div className="lamp" aria-hidden="true"><Lamp color={selected.color}/></div>
    <div className="visual-bottom">
     <div><small>MODE D’APPARENCE</small><b>Choisissez la couleur du site</b></div>
     <div className="colors" role="group" aria-label="Choisir le thème du site">
      {Object.entries(themes).map(([key,item])=><button key={key} type="button" className={theme===key?"selected":""} style={{"--swatch":item.color}} onClick={()=>setTheme(key)} aria-label={"Activer le mode "+item.name} aria-pressed={theme===key}/>)}
     </div>
    </div>
   </div>
  </section>
  <div className="ticker"><span>LIGHT IS A FEELING</span><b>✳</b><span>DESIGNED TO BE FELT</span><b>✳</b><span>LIGHT IS A FEELING</span></div>
  <section className="collection home-collection"><div className="section-heading"><div><small className="eyebrow">01 / LA COLLECTION</small><h2>Des pièces de <i>caractère.</i></h2></div><Link className="text-link" to="/boutique">Toute la collection <ArrowUpRight size={16}/></Link></div><div className="products">{products.map(p=><ProductCard key={p.id} product={p} add={add}/>)}</div></section>
  <section className="manifesto"><div className="manifesto-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="manifesto-light"><Sun size={38}/></div><span>FORM FOLLOWS FEELING</span></div><div className="manifesto-copy"><small className="eyebrow">02 / LE STUDIO</small><h2>Créer une ambiance.<br/><i>Pas seulement éclairer.</i></h2><p>LUMORA explore la rencontre entre design contemporain, matières et lumière. Des objets pensés pour vivre avec vous, et donner une autre dimension à vos espaces.</p><Link to="/studio" className="text-link">Découvrir le studio <MoveUpRight size={16}/></Link></div></section>
  <section className="closing"><small className="eyebrow">UNE QUESTION ?</small><h2>La prochaine pièce<br/>commence <i>ici.</i></h2><Link to="/contact" className="cta">Contacter le studio <ArrowUpRight size={16}/></Link></section>
 </>;
}
