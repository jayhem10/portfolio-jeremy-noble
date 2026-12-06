import fs from 'node:fs'
import sharp from 'sharp'

const {sin,cos,PI,exp,min,max}=Math
const N=1200
let seed=1694
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const noise=()=>rand()+rand()+rand()-1.5
const points=[]
for(let i=0;i<32000;i++){
  const r=rand()**.68
  const arm=Math.floor(rand()*6)
  const loose=rand()<.24
  const theta=arm*PI/3 + 4.4*r + noise()*(loose?1.9:.155) + .19*sin(14*r+arm)
  const width=loose?150:26
  const a=theta+.15*sin(arm*2+9*r)
  const u=r*520*cos(a)+width*noise()
  const v=r*365*sin(a)+width*noise()+50*sin(7*r+arm)
  const x=600+u*.85+v*.51
  const y=600-u*.51+v*.85
  if(x<0||x>N||y<0||y>N)continue
  const v0=rand()
  const light=min(1,(.18+v0*.6+(1-r)**5*.46)*(loose?.69:1))
  const z=sin(a)*34+noise()*44
  const tint=.5+.47*sin(arm+4*r)
  points.push([x,y,z,light,.95+rand()*1.28+v0**8*1.15,tint])
  if(rand()<.004){
    points.push([x,y,z,1,4+rand()*3,.21],[x,y,z,.25,8+rand()*7,tint])
  }
}
const buffer=Buffer.alloc(points.length*8)
for(const [i,[x,y,z,v,r,c]] of points.entries()){
  buffer.writeUInt16LE(Math.round(x*65535/N),i*8)
  buffer.writeUInt16LE(Math.round(y*65535/N),i*8+2)
  buffer[i*8+4]=min(255,max(0,Math.round(z*1.6+90)))
  buffer[i*8+5]=Math.round(v*255)
  buffer[i*8+6]=min(255,Math.round(r*7))
  buffer[i*8+7]=Math.round(c*255)
}
// Match the additive point sprites for the static rendition.
const field=new Float32Array(N*N*3)
for(const [x,y,,v,r,t] of points){
  const amp=v*v*.94
  const red=v*(.19+t*.38+amp*.66),green=v*(.55-t*.21+amp*.66),blue=v*(1.20+amp*.21)
  for(let j=max(0,Math.floor(y-r));j<=min(N-1,y+r);j++){
    for(let i=max(0,Math.floor(x-r));i<=min(N-1,x+r);i++){
      const dist=((x-i)**2+(y-j)**2)/(r*r)
      const falloff=exp(-dist*2.95)
      const idx=(j*N+i)*3
      field[idx]+=red*falloff
      field[idx+1]+=green*falloff
      field[idx+2]+=blue*falloff
    }
  }
}
const pixels=Buffer.alloc(N*N*4)
for(let p=0;p<N*N;p++){
  const alpha=min(1,max(field[p*3],field[p*3+1],field[p*3+2]))
  if(!alpha)continue
  for(let c=0;c<3;c++)pixels[p*4+c]=min(255,Math.round(255*field[p*3+c]/alpha))
  pixels[p*4+3]=Math.round(255*alpha)
}
const raster=sharp(pixels,{raw:{width:N,height:N,channels:4}})

fs.writeFileSync('public/media/nebula-2.bin',buffer)
await raster.flatten({background:'#000'}).webp({quality:86}).toFile('src/assets/media/nebula.webp')
