// Panorama piksel dari bentuk sederhana. Seed tetap menjaga posisi saat tema berganti.
function gambarLanskap(malam) {
  const ctx = document.getElementById("panorama").getContext("2d");
  const palet = (siang, gelap) => (malam ? gelap : siang).split(" ").map(c => "#" + c);
  const [langit, ufuk, awan, bayang, terang, kilau, gunung, jauh, tengah, dekat, cemara, gelap, air, riak, daun, pucuk, rumput, kayu, tepi, batu, lampu] = palet(
    "76c6cd fde6b2 fff6d9 ffdfa6 ffc052 fff6c5 86b6b1 579891 327974 205954 103f3b 092f32 55ada5 92d6ba 34845b 81b755 d8d85c 995632 e79c4d 346264 ffbd45",
    "11213c 9678a0 9c95bb 6e74a1 fff8ce eee7ff 656c96 444f7a 2b4264 1b314e 112741 09192d 274965 57729a 1b5057 317172 69aaa1 553e49 997066 354263 ffce66"
  );
  let seed = 49;
  const acakInt = n => {
    seed = seed * 16807 % 2147483647;
    return Math.floor(seed / 2147483647 * n);
  };
  function rect(x,y,w,h,c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  }
  function lingkaran(x,y,r,c) {
    for (let i=-r;i<=r;i++) {
      const a = Math.round(Math.sqrt(r*r-i*i));
      rect(x-a,y+i,2*a+1,1,c);
    }
  }
  const gradasi = ctx.createLinearGradient(0,0,0,108);
  gradasi.addColorStop(0,langit);
  gradasi.addColorStop(1,ufuk);
  rect(0,0,320,210,gradasi);
  for (let i=0;i<85;i++) {
    const x=acakInt(320), y=acakInt(77);
    if (malam) {
      rect(x,y,1,1,kilau);
      if (i%12===0) {rect(x-1,y,3,1,kilau);rect(x,y-1,1,3,kilau);}
    }
  }
  lingkaran(194,53,22,terang);
  if (malam) {lingkaran(186,46,3,bayang);lingkaran(193,41,2,bayang);lingkaran(203,59,4,bayang);}
  function awanPiksel(x,y,n) {
    for (let i=0;i<n;i++) {
      const h=2+acakInt(6)+Math.round(10*Math.sin(i*Math.PI/n));
      const a=x+i*6;
      for(let j=0;j<h;j+=2) {
        rect(a-3+Math.floor(j/4),y-j,15-Math.floor(j/2),2,j<5?bayang:awan);
      }
      rect(a-acakInt(12),y+2+acakInt(3)*2,acakInt(18)+3,1,awan);
    }
    rect(x-18,y,6*n+36,2,awan);
  }
  awanPiksel(-12,36,14);awanPiksel(69,61,6);awanPiksel(255,32,13);awanPiksel(222,67,15);
  for (const [x,y] of [[99,30],[113,38],[121,24],[132,31],[88,40]]) {
    rect(x,y,2,1,gelap);rect(x+2,y+1,2,1,gelap);rect(x+4,y,2,1,gelap);
  }
  // Lapisan pegunungan dan pantulan cahaya di danau.
  function bukit(titik,c,detail) {
    let acak=0;
    for(let i=1;i<titik.length;i++) {
      const [x0,y0]=titik[i-1], [x1,y1]=titik[i];
      for(let x=x0;x<x1;x++) {
        acak=Math.max(-3,Math.min(3,acak+acakInt(3)-1));
        const y=Math.round(y0+(y1-y0)*(x-x0)/(x1-x0))+acak;
        rect(x,y,1,120-y,c);
        if(detail && y<65) rect(x,y,1,Math.max(0,(65-y)*.55+acakInt(5)),awan);
        if(!detail) rect(x,y-acakInt(5),1,5,c);
      }
    }
  }
  bukit([[0,82],[52,64],[79,77],[126,43],[132,50],[140,48],[174,77],[185,72],[206,86],[249,58],[320,90]],gunung,true);
  bukit([[0,72],[31,59],[89,86],[111,75],[165,96],[205,84],[213,87],[292,55],[320,42]],jauh);
  bukit([[0,66],[71,84],[124,94],[174,110],[225,93],[245,98],[320,63]],tengah);
  rect(0,112,320,98,air);
  rect(0,112,320,3,riak);
  for(let i=0;i<550;i++) {
    const y=115+acakInt(83),x=acakInt(320);
    rect(x,y,2+acakInt(13),1,[riak,air,tengah,riak][acakInt(4)]);
  }
  for(let i=0;i<90;i++) {
    const y=112+acakInt(60), w=6+(y-112)*.5;
    rect(194-w+acakInt(w*2),y,2+acakInt(11),1,i%3?kilau:terang);
  }
  function pinus(x,y,h,c,highlight) {
    const b=Math.max(1,Math.floor(h/28));
    rect(x-b/2,y-h,b,h,c);
    for(let j=3;j<h*.91;j+=2) {
      const lebar=Math.round((j*.21+1)*(.54+(j%Math.ceil(h/7))/Math.ceil(h/7)*.55));
      rect(x-lebar,y-h+j,lebar*2+1,2,c);
      for(let d=-1;d<=1;d+=2) {
        const l=acakInt(1+lebar*.6);
        rect(x+d*lebar-l/2,y-h+j+2,l+1,1+acakInt(3),c);
        if(highlight && acakInt(3)===1) rect(x+d*lebar,y-h+j,1+acakInt(3),1,highlight);
      }
    }
  }
  for(let i=0;i<2;i++) {
    const n=i?95:125;
    for(let j=0;j<n;j++) {
      const x=i?319-j:j, y=112+Math.floor((n-j)*.11);
      rect(x,108,1,y-107,dekat);
      rect(x,y+2,1,acakInt(6),tengah);
      if(j%3===0)pinus(x,y-2,(n-j)*.23+acakInt(12)+3,dekat);
    }
  }
  for (const [x,y,h] of [[23,150,118],[53,143,77],[73,151,61],[308,154,131],[288,138,85],[271,147,66],[256,141,44],[1,162,154]]) pinus(x,y,h,cemara,dekat);
  for (const [x,y,h] of [[-2,183,193],[32,177,106],[305,178,123],[322,174,185],[277,169,62]]) pinus(x,y,h,gelap,cemara);
  // Tepi danau, rerumputan, dan bunga kecil.
  for(let x=0;x<320;x++) {
    const y=191-Math.floor(55*Math.pow(Math.abs(x-160)/160,2))+acakInt(5);
    rect(x,y,1,210-y,gelap);
    for(let j=0;j<13;j++) {
      const a=x+acakInt(12), b=y+acakInt(44);
      const c=[daun,cemara,gelap,pucuk][acakInt(4)];
      rect(a,b,1+acakInt(5),1+acakInt(4),c);
      if(acakInt(7)===0)rect(a,b-2,1,3,c);
      if(acakInt(30)===0)rect(a,b-3,2,2,acakInt(2)?rumput:lampu);
    }
  }
  // Dermaga kayu.
  for(let i=0;i<8;i++) {
    const x=124-i*4,y=158+i*7;
    rect(x,y,84+i*8,7,gelap);
    rect(x,y,84+i*8,5,kayu);
    rect(x,y,84+i*8,1,tepi);
    for(let j=0;j<10;j++)rect(x+acakInt(76+i*8),y+acakInt(4)+1,acakInt(10),1,acakInt(2)?gelap:tepi);
  }
  for(const x of [119,204]) {rect(x,148,10,24,gelap);rect(x+2,149,5,21,kayu);rect(x,148,10,3,tepi);}
  // Mahasiswa dengan ransel dan laptop, menghadap danau.
  rect(143,169,43,5,gelap);
  rect(159,147,24,16,gelap);rect(161,149,20,12,batu);
  rect(162,151,11,1,rumput);rect(166,154,12,1,kilau);rect(164,157,8,1,awan);
  rect(146,144,17,25,gelap);rect(143,149,23,17,gelap);
  rect(141,155,27,12,gelap);rect(145,148,18,15,tepi);
  rect(143,155,23,10,kayu);rect(143,151,4,10,lampu);rect(162,152,3,8,lampu);
  rect(147,145,14,7,lampu);rect(148,150,11,3,kayu);
  rect(148,131,15,15,gelap);rect(146,134,18,9,gelap);
  rect(151,129,9,3,gelap);rect(145,133,6,2,gelap);rect(162,138,3,5,tepi);
  rect(148,134,9,1,batu);rect(152,133,7,1,batu);
  rect(131,157,11,15,gelap);rect(129,161,14,10,gelap);
  rect(131,161,9,9,batu);rect(132,164,7,1,gelap);
  rect(186,163,7,7,gelap);rect(186,163,6,5,kilau);rect(192,164,2,3,kilau);
  rect(188,158,1,3,kilau);rect(189,156,1,2,kilau);
}
