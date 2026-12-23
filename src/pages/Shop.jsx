import React from "react";
import ProductCard from "../components/ProductCard";
import {PageIntro} from "../components/SiteLayout";
import {products} from "../data/products";
export default function Shop({add}){return <main className="page-shell"><PageIntro eyebrow="LUMORA / 01 — BOUTIQUE" title={<>La collection <i>signature.</i></>}>Des objets lumineux imaginés pour donner du caractère à vos espaces.</PageIntro><div className="shop-toolbar"><span>{products.length} créations</span><span>COLLECTION STUDIO · 2026</span></div><div className="products shop-grid">{products.map(p=><ProductCard key={p.id} product={p} add={add}/>)}</div></main>}
