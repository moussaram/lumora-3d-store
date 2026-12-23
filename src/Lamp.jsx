import React,{Suspense}from"react";
import{Canvas}from"@react-three/fiber";
import{ContactShadows}from"@react-three/drei";

function Shade({color}){
 return <group position={[0,.65,0]}>
  <mesh rotation={[Math.PI,0,0]}><cylinderGeometry args={[.18,.72,.72,96,1,true]}/><meshStandardMaterial color="#b9b4a8" metalness={.82} roughness={.24} side={2}/></mesh>
  <mesh position={[0,-.34,0]}><torusGeometry args={[.71,.025,12,96]}/><meshStandardMaterial color="#d7c7a4" metalness={.9}/></mesh>
  <mesh position={[0,-.26,0]}><sphereGeometry args={[.19,32,24]}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={3.2} toneMapped={false}/></mesh>
 </group>;
}
function Model({color}){
 return <group>
  <mesh position={[0,-1.2,0]}><cylinderGeometry args={[.64,.72,.16,64]}/><meshStandardMaterial color="#242a29" metalness={.86} roughness={.24}/></mesh>
  <mesh position={[0,-1.1,0]}><torusGeometry args={[.62,.025,12,64]}/><meshStandardMaterial color="#c7b38c" metalness={.9}/></mesh>
  <mesh position={[0,-.18,0]}><cylinderGeometry args={[.045,.055,1.8,32]}/><meshStandardMaterial color="#b8b5ac" metalness={.9} roughness={.2}/></mesh>
  <Shade color={color}/>
  <pointLight position={[0,.3,0]} color={color} intensity={22} distance={5}/>
 </group>;
}
export default function Lamp({color}){
 return <Canvas dpr={[1,1.6]} camera={{position:[3.2,1.35,4.8],fov:36}} gl={{antialias:true,alpha:true}}>
  <color attach="background" args={["#101514"]}/>
  <ambientLight intensity={1.1}/>
  <directionalLight position={[4,5,4]} intensity={2.4}/>
  <directionalLight position={[-4,2,-3]} intensity={1.1} color="#8bb7b0"/>
  <Suspense fallback={null}><Model color={color}/><ContactShadows position={[0,-1.31,0]} opacity={.45} scale={4} blur={2.5}/></Suspense>
 </Canvas>;
}
