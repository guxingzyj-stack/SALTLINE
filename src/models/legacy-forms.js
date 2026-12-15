function TE(rc8Bare=false){
  if(!rc8Bare&&_TECache)return _TECache;
  let n=[1,1,1],e=[1.16,1.05,.98],t=[.86,.93,1.04],i=[.8,.8,.84],s=[.94,.92,.88],o=[1.25,1.2,1.15],r=[1,1,1],a=[2.6,2.6,2.7],l=[11,11,11.4],c=[.3,.3,.31],u=[1,1,1],f=[.03,.03,.031],h=[.016,.016,.017],p={
    wear:.8
  },d={
    wear:1,zone:.5
  },m={
    wear:.5,ao:.28
  },x={
    wear:.55
  },v={
    wear:.9
  },y={
    bare:.45,wear:1.2
  },b={
    wear:.8
  },g={
    wear:0,ao:.75
  },E={
    wear:0
  },M=[],_=[],T=[],w=[],S=[],R=[],z=[],I=.0176,L=.0163,U=.0012,k=(V,ne,ye,Te,Re=.0022)=>Su(V,ne,ye,Te,Re,2),C=(V,ne,ye,Te,Re,Ue,Ve,ze)=>{
    let Ge=Math.min(V*.25,(ye-ne)*.25);
    return h0([[0,ne],[V-Ge,ne],[V,ne+Ge],[V,ye-Ge],[V-Ge,ye],[0,ye]],Ve,Ue,{
      ...ze,ox:Te,oy:Re
    })
  },A=(V,ne,ye,Te,Re,Ue,Ve,ze)=>{
    let Ge=C(V,-ne/2,ne/2,0,0,Ue,Ve,ze);
    return Ge.rotateX(Math.PI/2),Ge.translate(ye,Te,-Re),Ge
  },F=b0([[-.1,-.02],[.1,-.02],[.1,.0245],[-.1,.0245]],8e-4,1),H=c5(.032,.007,.112,.0075,4),N=Su(-.012,-.01,.06,.012,.003,2);
  M.push(Q0(F,0,I-U+1e-4,5e-4,n,{
    ...m,holes:[N]
  })),M.push(Q0(F,-(I-U+1e-4),0,5e-4,n,{
    ...m,holes:[H]
  })),M.push(Q0(F,-I,-(I-U),45e-5,n,{
    ...x,holes:[H,k(-.094,-.015,-.033,.017),k(-.0225,-.0155,.093,-8e-4)]
  })),M.push(Q0(F,I-U,I,45e-5,n,{
    ...x,holes:[N,k(.0675,-.015,.094,.017),k(-.094,-.0155,-.04,-.004)]
  }));
  {
    let V=I+4e-4,ne=(ye,Te,Re)=>b0([[-V,.0226],[V,.0226],[V,Re],[Te,ye],[-Te,ye],[-V,Re]],7e-4,1);
    M.push(Eu([kn(ne(.0252,.015,.024),-.1004),kn(ne(.0335,.011,.0262),-.0885),kn(ne(.0335,.011,.0262),.0935),kn(ne(.0276,.0142,.025),.1004)],n,p))
  }
  _.push(Mt(.0034,.036,.19,4e-4,-.0116,.006,0,c,g)),_.push(Mt(.0034,.012,.19,4e-4,.0125,.022,0,c,g)),_.push(Mt(.0034,.008,.19,4e-4,.0125,-.014,0,c,g)),_.push(Mt(.02,.001,.196,2e-4,0,-.0203,0,c,g)),_.push(h0([[0,.058],[.0118,.058],[.0118,.099],[0,.099]],16,[.8,.8,.82],E)),M.push(Q0(b0([[-.04,-.008],[-.0165,-.011],[-.0145,.013],[-.034,.016]],.002,2),I-.001,I+.0052,.0022,n,{
    ...d,bs:2
  })),M.push(h0([[0,-.086],[.0058,-.086],[.0066,-.0845],[.0066,-.06],[.004,-.0565],[0,-.0565]],14,n,{
    ...p,ox:.0182,oy:.012
  })),_.push(h0([[0,-.0945],[.004,-.0945],[.0048,-.0935],[.0048,-.0905],[.0042,-.09],[.0042,-.0885],[.0048,-.088],[.0048,-.086],[0,-.086]],12,r,{
    ...v,ox:.0182,oy:.012
  })),_.push(Mt(.0016,.02,.07,5e-4,I+.0042,-.0212,.024,r,v,[0,0,.3])),_.push(Mt(.0012,.013,.056,4e-4,I+.0056,-.0208,.024,r,v,[0,0,.3])),_.push(C(.0015,-.014,.062,I+.0012,-.0116,a,8,y));
  for(let V of[-.0115,.0245,.0595])_.push(C(.0023,V-.0035,V+.0035,I+.0012,-.0116,r,8,v));
  _.push(m0(.0016,.0016,I+.0068,-.0285,.024,a,8,y));
  for(let V of[-.06,-.072])_.push(m0(.0019,8e-4,-I+U-2e-4,.011,V,c,8,g));
  {
    let V=h0([[.0042,-.0016],[.0064,-.0016],[.0068,-.0012],[.0068,6e-4],[.0062,.0012],[.0046,.0012],[.0042,4e-4]],14,r,v);
    V.rotateY(-Math.PI/2),V.translate(-(I-U)-4e-4,.0035,.064),_.push(V),_.push(m0(.0044,6e-4,-(I-U)+2e-4,.0035,-.064,c,10,g))
  }
  let Z=[[-.0078,.0333],[.0078,.0333],[.0106,.0402],[-.0106,.0402]];
  M.push(Nn(Z,-.096,.1003,4e-4,n,{
    wear:1,ao:.42
  })),M.push(Nn(Z,.1008,.397,4e-4,t,{
    wear:1,ao:.42
  }));
  let Q=b0([[-.0102,.0398],[.0102,.0398],[.0106,.0408],[.008,.0435],[-.008,.0435],[-.0106,.0408]],[0,0,3e-4,5e-4,5e-4,3e-4],1);
  {
    let V=Nn(Q,0,.00478,6e-4,n,{
      wear:1,zone:.45
    }),ne=Nn(Q,0,.00478,6e-4,t,{
      wear:1,zone:.45
    });
    for(let ye=0;
    ye<49;
    ye++){
      let Te=-.0945+ye*.01001;
      M.push((Te<.1?V:ne).clone().translate(0,0,-Te))
    }
  }
  let W=b0([[-.1,-.0203],[.099,-.0203],[.101,-.03],[.098,-.088],[.036,-.082],[.031,-.058],[-.03,-.058],[-.04,-.066],[-.078,-.055],[-.1,-.044]],[8e-4,8e-4,.004,.003,.003,.004,.004,.004,.006,.003],2);
  M.push(Q0(W,-(L-U+1e-4),L-U+1e-4,5e-4,e,m));
  for(let V of[-1,1]){
    let ne=[k(.0405,-.077,.0945,-.0265,.003),$z(-.048,-.036,.0074,14)],ye=Q0(W,L-U,L,45e-5,e,{
      ...x,holes:ne
    });
    V<0&&(ye.scale(-1,1,1),Zz(ye)),M.push(ye)
  }
  M.push(Mt(.0372,.0095,.0665,.0022,0,-.0838,.0668,e,{
    wear:.82,zone:1
  },[-.095,0,0])),M.push(Mt(.0348,.05,.0044,.001,0,-.053,.099,e,p));
  for(let V=0;
  V<7;
  V++)M.push(Mt(.024,.003,.0016,6e-4,0,-.0345-V*.006,.1012-V*3e-4,e,{
    wear:1.4
  }));
  M.push(Mt(.0348,.038,.0044,.001,0,-.048,.0345,e,p));
  for(let[V,ne]of[[.087,-.029],[-.086,-.031]])_.push(m0(.0036,.0336,0,ne,V,a,12,y)),_.push(m0(.005,.0016,L+.0012,ne,V,r,14,v)),_.push(m0(.0011,.001,-L-8e-4,ne,V,c,8,g));
  _.push(m0(.0021,.0334,0,-.04,.012,a,10,y)),_.push(m0(.0021,.0334,0,-.032,.032,a,10,y));
  for(let V of[-1,1])_.push(m0(.0062,.003,V*(L+2e-4),-.036,-.048,r,16,v)),_.push(Mt(.0036,.0058,.022,.0014,V*(L+.0026),-.036,-.037,r,{
    wear:1.2
  },[.5,0,0])),_.push(m0(.0016,.001,V*(L+.002),-.036,-.048,a,8,y));
  _.push(Q0(b0([[.0155,-.019],[.0285,-.019],[.029,-.033],[.025,-.0415],[.019,-.0415],[.015,-.033]],.0015,1),-L-.0032,-L+2e-4,9e-4,r,v));
  for(let V=0;
  V<4;
  V++)_.push(Mt(.0012,.0016,.0105,5e-4,-L-.0036,-.0215-V*.0036,.022,r,{
    wear:1.3
  }));
  _.push(m0(.0015,.034,0,-.0375,.022,a,8,y)),_.push(m0(.0054,.0044,L+.0014,-.042,.016,r,14,{
    wear:1.2
  }));
  for(let V=0;
  V<3;
  V++)_.push(Mt(6e-4,.0076-Math.abs(V-1)*.0018,.001,2e-4,L+.0037,-.042,.0138+V*.0022,r,E));
  M.push(Q0(b0([[.004,-.0325],[.029,-.0335],[.029,-.053],[.004,-.053],[.004,-.05],[.0245,-.05],[.0245,-.0365],[.004,-.036]],8e-4,1),L-4e-4,L+.003,.001,e,p)),M.push(Q0(b0([[.033,-.056],[.033,-.093],[.024,-.1005],[-.031,-.1005],[-.041,-.09],[-.041,-.06]],.003,2),-.007,.007,.0014,e,{
    ...p,bs:2,holes:[b0([[.029,-.059],[.029,-.0915],[.0225,-.0968],[-.0295,-.0968],[-.0372,-.0885],[-.0372,-.061]],.004,3)]
  })),_.push(Q0(b0([[-.006,-.057],[.004,-.057],[.003,-.069],[.0065,-.079],[.01,-.086],[.0065,-.088],[.001,-.081],[-.004,-.07]],[0,0,.004,.006,8e-4,8e-4,.006,.004],2),-.0031,.0031,.0011,r,{
    wear:.6,bs:2
  }));
  let J=b0([[-.038,-.05],[-.045,-.074],[-.049,-.086],[-.049,-.1],[-.054,-.112],[-.057,-.13],[-.064,-.158],[-.11,-.152],[-.102,-.112],[-.096,-.082],[-.095,-.064],[-.103,-.046],[-.08,-.044]],[.002,.006,.004,.004,.006,.008,.003,.004,.02,.02,.006,.003,.004],2);
  T.push(Q0(J,-.0142,.0142,.005,u,{
    ...b,bs:3
  }));
  {
    let V=b0([[-.0565,-.085],[-.061,-.109],[-.068,-.149],[-.101,-.145],[-.095,-.112],[-.09,-.085]],.004,2);
    for(let ne of[-1,1])T.push(Q0(V,ne>0?.0138:-.0146,ne>0?.0146:-.0138,4e-4,u,{
      wear:.8,zone:1
    }))
  }
  for(let V=0;
  V<7;
  V++){
    let ne=-.084-V*.0098,ye=-.0527+(ne+.084)*.21;
    T.push(Mt(.015,.0034,.003,.0012,0,ne,ye,u,b,[-.21,0,0]))
  }
  for(let V=0;
  V<7;
  V++){
    let ne=-.078-V*.01,ye=-.0962+(ne+.078)*.16;
    T.push(Mt(.016,.004,.0034,.0014,0,ne,ye,u,b,[-.16,0,0]))
  }
  T.push(Mt(.03,.0056,.049,.002,0,-.1568,-.087,u,b,[.13,0,0])),_.push(m0(.0028,.0296,0,-.15,-.085,a,8,y));
  let G=wn.handguardR,te=.00885,oe=.0028,ee=.101,le=.398,xe=b0([[ee,-te],[le,-te],[le,te],[ee,te]],.001,1);
  for(let V=0;
  V<8;
  V++){
    let ne=[];
    if(V===0||V===4||V===6)for(let Re=0;
    Re<7;
    Re++)ne.push(c5(.13+Re*.04,0,.032,.007,4));
    else if(V!==2)for(let Re=0;
    Re<10;
    Re++){
      let Ue=.124+Re*.027;
      V===3&&Ue>.3||ne.push(c5(Ue,0,.013,.0052,3))
    }
    let ye=Q0(xe,G-oe,G,8e-4,t,{
      ...p,holes:ne
    });
    ye.rotateZ(V*Math.PI/4),M.push(ye);
    let Te=(V+.5)*Math.PI/4;
    M.push(C(.003,ee,le,Math.cos(Te)*.0197,Math.sin(Te)*.0197,t,8,{
      wear:1.2
    }))
  }
  M.push(Nn(b0([[-.0088,.02],[.0088,.02],[.0106,.029],[.0082,.0336],[-.0082,.0336],[-.0106,.029]],8e-4,1),.1012,.3978,.001,t,p)),M.push(h0([[.016,.096],[.0236,.096],[.0243,.0967],[.0243,.101],[.0236,.1016],[.0236,.1062],[.0228,.1075],[.016,.1075]],16,t,{
    wear:1.3
  }));
  for(let V of[-1,1]){
    M.push(Mt(.005,.015,.03,.0014,V*.0222,-.003,.119,t,p));
    for(let ne of[.112,.126])_.push(m0(.0027,.0016,V*.0252,-.003,ne,a,6,y)),_.push(m0(.0012,6e-4,V*.026,-.003,ne,c,6,g));
    M.push(Mt(.003,.006,.008,.001,V*.015,-.019,.1,t,p))
  }
  M.push(h0([[.018,.3985],[.0222,.3985],[.0226,.399],[.0226,.4004],[.022,.4012],[.018,.4012],[.018,.3985]],8,t,{
    wear:1.4
  }));
  for(let V of[.115,.215,.3,.385])for(let ne of[-1,1])_.push(A(.0019,.0012,ne*.0098,.0314,V,a,6,y)),_.push(A(9e-4,4e-4,ne*.0098,.0321,V,c,6,g));
  {
    let V=Q.map(Re=>[Re[0],Re[1]-.016]),ne=Z.map(Re=>[Re[0],Re[1]-.0128]),ye=[Nn(ne,.318,.396,4e-4,t,p)];
    for(let Re=0;
    Re<8;
    Re++){
      let Ue=.319+Re*.01001;
      ye.push(Nn(V,Ue,Ue+.00478,6e-4,t,{
        wear:1.3
      }))
    }
    for(let Re of ye)Re.rotateZ(Math.PI/4),M.push(Re);
    let Te=[Nn(ne,.35,.392,4e-4,t,p)];
    for(let Re=0;
    Re<4;
    Re++){
      let Ue=.352+Re*.01001;
      Te.push(Nn(V,Ue,Ue+.00478,6e-4,t,{
        wear:1.3
      }))
    }
    for(let Re of Te)Re.rotateZ(Math.PI),M.push(Re)
  }
  T.push(Q0(b0([[.35,-.026],[.392,-.026],[.388,-.036],[.372,-.05],[.362,-.05],[.354,-.036]],.003,2),-.011,.011,.0032,u,{
    ...b,bs:2,zone:.6
  })),T.push(Q0(b0([[.2395,-.0215],[.2725,-.0215],[.2725,-.03],[.27,-.092],[.2665,-.0965],[.2455,-.0975],[.242,-.093],[.2395,-.03]],.0025,2),-.014,.014,.0045,u,{
    ...b,bs:3,zone:.7
  }));
  for(let V=0;
  V<6;
  V++)T.push(Mt(.0288,.0024,.0312,.001,0,-.04-V*.0085,.256-V*3e-4,u,b));
  T.push(Mt(.03,.005,.04,.0016,0,-.024,.256,u,b)),_.push(m0(.003,.031,0,-.025,.256,a,8,y)),_.push(h0([[.0115,.095],[.0115,.15],[.0095,.153],[.0095,.285],[.009,.288],[.009,.322],[.0086,.326],[.0086,.435],[.0092,.437],[.0092,.453],[.0075,.455],[.0075,.461]],20,r,v)),_.push(h0([[.0092,.286],[.0135,.286],[.0142,.2875],[.0142,.3165],[.0135,.318],[.0092,.318]],16,r,v)),_.push(Mt(.014,.009,.03,.002,0,.0145,.302,r,v)),_.push(C(.0026,.1,.3,0,.0172,l,8,{
    bare:.8,wear:.4
  })),_.push(m0(.002,.0145,0,.012,.308,a,6,y));
  for(let V of[.2925,.3115])_.push(A(.0017,.001,0,-.0143,V,c,6,g));
  _.push(h0([[.0075,.459],[.0104,.459],[.0112,.4598],[.0112,.4628],[.0104,.4636],[.0104,.4644],[.011,.465],[.0116,.4656],[.0116,.477],[.011,.478],[.0052,.478]],20,r,{
    wear:1.1,zone:.6
  })),_.push(h0([[.0052,.477],[.0052,.517]],12,c,g));
  for(let V of[.4865,.4965,.5065])_.push(h0([[.0052,V-.0019],[.011,V-.0019],[.0116,V-.0012],[.0116,V+.0012],[.011,V+.0019],[.0052,V+.0019]],20,r,{
    wear:1.1,zone:.9
  }));
  _.push(h0([[.0052,.5145],[.011,.5145],[.0116,.5155],[.0116,.527],[.0102,.5305],[.0062,.5305],[.0048,.5285]],20,r,{
    wear:1.1,zone:.9
  })),_.push(h0([[.0048,.5285],[.0036,.526],[.0036,.495]],14,c,g));
  for(let V of[-1,1])_.push(Mt(.0125,.0042,.042,.0012,0,V*.0096,.496,r,{
    wear:1.1,zone:.9
  }));
  for(let V=0;
  V<3;
  V++)_.push(m0(.0016,.0236,0,0,.4675+V*.0035,c,6,g));
  M.push(h0([[0,-.292],[.0138,-.292],[.0146,-.291],[.0146,-.1]],20,o,p));
  {
    let V=[[.0146,-.122]];
    for(let ne=0;
    ne<1;
    ne++)V.push([.0183,-.122],[.019,-.1212],[.019,-.112],[.0183,-.111],[.0146,-.111]);
    _.push(h0(V,12,r,{
      wear:1.4,crease:20
    }));
    for(let ne=0;
    ne<6;
    ne++){
      let ye=ne*Math.PI/3+.3;
      _.push(Mt(.004,.0022,.005,4e-4,Math.cos(ye)*.0186,Math.sin(ye)*.0186,-.1192,c,g,[0,0,ye+Math.PI/2]))
    }
  }{
    let V=[[-.0163,-.024],[.0163,-.024],[.018,-.018],[.018,.018],[.0138,.024],[-.0138,.024],[-.018,.018],[-.018,.006],[-.031,.004],[-.0344,-.002],[-.0344,-.014],[-.0292,-.02],[-.018,-.02]],ne=[[-.0215,-.014],[-.0215,-.002],[-.0284,-5e-4],[-.031,-.004],[-.031,-.012],[-.0275,-.016]];
    _.push(Nn(b0(V,.0015,1),-.1095,-.1045,8e-4,r,{
      ...v,holes:[b0(ne,.0012,1)]
    }))
  }
  z.push(Mt(.003,8e-4,.015,3e-4,.0062,.0182,-.115,[.5,.36,.03],E,[0,0,-.33])),z.push(Mt(.0022,6e-4,.0022,2e-4,0,-.0146,.2925,[.42,.05,.03],E));
  let j=.0163;
  T.push(Q0(b0([[-.146,.024],[-.3,.024],[-.331,.014],[-.334,-.086],[-.318,-.101],[-.29,-.096],[-.232,-.04],[-.146,-.024]],[.004,.02,.006,.006,.006,.02,.03,.006],3),-j,j,.0042,u,{
    ...b,bs:3,holes:[b0([[-.262,-.036],[-.306,-.036],[-.306,-.074],[-.292,-.074]],.005,2),c5(.004,-.3185,.022,.0055,3).map(V=>[V[1],V[0]])]
  }));
  for(let V of[-1,1])T.push(Q0(b0([[-.156,.017],[-.25,.017],[-.25,-.022],[-.228,-.026],[-.156,-.016]],.004,2),V>0?j-3e-4:-j-6e-4,V>0?j+6e-4:-j+3e-4,5e-4,u,{
    wear:.8,zone:.55
  })),_.push(m0(.0064,.002,V*(j+2e-4),-.06,-.318,r,14,{
    wear:1.3
  })),_.push(m0(.0044,.001,V*(j+.001),-.06,-.318,c,12,g));
  T.push(Eu([kn($a(.012,.0215,.033,.005,.001,3),-.158,{
    sy:.25,cy:.0215
  }),kn($a(.0132,.0215,.0352,.0058,.001,3),-.166,{
    sy:.7,cy:.0215
  }),kn($a(.0138,.0215,.0372,.0062,.001,3),-.184),kn($a(.0142,.0215,.038,.0064,.001,3),-.288),kn($a(.0138,.0215,.0372,.0062,.001,3),-.298,{
    sy:.7,cy:.0215
  }),kn($a(.0128,.0215,.034,.005,.001,3),-.304,{
    sy:.25,cy:.0215
  })],u,b));
  for(let V of[-.196,-.268])_.push(m0(.0028,.029,0,.0295,V,a,8,y));
  T.push(Mt(.0105,.011,.04,.003,0,-.033,-.19,u,b,[.2,0,0])),_.push(m0(.0022,.02,0,-.029,-.174,a,8,y)),z.push(Mt(.0322,.12,.011,.0042,0,-.04,-.3395,f,E));
  for(let V=0;
  V<9;
  V++)z.push(Mt(.027,.004,.003,.001,0,.004-V*.011,-.3455,f,E));
  if(!rc8Bare){
    let O=wn.sightY,q=wn.window;
    M.push(Nn(b0([[-.015,.0436],[.015,.0436],[.015,.05],[.0176,.053],[-.0176,.053],[-.015,.05]],8e-4,1),.001,.041,.001,i,p)),M.push(Mt(.0044,.0086,.034,.001,-.0164,.045,.021,i,p));
    for(let V of[.009,.033])_.push(m0(.004,.004,-.0204,.045,V,r,6,{
      wear:1.3
    })),_.push(m0(.0019,.0012,-.0228,.045,V,a,8,y)),_.push(m0(.003,.002,.016,.045,V,a,10,y));
    let ue=b0([[-.0192,.0525],[.0192,.0525],[.0192,.0788],[.0138,.0842],[-.0138,.0842],[-.0192,.0788]],[.001,.001,.0022,.0022,.0022,.0022],2);
    M.push(Nn(ue,.008,.034,.0012,i,{
      ...p,bs:2,holes:[q]
    })),M.push(Mt(.042,.0052,.03,.0012,0,.0546,.021,i,p)),z.push(Nn(q.map(V=>[V[0]*1.004,(V[1]-O)*1.004+O]),.0078,.0342,0,h,{
      wear:0,holes:[q.map(V=>[V[0]*.982,(V[1]-O)*.982+O])]
    }));
    let de=[[-.0204,.06],[-.0204,.0792],[-.0143,.0854],[.0143,.0854],[.0204,.0792],[.0204,.06],[.0193,.06],[.0193,.0788],[.0138,.0843],[-.0138,.0843],[-.0193,.0788],[-.0193,.06]];
    M.push(Nn(de,.0285,.0385,3e-4,i,{
      wear:1.3
    }));
    {
      let V=h0([[0,-.0058],[.005,-.0058],[.0057,-.0052],[.0057,-.003],[.0052,-.0026],[.0052,-.0018],[.0057,-.0014],[.0057,.0034],[.005,.0042],[0,.0042]],16,r,{
        wear:1.3
      });
      V.rotateY(Math.PI/2),V.translate(.0222,.0625,-.021),_.push(V),_.push(Mt(6e-4,.0012,.0074,2e-4,.0281,.0625,.021,c,g))
    }
    for(let V of[.0165,.0245])z.push(Mt(.0022,.0055,.0055,.001,-.0197,.064,V,f,E));
    for(let V of[.012,.03])for(let ne of[-1,1])_.push(m0(.0016,.0012,ne*.0212,.0546,V,a,6,y));
    z.push(Mt(.009,.0026,.006,6e-4,0,.058,.0115,h,E));
    for(let V of[.0128,-.0128]){
      let ne=h0([[0,-6e-4],[.0019,-6e-4],[.0022,-2e-4],[.0022,7e-4],[0,7e-4]],10,a,{
        ...y,ox:V,oy:.0546
      });
      ne.translate(0,0,-.006),_.push(ne)
    }
    _.push(A(.003,.0022,.009,.0846,.014,a,12,y)),z.push(Mt(.0044,3e-4,9e-4,1e-4,.009,.0858,.014,h,E)),z.push(Mt(.016,5e-4,.01,1e-4,-.003,.08435,.025,[.012,.016,.03],E));
    {
      let V=h0([[0,-.0012],[.0034,-.0012],[.004,-6e-4],[.004,.0026],[.0034,.0032],[0,.0032]],12,r,{
        wear:1.3
      });
      V.rotateY(-Math.PI/2),V.translate(.0196,.0755,-.0125),_.push(V),_.push(Mt(5e-4,.001,.0052,2e-4,.0228,.0755,.0125,c,g))
    }
    z.push(Nn(q,.0304,.0318,0,h,{
      wear:0,holes:[q.map(V=>[V[0]*.955,(V[1]-O)*.955+O])]
    }));
    for(let[V,ne]of[[-.03,1],[.372,-1]]){
      _.push(Nn(b0([[-.0106,.0437],[.0106,.0437],[.0112,.0462],[.009,.0508],[-.009,.0508],[-.0112,.0462]],8e-4,1),V-.015,V+.015,8e-4,r,v)),_.push(Q0(b0([[V-ne*.0165,.0506],[V+ne*.0215,.0506],[V+ne*.0215,.053],[V+ne*.018,.0549],[V-ne*.01,.0549],[V-ne*.0165,.0532]],8e-4,1),-.006,.006,9e-4,r,{
        wear:1.1
      }));
      for(let ye of[-1,1])_.push(Mt(.0022,.0034,.02,8e-4,ye*.0071,.0524,V+ne*.009,r,v));
      _.push(m0(.0029,.0236,0,.052,V-ne*.0125,r,10,{
        wear:1.2
      })),_.push(Mt(.004,.006,.006,.001,ne*.0128,.0472,V,r,v)),_.push(m0(.004,.0044,-.0128,.0472,V+.006,a,6,y)),_.push(m0(.0016,.0014,.0122,.0478,V-.007,a,8,y))
    }{
      let V=h0([[.0016,-.0012],[.0034,-.0012],[.0038,-8e-4],[.0038,8e-4],[.0034,.0012],[.0016,.0012],[.0016,-.0012]],12,r,v);
      V.rotateX(Math.PI/2),V.translate(0,.0553,.016),_.push(V)
    }
    _.push(m0(.0048,.005,.015,.049,-.036,r,12,{
      wear:1.4
    }));
    for(let V=0;
    V<6;
    V++)_.push(Mt(.0044,.001,.001,3e-4,.015,.049+Math.sin(V*1.047)*.0046,-.036+Math.cos(V*1.047)*.0046,r,v));
  }
M.push(Mt(.016,.005,.02,.0014,0,.0352,-.0975,n,p)),_.push(A(.003,.0012,0,.038,-.0985,a,6,y));
  let $=-.0267,se=.0267;
  M.push(h0([[0,.308],[.0095,.308],[.0108,.3095],[.0108,.322],[.0118,.323],[.0118,.378],[.0128,.38],[.0142,.382],[.0142,.404],[.0136,.406],[.0142,.408],[.0142,.412],[.0128,.4135],[.0118,.4135],[.0112,.409]],18,s,{
    wear:1.2,ox:$,oy:se
  })),z.push(h0([[.0112,.409],[0,.409]],18,[.1,.12,.14],{
    wear:0,ox:$,oy:se
  }));
  for(let V=0;
  V<5;
  V++)M.push(h0([[.0118,.33+V*.008],[.0124,.3305+V*.008],[.0124,.3335+V*.008],[.0118,.334+V*.008]],18,s,{
    wear:1.4,ox:$,oy:se
  }));
  {
    let V=Mt(.02,.008,.04,.0012,0,.028,.352,s,p);
    V.rotateZ(Math.PI/4),M.push(V)
  }{
    let V=m0(.004,.006,.0135,.028,.352,a,6,y);
    V.rotateZ(Math.PI/4),_.push(V)
  }
  z.push(Mt(.0185,.0065,.07,.0025,0,.0468,.214,f,E));
  for(let V=0;
  V<6;
  V++)z.push(Mt(.014,.0012,.004,5e-4,0,.0503,.192+V*.009,f,E));
  z.push(vh(bn([[$,se,-.308],[$-.001,se+.002,-.296],[-.0265,.0235,-.284],[-.0255,.0215,-.272],[-.0235,.027,-.262],[-.016,.04,-.256],[-.007,.0465,-.252],[-.002,.047,-.247]],.0018,6),f,{
    keepN:!0,wear:0
  }));
  for(let V of[[-.0262,.0228,.28],[-.0242,.0255,.265]]){
    let ne=Mt(.0065,.0026,.0035,8e-4,0,0,0,[.04,.04,.04],E);
    ne.rotateZ(Math.PI/4),ne.translate(V[0],V[1],-V[2]),z.push(ne)
  }
  let fe=[9.5,9.5,9.9];
  w.push(h0([[0,-.058],[.0108,-.058],[.0114,-.057],[.0114,-.01],[.0106,-.008],[.0106,-.002],[.0114,0],[.0114,.046],[.0098,.048],[.0098,.056],[.0058,.056],[.0058,.06],[0,.06]],16,fe,{
    bare:1,wear:.5,oy:.001
  }));
  for(let V=0;
  V<6;
  V++)w.push(Mt(.0014,.008,.0026,5e-4,.0112,.001,.008+V*.0062,[2.2,2.2,2.3],{
    bare:.6,wear:0
  }));
  w.push(Mt(.01,.0054,.014,.0015,-.0142,.007,.078,r,v));
  {
    let V=h0([[0,-.0078],[.0042,-.0078],[.0056,-.0066],[.0056,-.0046],[.005,-.004],[.005,-.0026],[.0056,-.002],[.0056,0],[.005,6e-4],[.005,.002],[.0056,.0026],[.0056,.0062],[.0046,.0078],[0,.0078]],14,r,{
      wear:1.5,zone:1
    });
    V.rotateY(Math.PI/2),V.translate(-.0267,.007,-.078),w.push(V)
  }
  let me=V=>1.5*Math.pow(Math.max(0,V-.07),2),ge=V=>3*Math.max(0,V-.07),ce=[1,1,1],P=[],D=.212,B=12,X={
    wear:.8,zone:.25
  };
  for(let V=0;
  V<=B;
  V++){
    let ne=-.004+(D+.004)*V/B;
    P.push([me(ne)+.0298,-ne])
  }
  for(let V=B;
  V>=0;
  V--){
    let ne=-.004+(D+.004)*V/B;
    P.push([me(ne)-.0298,-ne])
  }
  S.push(Q0(P,-.0113,.0113,.0022,ce,{
    ...X,bs:2,crease:40
  }));
  for(let V=0;
  V<8;
  V++){
    let ne=.082+V*.0155;
    S.push(Mt(.0244,.0056,.05,.0018,0,-ne,me(ne),ce,X,[Math.atan(ge(ne)),0,0]))
  }
  for(let V=0;
  V<10;
  V++){
    let ne=.078+V*.013;
    S.push(Mt(.012,.011,.004,.0012,0,-ne,me(ne)+.0302,ce,X,[Math.atan(ge(ne)),0,0]))
  }
  S.push(Mt(.027,.009,.068,.003,0,-D-.003,me(D)+.001,ce,{
    wear:1,zone:.6
  },[Math.atan(ge(D)),0,0])),S.push(Mt(.01,.004,.012,.001,0,-D-.008,me(D)-.01,[.6,.6,.6],b,[Math.atan(ge(D)),0,0])),S.push(Mt(.003,.006,.04,.001,-.0085,.0045,.004,ce,X)),S.push(Mt(.003,.006,.04,.001,.0085,.0045,.004,ce,X));
  let re=[1.25,.72,.5];
  R.push(h0([[0,-.02],[.004,-.02],[.0047,-.019],[.0047,.01],[.0034,.014],[.0034,.018]],12,[1,1,1],{
    wear:0,ox:.002,oy:.0062
  })),R.push(h0([[.003,.018],[.0029,.024],[.0022,.03],[.001,.0345],[0,.0352]],12,re,{
    wear:0,ox:.002,oy:.0062
  })),R.push(h0([[0,-.02],[.004,-.02],[.0047,-.019],[.0047,.01]],10,[.8,.8,.8],{
    wear:0,ox:-.003,oy:5e-4
  }));
  let Y={
    ano:Fs(M),gun:Fs(_),poly:Fs(T),plain:Fs(z),bolt:Fs(w),mag:Fs(S),round:Fs(R)
  },he=(V,ne,ye,Te)=>Te==="poly"||Te==="plain"||Te==="round"||Te==="mag"?0:Math.max(Zl(V,ne,ye,-.03,.03,-.095,-.074,.03,.104,.014),.85*Zl(V,ne,ye,.012,.03,-.014,.016,-.016,.066,.012),.85*Zl(V,ne,ye,-.03,-.012,5e-4,.0135,-.028,.092,.01),.5*Zl(V,ne,ye,-.03,.03,-.026,-.016,-.1,.1,.004));
  sy(Object.keys(Y).map(V=>({
    key:V,g:Y[V],off:V==="mag"||V==="round"?wn.magPos:null
  })),he);
  for(let V in Y)Y[V].computeBoundingSphere();
  return rc8Bare?Y:(_TECache=Y)
}
function Zz(n){
  let e=n.attributes.position.array,t=n.attributes.normal.array,i=n.attributes.color.array,s=n.attributes.aSurf.array,o=(r,a,l,c)=>{
    for(let u=0;
    u<c;
    u++){
      let f=r[a*c+u];
      r[a*c+u]=r[l*c+u],r[l*c+u]=f
    }
  };
  for(let r=0;
  r<e.length/3;
  r+=3)o(e,r+1,r+2,3),o(t,r+1,r+2,3),o(i,r+1,r+2,3),o(s,r+1,r+2,4)
}
var Tu=n=>(n.index?n.index.count:n.attributes.position.count)/3;
var RE=St,_1=n=>n<0?0:n>1?1:n,Ot=n=>(n=_1(n),n*n*n*(n*(6*n-15)+10)),CE=n=>(n=_1(n),n*n),yh=n=>(n=_1(n),1-(1-n)*(1-n));
var dn=(n,e,t)=>_1((n-e)/(t-e)),oy=(n,e)=>{
  n=_1(n);
  let t=n-1;
  return 1+(e+1)*t*t*t+e*t*t
},pn=(n,e=1)=>({
  x:0,v:0,w:n,z:e
});
function en(n,e,t,i=n.w,s=n.z){
  let o=n.x-e,r=n.v;
  if(s>=.999){
    let a=Math.exp(-i*t),l=r+i*o;
    n.x=e+(o+l*t)*a,n.v=(r-i*l*t)*a
  }else{
    let a=i*Math.sqrt(1-s*s),l=Math.exp(-s*i*t),c=Math.cos(a*t),u=Math.sin(a*t),f=(r+s*i*o)/a;
    n.x=e+l*(o*c+f*u),n.v=l*(a*(f*c-o*u)-s*i*(o*c+f*u))
  }
  return n.x
}
var Xn=(n,e=0)=>{
  n.x=e,n.v=0
},AE=n=>{
  let e=Math.sin(n*127.1+311.7)*43758.5453;
  return(e-Math.floor(e))*2-1
};
function sa(n,e=0){
  let t=Math.floor(n),i=n-t,s=i*i*i*(i*(6*i-15)+10);
  return 2*((1-s)*AE(t+e*57.31)*i+s*AE(t+1+e*57.31)*(i-1))
}
var ry=(n,e)=>e*Math.tanh(n/e),Au=(n,e,t,i="XYZ")=>new RE().setFromEuler(new _0(n,e,t,i));
function Ru(n,e,t,i){
  let s=0;
  for(;
  s<n.length-2&&e>n[s+1][0];
  )s++;
  let o=n[s],r=n[s+1],a=Ot((e-o[0])/Math.max(1e-4,r[0]-o[0]));
  t.copy(o[1].p).lerp(r[1].p,a),i.copy(o[1].q).slerp(r[1].q,a)
}
var oa={
  holster:.28,draw:.32
},bh={
  rifle:{
    pivot:[0,-.035,.3],ads:{
      pos:.22,rot:.05,w:23,z:.75,arc:{
        p:[.004,.011,.01],r:[.02,-.03,-.03]
      },out:.03
    },idle:{
      hz:.25,breathY:5e-4,breathP:9e-4,drift:6e-4,driftR:.001,noise:18e-5,noiseR:4e-4
    },walk:{
      y:.0034,x:.0034,z:.0016,pitch:.007,yaw:.01,roll:.015,lag:.04
    },run:{
      y:.015,x:.011,z:.006,pitch:.028,yaw:.028,roll:.046,lag:.05
    },crouch:.72,inertia:{
      z:.0042,x:.0034,pitch:.0085,roll:.01,lean:.006,tau:.13,spr:[15,.48]
    },sway:{
      lag:.058,max:.07,roll:.55,shift:.02,spr:[13.5,.64],adsRot:.1,adsPos:.5
    },air:{
      jumpY:.26,jumpP:.95,fallY:.0019,fallP:.004,landY:.092,landP:.26,landR:.17,spr:[20.5,.56]
    },recoil:{
      back:.82,rise:1.5,yaw:.95,roll:1.7,up:.11,side:.09,first:1.4,adsBack:.75,adsRot:.1,adsPos:.9,spr:{
        kZ:[44,.55],kP:[36,.5],kY:[30,.45],kR:[31,.42],kX:[40,.5],kU:[40,.5]
      }
    },sprint:{
      spr:[17,1]
    },wall:{
      near:.42,far:1.05,p:[-.03,-.035,.085],r:[.34,.5,.16]
    },crouchDip:{
      y:.0075,pitch:.02,roll:.028,w:[16,8]
    }
  },pistol:{
    pivot:[0,-.085,.075],ads:{
      pos:.14,rot:.06,w:29.5,z:.75,arc:{
        p:[.003,.008,.012],r:[.03,-.02,-.03]
      },out:.024
    },idle:{
      hz:.25,breathY:6e-4,breathP:.0011,drift:7e-4,driftR:.0014,noise:25e-5,noiseR:7e-4
    },walk:{
      y:.003,x:.0036,z:.0014,pitch:.009,yaw:.014,roll:.015,lag:.028
    },run:{
      y:.012,x:.009,z:.005,pitch:.034,yaw:.03,roll:.04,lag:.034
    },crouch:.72,inertia:{
      z:.0034,x:.0028,pitch:.011,roll:.012,lean:.0085,tau:.1,spr:[20,.5]
    },sway:{
      lag:.04,max:.085,roll:.45,shift:.012,spr:[19,.6],adsRot:.1,adsPos:.4
    },air:{
      jumpY:.22,jumpP:1.2,fallY:.0017,fallP:.005,landY:.078,landP:.34,landR:.2,spr:[23,.54]
    },recoil:{
      back:.55,rise:6.4,yaw:1.3,roll:2.3,up:.2,side:.1,first:1,adsBack:.8,adsRot:.42,adsPos:.8,spr:{
        kZ:[56,.55],kP:[50,.5],kY:[38,.48],kR:[38,.45],kX:[46,.5],kU:[46,.5]
      }
    },sprint:{
      spr:[20,1]
    },wall:{
      near:.32,far:.8,p:[-.02,-.02,.13],r:[.42,.3,.1]
    },crouchDip:{
      y:.0065,pitch:.03,roll:.026,w:[18,9]
    }
  }
},ft={
  tac:2.24,empty:2.72,atMag:.36,magout:.4,clear:.52,away:.74,swap:.8,rise:.86,align:1.1,insert:1.15,short:1.31,windup:1.385,magin:1.44,rebound:1.5,regrip:1.54,tugDown:1.6,tugUp:1.66,swapBack:1.75,atHandle:1.84,tacBack:1.89,tacRelease:1.905,tacBolt:1.93,back:1.96,release:2.12,bolt:2.155,shortBy:.009,backOff:.032,reboundBy:.008,tugBy:.005,partial:.32
},It={
  tac:1.5,empty:1.9,release:.12,magout:.18,swap:.48,rise:.52,align:.84,insert:.9,fingers:1.02,windup:1.075,magin:1.13,rebound:1.19,swapBack:1.3,regrip:1.44,thumb:1.53,slideRelease:1.575,slide:1.61,backOff:.026,reboundBy:.01
};
var xU=new _0,vU=new RE;
var Us=K,ja=St,Cu={
  upper:.3,fore:.27
},er={
  right:[.19,-.24,.1],left:[-.19,-.24,.1]
};
var Un=20,Eh=["thumb","index","middle","ring","little"],t0=[{
  name:"thumb",base:[-.0235,-.01,-.02],dir:[-.3,-.05,-.95],up:[-.72,.69,0],len:[.044,.033,.029],rad:[.015,.0122,.0112,.0098],wide:1.15
},{
  name:"index",base:[-.0335,.0015,-.096],yaw:.07,roll:-.05,sgn:1,len:[.0405,.0235,.022],rad:[.0102,.0093,.0085,.0076],wide:1.12
},{
  name:"middle",base:[-.011,.0035,-.101],yaw:.01,roll:0,sgn:1,len:[.044,.0262,.0238],rad:[.0104,.0095,.0087,.0078],wide:1.12
},{
  name:"ring",base:[.0105,.002,-.0965],yaw:-.06,roll:.05,sgn:-1,len:[.0412,.0245,.0223],rad:[.0099,.009,.0082,.0073],wide:1.12
},{
  name:"little",base:[.0305,-.0015,-.0875],yaw:-.14,roll:.12,sgn:-1,len:[.0325,.0188,.02],rad:[.0089,.0081,.0073,.0065],wide:1.12
}],jz=new Us(.2,0,.98).normalize(),kE=new Us(1,0,0),PE=new Us(0,1,0),Kz=new Us(0,0,1);
function Jz(n,e,t=new ja){
  let i=new Us(-n[0],-n[1],-n[2]).normalize(),s=new Us(e[0],e[1],e[2]).cross(i).normalize(),o=new Us().crossVectors(i,s);
  return t.setFromRotationMatrix(new Je().makeBasis(s,o,i))
}
t0[0].q0=Jz(t0[0].dir,t0[0].up);
for(let n=1;
n<5;
n++)t0[n].qRoll=new ja().setFromAxisAngle(Kz,t0[n].roll);
for(let n of t0)n.total=n.len[0]+n.len[1]+n.len[2];
var l0={
  upperArm:0,forearm:1,twist1:2,twist2:3,hand:4,digit:(n,e)=>5+n*3+e,helper:(n,e)=>20+n*3+e,count:35
},T1=["upperArm","forearm","forearmTwist1","forearmTwist2","hand"];
for(let n of["","Helper"])for(let e=0;
e<5;
e++)for(let t=0;
t<3;
t++)T1.push(Eh[e]+n+(t+1));
var Qz=[[-.25,1.35],[-.2,1],[-.35,1.4],[-.15,1]],eD=[[-.45,1.6],[0,1.95],[-.1,1.45],[-.3,.4]],xs={
  min:new Float32Array(Un),max:new Float32Array(Un)
};
for(let n=0;
n<5;
n++)for(let e=0;
e<4;
e++){
  let t=(n?eD:Qz)[e];
  xs.min[n*4+e]=t[0],xs.max[n*4+e]=t[1]
}
function d0(n={},e=null){
  let t=new Float32Array(Un);
  e&&t.set(e);
  for(let i=0;
  i<5;
  i++){
    let s=n[Eh[i]]||i&&n.fingers;
    if(s)for(let o=0;
    o<4;
    o++)t[i*4+o]=s[o]||0
  }
  return t
}
function tn(n,e,t,i){
  for(let s=0;
  s<Un;
  s++)n[s]=e[s]+(t[s]-e[s])*i;
  return n
}
function ly(n){
  let e=0;
  for(let t=0;
  t<Un;
  t++){
    let i=xs.min[t],s=xs.max[t];
    n[t]<i?(e=Math.max(e,i-n[t]),n[t]=i):n[t]>s&&(e=Math.max(e,n[t]-s),n[t]=s)
  }
  return e
}
function LE(n){
  let e=0;
  for(let t=0;
  t<Un;
  t++)e=Math.max(e,xs.min[t]-n[t],n[t]-xs.max[t]);
  return Math.max(0,e)
}
var jl=d0({
  thumb:[.34,.08,.14,.5],index:[.14,.22,.12,.075],middle:[.18,.26,.14,0],ring:[.22,.28,.15,.065],little:[.26,.3,.16,.13]
}),di={
  rest:jl,relaxed:d0({
    thumb:[.42,.14,.22,.34],index:[.3,.44,.24,.03],middle:[.4,.52,.28,0],ring:[.48,.56,.3,.02],little:[.54,.58,.32,.06]
  }),open:d0({
    thumb:[.2,-.05,-.05,.75],index:[-.05,.04,.02,.12],middle:[-.05,.04,.02,0],ring:[-.05,.04,.02,.1],little:[-.05,.04,.02,.18]
  }),flat:d0({
    thumb:[.05,0,.02,.2],index:[0,.02,.01,-.04],middle:[0,.02,.01,0],ring:[0,.02,.01,-.03],little:[0,.02,.01,-.06]
  }),fist:d0({
    thumb:[.98,.42,.62,.16],index:[1.4,1.72,1.02,-.04],middle:[1.44,1.74,1.02,0],ring:[1.46,1.74,1.02,-.03],little:[1.48,1.72,1.02,-.08]
  })
};
function Za(n){
  if(typeof n=="string"){
    let e=di[n];
    if(!e)throw new Error('weapon_hands: unknown pose "'+n+'"');
    return e
  }
  return n
}
var IE=new ja,zE=new ja,w1=new Us;
function _h(n,e,t,i){
  let s=t0[n],o=n*4;
  return e>0?i.setFromAxisAngle(kE,-t[o+e]):n===0?i.setFromAxisAngle(jz,t[0]).multiply(IE.setFromAxisAngle(PE,t[3])).multiply(s.q0):i.setFromAxisAngle(PE,s.yaw+s.sgn*t[o+3]).multiply(s.qRoll).multiply(IE.setFromAxisAngle(kE,-t[o]))
}
function tr(){
  return{
    q:Array.from({
      length:15
    },()=>new ja),j:Array.from({
      length:20
    },()=>new Us)
  }
}
function Sh(n,e,t){
  let i=t0[e],s=t.q,o=t.j,r=e*3,a=e*4;
  _h(e,0,n,s[r]),s[r+1].copy(s[r]).multiply(_h(e,1,n,zE)),s[r+2].copy(s[r+1]).multiply(_h(e,2,n,zE)),o[a].set(i.base[0],i.base[1],i.base[2]);
  for(let l=0;
  l<3;
  l++)o[a+l+1].copy(o[a+l]).add(w1.set(0,0,-i.len[l]).applyQuaternion(s[r+l]))
}
function ra(n,e){
  for(let t=0;
  t<5;
  t++)Sh(n,t,e);
  return e
}
function vs(n,e,t){
  return{
    type:"capsule",a:[n[0],n[1],n[2]],b:[e[0],e[1],e[2]],r:t
  }
}
function mn(n,e,t=null,i=0){
  let s=t?t.isQuaternion?t.clone():new ja(t[0],t[1],t[2],t[3]):new ja,o=new Je().makeRotationFromQuaternion(s).elements;
  return{
    type:"box",c:[n[0],n[1],n[2]],h:[e[0],e[1],e[2]],q:[s.x,s.y,s.z,s.w],m:[o[0],o[1],o[2],o[4],o[5],o[6],o[8],o[9],o[10]],r:i
  }
}
function Th(n,e){
  let t=new Us,i=new Us,s=new ja;
  return e.decompose(t,s,i),n.map(o=>o.type==="capsule"?vs(new Us(...o.a).applyMatrix4(e).toArray(),new Us(...o.b).applyMatrix4(e).toArray(),o.r):mn(new Us(...o.c).applyMatrix4(e).toArray(),o.h,s.clone().multiply(new ja(o.q[0],o.q[1],o.q[2],o.q[3])),o.r))
}
function tD(n,e,t,i){
  if(n.type==="capsule"){
    let p=n.a,d=n.b,m=d[0]-p[0],x=d[1]-p[1],v=d[2]-p[2],y=e-p[0],b=t-p[1],g=i-p[2],E=(y*m+b*x+g*v)/(m*m+x*x+v*v||1e-12);
    return E=E<0?0:E>1?1:E,Math.hypot(y-m*E,b-x*E,g-v*E)-n.r
  }
  let s=n.m,o=n.h,r=n.r,a=e-n.c[0],l=t-n.c[1],c=i-n.c[2],u=Math.abs(a*s[0]+l*s[1]+c*s[2])-o[0]+r,f=Math.abs(a*s[3]+l*s[4]+c*s[5])-o[1]+r,h=Math.abs(a*s[6]+l*s[7]+c*s[8])-o[2]+r;
  return Math.hypot(Math.max(u,0),Math.max(f,0),Math.max(h,0))+Math.min(Math.max(u,f,h),0)-r
}
function h5(n,e,t,i){
  let s=1e9;
  for(let o=0;
  o<n.length;
  o++){
    let r=tD(n[o],e,t,i);
    r<s&&(s=r)
  }
  return s
}
var Mh=tr(),E1=tr(),S1=6,DE=[0,0,0];
function wh(n,e,t,i=null,s=null){
  Sh(n,e,Mh);
  let o=t0[e],r=Mh.j,a=e*4;
  for(let l=0;
  l<3;
  l++){
    let c=-1e9;
    if(!(e===0&&l===0)){
      let u=r[a+l],f=r[a+l+1],h=o.rad[l],p=o.rad[l+1],d=l===2?p/o.len[l]:0,m=i&&l>=(e===0?2:1);
      for(let x=0;
      x<S1;
      x++){
        let v=e===0&&l===1?.35+.65*x/(S1-1):x/(S1-1),y=v*(1-d),b=u.x+(f.x-u.x)*y,g=u.y+(f.y-u.y)*y,E=u.z+(f.z-u.z)*y,M=h5(t,b,g,E);
        s&&(M=Math.min(M,h5(s,b,g,E))),m&&(M=Math.min(M,i(b,g,E)));
        let _=h+(p-h)*v-M;
        _>c&&(c=_)
      }
    }
    DE[l]=c
  }
  return DE
}
function Kl(n,e,t={}){
  n=Za(n),t.depth=-1e9,t.digit=0,t.phalanx=0;
  for(let i=0;
  i<5;
  i++){
    let s=wh(n,i,e);
    for(let o=0;
    o<3;
    o++)s[o]>t.depth&&(t.depth=s[o],t.digit=i,t.phalanx=o)
  }
  return t
}
function Jl(n,e={}){
  let t=Za(e.from||"open"),i=Za(e.to||"fist"),s=e.skin??8e-4,o=e.steps||40,r=e.palm||null,a=e.out||new Float32Array(Un);
  a.set(Za(e.rest||t));
  let l=[0,0,0];
  for(let c of e.digits||[1,2,3,4,0]){
    let u=null;
    if(c===0&&e.self!==!1){
      ra(a,E1),u=[];
      for(let v=1;
      v<5;
      v++)for(let y=0;
      y<3;
      y++){
        let b=t0[v],g=E1.j[v*4+y],E=E1.j[v*4+y+1];
        u.push(vs([g.x,g.y,g.z],y===2?[E.x+(g.x-E.x)*b.rad[3]/b.len[2],E.y+(g.y-E.y)*b.rad[3]/b.len[2],E.z+(g.z-E.z)*b.rad[3]/b.len[2]]:[E.x,E.y,E.z],(b.rad[y]+b.rad[y+1])/2))
      }
    }
    let f=c*4,h=(v,y)=>{
      for(let b=0;
      b<3;
      b++){
        let g=b>y?Math.min(1,l[b]+v/o):l[b];
        a[f+b]=t[f+b]+(i[f+b]-t[f+b])*g,b===0&&(a[f+3]=t[f+3]+(i[f+3]-t[f+3])*g)
      }
    },p=[0,0,0],d=v=>{
      let y=wh(a,c,n,r,u),b=-1;
      for(let g=v+1;
      g<3;
      g++)y[g]+s>0&&y[g]>p[g]+1e-7&&(b=g);
      return b
    },m=()=>{
      let v=wh(a,c,n,r,u);
      p[0]=v[0],p[1]=v[1],p[2]=v[2]
    };
    l[0]=l[1]=l[2]=0,h(0,2),m();
    let x=-1;
    for(let v=0;
    v<o&&x<2;
    v++){
      h(1,x);
      let y=d(x);
      if(y<0){
        for(let E=x+1;
        E<3;
        E++)l[E]=Math.min(1,l[E]+1/o);
        m();
        continue
      }
      let b=0,g=1;
      for(let E=0;
      E<10;
      E++){
        let M=(b+g)/2;
        h(M,x);
        let _=d(x);
        _<0?b=M:(g=M,y=_)
      }
      for(let E=x+1;
      E<3;
      E++)l[E]=Math.min(1,l[E]+b/o);
      h(0,2),m(),x=y,v--
    }
    h(0,2)
  }
  if(e.hold)for(let c=0;
  c<5;
  c++){
    let u=e.hold[Eh[c]];
    if(u)for(let f=0;
    f<4;
    f++)a[c*4+f]=u[f]
  }
  return a
}
var Ns=new Us,ay=new Us;
function f5(n,e,t,i){
  Sh(n,e,Mh);
  let s=t0[e],o=e*4;
  return i.copy(Mh.j[o+2]).lerp(Mh.j[o+3],t),ay.set(0,-1,0).applyQuaternion(Mh.q[e*3+2]),i.addScaledVector(ay,s.rad[2]+(s.rad[3]-s.rad[2])*t)
}
function FE(n,e,t,i={}){
  let s=i.couple??.6,o=i.at??.5,r=e*4,a=[r,r+3,r+1],l=.001,c=[[0,0,0],[0,0,0],[0,0,0]],u=[0,0,0],f=()=>{
    for(let v of[r,r+1,r+3])n[v]=Math.min(xs.max[v],Math.max(xs.min[v],n[v]));
    n[r+2]=Math.min(xs.max[r+2],Math.max(xs.min[r+2],s*n[r+1]))
  },h=t[0],p=t[1],d=t[2],m=1e9,x=1e-4;
  f();
  for(let v=0;
  v<(i.iters||40)&&(f5(n,e,o,Ns),u[0]=h-Ns.x,u[1]=p-Ns.y,u[2]=d-Ns.z,m=Math.hypot(u[0],u[1],u[2]),!(m<2e-5));
  v++){
    for(let _=0;
    _<3;
    _++){
      let T=a[_],w=n[T],S=n[r+2];
      n[T]=w+l,T===r+1&&(n[r+2]=s*n[T]),f5(n,e,o,ay.set(0,0,0)&&Ns),c[0][_]=(Ns.x-(h-u[0]))/l,c[1][_]=(Ns.y-(p-u[1]))/l,c[2][_]=(Ns.z-(d-u[2]))/l,n[T]=w,n[r+2]=S
    }
    let y=[[0,0,0],[0,0,0],[0,0,0]],b=[0,0,0];
    for(let _=0;
    _<3;
    _++){
      for(let T=0;
      T<3;
      T++){
        let w=0;
        for(let S=0;
        S<3;
        S++)w+=c[S][_]*c[S][T];
        y[_][T]=w+(_===T?x:0)
      }
      b[_]=c[0][_]*u[0]+c[1][_]*u[1]+c[2][_]*u[2]
    }
    let g=_=>_[0][0]*(_[1][1]*_[2][2]-_[1][2]*_[2][1])-_[0][1]*(_[1][0]*_[2][2]-_[1][2]*_[2][0])+_[0][2]*(_[1][0]*_[2][1]-_[1][1]*_[2][0]),E=g(y);
    if(Math.abs(E)<1e-18)break;
    let M=[n[r],n[r+3],n[r+1],n[r+2]];
    for(let _=0;
    _<3;
    _++){
      let T=y.map((w,S)=>w.map((R,z)=>z===_?b[S]:R));
      n[a[_]]+=Math.max(-.35,Math.min(.35,g(T)/E))
    }
    if(f(),f5(n,e,o,Ns),Math.hypot(h-Ns.x,p-Ns.y,d-Ns.z)>m){
      if(n[r]=M[0],n[r+3]=M[1],n[r+1]=M[2],n[r+2]=M[3],x*=8,x>1e3)break
    }else x=Math.max(1e-6,x*.4)
  }
  return f5(n,e,o,Ns),Math.hypot(h-Ns.x,p-Ns.y,d-Ns.z)
}
function cy(n,e=null,t={}){
  n=Za(n),ra(n,E1),t.depth=-1e9,t.a=0,t.b=0;
  let i=E1.j,s=(o,r,a)=>{
    let l=t0[o],c=i[o*4+r],u=i[o*4+r+1],f=a/(S1-1),h=f*(1-(r===2?l.rad[3]/l.len[2]:0));
    return w1.copy(c).lerp(u,h),l.rad[r]+(l.rad[r+1]-l.rad[r])*f
  };
  for(let o=0;
  o<5;
  o++)for(let r=0;
  r<3;
  r++)for(let a=0;
  a<S1;
  a++){
    let l=s(o,r,a),c=w1.x,u=w1.y,f=w1.z;
    if(e&&r>0&&!(o===0&&r===1)){
      let h=l-e(c,u,f);
      h>t.depth&&(t.depth=h,t.a=o,t.b=-1)
    }
    for(let h=o+1;
    h<5;
    h++)for(let p=0;
    p<3;
    p++){
      if(r===0&&p===0||o===0&&r===0&&p===0||h-o===1&&o>0&&(r===0||p===0)&&r+p<2)continue;
      let d=t0[h],m=i[h*4+p],x=i[h*4+p+1],v=x.x-m.x,y=x.y-m.y,b=x.z-m.z,g=((c-m.x)*v+(u-m.y)*y+(f-m.z)*b)/(v*v+y*y+b*b),E=1-(p===2?d.rad[3]/d.len[2]:0);
      g=g<0?0:g>E?E:g;
      let M=l+d.rad[p]+(d.rad[p+1]-d.rad[p])*g-Math.hypot(c-m.x-v*g,u-m.y-y*g,f-m.z-b*g);
      M>t.depth&&(t.depth=M,t.a=o,t.b=h)
    }
  }
  return t
}
var ec=0,Ja=5,py=6,x5=7,HE=8,vy=0,yy=1;
var nD=.03,iD=.0065,sD=.01,oD=.012,rD=.0015,Ah={
  hem:.046,end:.535,band:[.128,.172],refl:[.1445,.1555]
},zu=[],aD=new Je,lD=new St,cD=new K;
function my(n){
  let e=aD.makeRotationFromQuaternion(n).elements;
  return[e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10]]
}
function ku(n,e,t,i,s,o,r,a={}){
  let l=(o-r)/s;
  zu.push({
    type:vy,bone:n,group:e,o:[t.x,t.y,t.z],m:my(i),h:s,ra:o,rb:r,sx:a.wide||1,b:l,a_:Math.sqrt(1-l*l),k:a.k??.004,ta:a.ta||0,tb:a.tb||0,R:a.R||.01,bc:[t.x,t.y,t.z].map((c,u)=>c-my(i)[6+u]*s*.5),br:s*.5+Math.max(o,r)*(a.wide||1)
  })
}
function vo(n,e,t,i,s=null,o={}){
  zu.push({
    type:yy,bone:n,group:e,o:[t[0],t[1],t[2]],m:my(s||lD.identity()),r:i,k:o.k??.004,R:o.R||.01,bc:t.slice(),br:Math.max(i[0],i[1],i[2])
  })
}
var uy=n=>new St().setFromAxisAngle(new K(0,1,0),n);
var NE=new St,OE=ra(jl,tr());
var Dr=(n,e)=>OE.j[n*4+e],Ka=(n,e)=>OE.q[n*3+e],Lr=(n,e,t)=>new K(t===0?1:0,t===1?1:0,t===2?1:0).applyQuaternion(Ka(n,e)),P1={
  guard:[],web:null
};
function uD(){
  let n=l0.hand;
  for(let e=1;
  e<5;
  e++){
    let t=t0[e],i=new K(...t.base),s=new K(t.base[0]*.74+.001,5e-4,-.02),o=i.clone().sub(s),r=o.length()-.002;
    o.normalize();
    let a=new St().setFromUnitVectors(new K(0,0,-1),o);
    ku(n,ec,s,a,r,.0142,e===4?.0112:.0122,{
      k:.012,tb:.005,R:.012
    }),vo(l0.helper(e,0),ec,[t.base[0],t.base[1]+.0022,t.base[2]+.001],[.0112,.0108,.0112].map(l=>l*(e===4?.9:1)),null,{
      k:.006
    })
  }
  vo(n,ec,[0,.005,-.056],[.037,.009,.046],null,{
    k:.012,R:.012
  }),vo(n,ec,[.0265,-.0098,-.047],[.0135,.0108,.035],uy(-.1),{
    k:.01,R:.012
  }),vo(n,ec,[5e-4,-.0068,-.084],[.037,.0078,.014],uy(-.1),{
    k:.012,R:.012
  }),vo(n,ec,[.001,0,-.014],[.0305,.019,.024],null,{
    k:.012,R:.012
  });
  for(let e=1;
  e<4;
  e++){
    let t=t0[e].base,i=t0[e+1].base;
    for(let s of[-1,1])vo(l0.digit(s<0?e:e+1,0),ec,[(t[0]+i[0])/2+s*.0025,(t[1]+i[1])/2-.002,(t[2]+i[2])/2-.008],[.0062,.0064,.0082],null,{
      k:.006,R:.012
    })
  }
  for(let e=1;
  e<5;
  e++){
    let t=t0[e],i=e===4?.88:1,s=[t.base[0],t.base[1]+.01,t.base[2]+.003],o=[.0112*i,.0042,.013*i];
    if(vo(l0.helper(e,0),x5,s,o,uy(t.yaw),{
      k:.004,R:.012
    }),P1.guard.push({
      c:s,r:o,yaw:t.yaw
    }),e<4){
      let r=t0[e+1],a=new K(s[0],s[1]-.0012,s[2]+.003),l=new K(r.base[0],r.base[1]+.0094,r.base[2]+.006),c=l.clone().sub(a),u=c.length();
      c.normalize(),ku(n,x5,a,new St().setFromUnitVectors(new K(0,0,-1),c),u,.0042,.0042,{
        k:.004,R:.012
      })
    }
  }
  for(let e=1;
  e<5;
  e++){
    let t=t0[e],i=t.rad,s=t.wide;
    for(let r=0;
    r<3;
    r++){
      let a=r===2,l=t.len[r]-(a?i[3]:0);
      if(ku(l0.digit(e,r),e,Dr(e,r),Ka(e,r),l,i[r],i[r+1],{
        wide:s,k:.0018,ta:.005,tb:a?0:.005
      }),r>0){
        let c=Dr(e,r).clone().addScaledVector(Lr(e,r,1),.0012);
        vo(l0.helper(e,r),e,c.toArray(),[i[r]*s*.95,i[r]*.95,i[r]*1.05],Ka(e,r),{
          k:.002
        })
      }
    }
    let o=Dr(e,2).clone().addScaledVector(Lr(e,2,2),-t.len[2]*.56).addScaledVector(Lr(e,2,1),-.0012);
    vo(l0.digit(e,2),e,o.toArray(),[i[3]*s*1.04,i[3]*.98,t.len[2]*.4],Ka(e,2),{
      k:.003
    })
  }{
    let e=t0[0],t=e.rad,i=e.wide,s=l0.digit(0,0);
    ku(s,Ja,Dr(0,0),Ka(0,0),e.len[0],t[0],t[1]*1.04,{
      wide:1.06,k:.006,ta:.006,tb:.005,R:.012
    });
    let o=Dr(0,0).clone().addScaledVector(Lr(0,0,2),-.02).addScaledVector(Lr(0,0,1),-.0048).add(cD.set(.0055,-.003,0));
    vo(s,Ja,o.toArray(),[.0158,.0122,.027],Ka(0,0),{
      k:.01,R:.012
    });
    {
      let a=Dr(0,1).clone().addScaledVector(Lr(0,1,2),-.004),l=new K(t0[1].base[0],t0[1].base[1]-.004,t0[1].base[2]+.02),c=l.clone().sub(a),u=c.length()/2;
      c.normalize();
      let f=new K(.25,1,0).normalize(),h=new K().crossVectors(c,f).normalize();
      h.z<0&&h.negate();
      let p=new K().crossVectors(h,c),d=new St().setFromRotationMatrix(new Je().makeBasis(c,p,h)),m=a.clone().add(l).multiplyScalar(.5).addScaledVector(h,.0075);
      vo(l0.helper(0,0),Ja,m.toArray(),[u+.003,.0058,.015],d,{
        k:.012,R:.014
      }),P1.web={
        c:m.toArray(),ab:c.toArray()
      }
    }
    vo(l0.helper(0,0),Ja,[e.base[0]+.002,e.base[1],e.base[2]+.002],[.015,.014,.015],null,{
      k:.01,R:.012
    });
    for(let a=1;
    a<3;
    a++){
      let l=a===2,c=e.len[a]-(l?t[3]:0);
      ku(l0.digit(0,a),Ja,Dr(0,a),Ka(0,a),c,t[a],t[a+1],{
        wide:l?i*1.03:i,k:.002,ta:.005,tb:l?0:.005
      });
      let u=Dr(0,a).clone().addScaledVector(Lr(0,a,1),.0012);
      vo(l0.helper(0,a),Ja,u.toArray(),[t[a]*i*.95,t[a]*.96,t[a]*1.06],Ka(0,a),{
        k:.002
      })
    }
    let r=Dr(0,2).clone().addScaledVector(Lr(0,2,2),-e.len[2]*.56).addScaledVector(Lr(0,2,1),-.0014);
    vo(l0.digit(0,2),Ja,r.toArray(),[t[3]*i*1.1,t[3]*.98,e.len[2]*.4],Ka(0,2),{
      k:.003
    })
  }
  ku(l0.twist2,py,new K(0,5e-4,.084),NE,.088,.0232,.0222,{
    wide:1.43,k:.006,ta:0,tb:.012,R:.022
  }),ku(l0.twist2,py,new K(0,5e-4,.084),NE,.064,.0246,.024,{
    wide:1.4,k:.0035,ta:0,tb:0,R:.01
  })
}
uD();
var ir=zu.length,VE=new Uint8Array(ir),by=new Uint8Array(ir),p5=new Uint8Array(ir),m5=new Float64Array(ir*3),aa=new Float64Array(ir*9),pi=new Float64Array(ir*8),v5=new Float64Array(ir),C1=new Float64Array(ir*4);
zu.forEach((n,e)=>{
  VE[e]=n.type,by[e]=n.group,p5[e]=n.bone,v5[e]=n.k,m5.set(n.o,e*3),aa.set(n.m,e*9),C1.set([n.bc[0],n.bc[1],n.bc[2],n.br],e*4),n.type===vy?pi.set([n.h,n.ra,n.rb,1/n.sx,n.b,n.a_,n.ta,n.tb],e*8):n.type===yy?pi.set([1/n.r[0],1/n.r[1],1/n.r[2],Math.min(n.r[0],n.r[1],n.r[2])],e*8):pi.set([n.hh[0],n.hh[1],n.hh[2],n.rr],e*8)
});
var k1=0;
function WE(n,e,t,i){
  let s=n*3,o=n*9,r=n*8,a=e-m5[s],l=t-m5[s+1],c=i-m5[s+2],u=a*aa[o]+l*aa[o+1]+c*aa[o+2],f=a*aa[o+3]+l*aa[o+4]+c*aa[o+5],h=a*aa[o+6]+l*aa[o+7]+c*aa[o+8],p=VE[n];
  if(p===vy){
    let E=pi[r],M=pi[r+1],_=u*pi[r+3],T=Math.sqrt(_*_+f*f),w=-h,S=pi[r+4],R=pi[r+5],z=w*R-T*S,I=z<0?Math.sqrt(T*T+w*w)-M:z>R*E?Math.sqrt(T*T+(w-E)*(w-E))-pi[r+2]:T*R+w*S-M;
    return k1=Math.max(I,pi[r+6]-w,w-E+pi[r+7]),I
  }
  if(p===yy){
    let E=u*pi[r],M=f*pi[r+1],_=h*pi[r+2],T=Math.sqrt(E*E+M*M+_*_);
    if(T<1e-9)return k1=-pi[r+3];
    let w=E*pi[r],S=M*pi[r+1],R=_*pi[r+2];
    return k1=T*(T-1)/Math.sqrt(w*w+S*S+R*R)
  }
  let d=pi[r+3],m=Math.abs(u)-pi[r]+d,x=Math.abs(f)-pi[r+1]+d,v=Math.abs(h)-pi[r+2]+d,y=m>0?m:0,b=x>0?x:0,g=v>0?v:0;
  return k1=Math.sqrt(y*y+b*b+g*g)+Math.min(Math.max(m,x,v),0)-d
}
var Iu=(n,e,t)=>{
  let i=t-Math.abs(n-e);
  return i<=0?n<e?n:e:(n<e?n:e)-i*i/(4*t)
},zr=new Float64Array(HE),UE=new Float64Array(ir),gy=new Float64Array(ir),xy=0;
function Rh(n,e,t,i=!1){
  xy++;
  for(let r=0;
  r<HE;
  r++)zr[r]=1e9;
  for(let r=0;
  r<ir;
  r++){
    let a=r*4,l=n-C1[a],c=e-C1[a+1],u=t-C1[a+2],f=Math.sqrt(l*l+c*c+u*u)-C1[a+3],h;
    f>nD?(h=f,i&&(UE[r]=f,gy[r]=f)):(h=WE(r,n,e,t),i&&(UE[r]=h,gy[r]=k1));
    let p=by[r];
    zr[p]=Iu(zr[p],h,v5[r])
  }
  let s=Iu(zr[ec],zr[Ja],sD);
  s=Iu(s,zr[py],oD);
  let o=Math.min(zr[1],zr[2],zr[3],zr[4]);
  return Iu(Iu(s,o,iD),zr[x5],rD)
}
var GE=[];
zu.forEach((n,e)=>{
  n.bone===l0.hand&&n.group!==Ja&&GE.push(e)
});
function Fr(n,e,t){
  let i=1e9,s=1e9;
  for(let o of GE){
    let r=WE(o,n,e,t);
    by[o]===x5?s=Iu(s,r,v5[o]):i=Iu(i,r,v5[o])
  }
  return Math.min(i,s)
}
function fy(n,e,t){
  let i=[n];
  for(;
  i[i.length-1]<e;
  )i.push(i[i.length-1]+t(i[i.length-1]));
  return Float64Array.from(i)
}
var hy=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],BE=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
function fD(n,e,t,i){
  let s=n.length,o=e.length,r=t.length,a=1,l=s,c=s*o,u=s*o*r,f=new Float32Array(u).fill(NaN),h=new Int32Array(u).fill(-1),p=new Float64Array(8),d=w=>{
    let S=f[w];
    if(S!==S){
      let R=w/c|0,z=w-R*c,I=z/s|0;
      S=Rh(n[z-I*s],e[I],t[R]),S===0&&(S=1e-9),f[w]=S
    }
    return S
  },m=hy.map(w=>w[0]*a+w[1]*l+w[2]*c),x=0,v=0,y=0;
  for(;
  n[x+1]<i[0];
  )x++;
  for(;
  e[v+1]<i[1];
  )v++;
  for(;
  t[y+1]<i[2];
  )y++;
  for(;
  v<o-2&&!(d(x+v*l+y*c)<0&&d(x+(v+1)*l+y*c)>0);
  )v++;
  let b=[],g=[],E=[x+v*l+y*c];
  for(;
  E.length;
  ){
    let w=E.pop();
    if(h[w]!==-1)continue;
    let S=w/c|0,R=w-S*c,z=R/s|0,I=R-z*s;
    if(I<0||z<0||S<0||I>=s-1||z>=o-1||S>=r-1){
      h[w]=-2;
      continue
    }
    let L=0;
    for(let H=0;
    H<8;
    H++)p[H]=d(w+m[H]),p[H]<0&&(L|=1<<H);
    if(L===0||L===255){
      h[w]=-2;
      continue
    }
    let U=0,k=0,C=0,A=0;
    for(let H=0;
    H<12;
    H++){
      let N=BE[H][0],Z=BE[H][1];
      if((L>>N&1)===(L>>Z&1))continue;
      let Q=p[N]/(p[N]-p[Z]),W=hy[N],J=hy[Z];
      U+=n[I+W[0]]+(n[I+J[0]]-n[I+W[0]])*Q,k+=e[z+W[1]]+(e[z+J[1]]-e[z+W[1]])*Q,C+=t[S+W[2]]+(t[S+J[2]]-t[S+W[2]])*Q,A++
    }
    h[w]=g.length,g.push(w),b.push(U/A,k/A,C/A);
    let F=(H,N,Z,Q)=>{
      let W=L>>H&1;
      return W!==(L>>N&1)||W!==(L>>Z&1)||W!==(L>>Q&1)
    };
    F(0,2,4,6)&&E.push(w-a),F(1,3,5,7)&&E.push(w+a),F(0,1,4,5)&&E.push(w-l),F(2,3,6,7)&&E.push(w+l),F(0,1,2,3)&&E.push(w-c),F(4,5,6,7)&&E.push(w+c)
  }
  let M=[],_=b,T=(w,S,R,z,I)=>{
    if(w<0||S<0||R<0||z<0)return;
    if(I){
      let k=S;
      S=z,z=k
    }
    let L=(_[w*3]-_[R*3])**2+(_[w*3+1]-_[R*3+1])**2+(_[w*3+2]-_[R*3+2])**2,U=(_[S*3]-_[z*3])**2+(_[S*3+1]-_[z*3+1])**2+(_[S*3+2]-_[z*3+2])**2;
    L<=U?M.push(w,S,R,w,R,z):M.push(w,S,z,S,R,z)
  };
  for(let w=0;
  w<g.length;
  w++){
    let S=g[w],R=f[S];
    R<0!=f[S+a]<0&&T(h[S],h[S-l],h[S-l-c],h[S-c],R>0),R<0!=f[S+l]<0&&T(h[S],h[S-a],h[S-a-c],h[S-c],R<0),R<0!=f[S+c]<0&&T(h[S],h[S-a],h[S-a-l],h[S-l],R>0)
  }
  return{
    pos:b,idx:M
  }
}
var hD=n=>{
  if(n>=1)return 0;
  if(n<=0)return 1;
  let e=1-n;
  return e*e*(3-2*e)
},nr=l0.count,Ql=new Float64Array(nr),g5=new Uint8Array(nr*nr);
{
  let n=(e,t)=>{
    g5[e*nr+t]=g5[t*nr+e]=1
  };
  for(let e=0;
  e<nr;
  e++)g5[e*nr+e]=1;
  n(l0.hand,l0.twist2);
  for(let e=0;
  e<5;
  e++){
    let t=[l0.hand,l0.helper(e,0),l0.digit(e,0),l0.helper(e,1),l0.digit(e,1),l0.helper(e,2),l0.digit(e,2)];
    for(let i=0;
    i<t.length;
    i++)for(let s=i+1;
    s<=i+2&&s<t.length;
    s++)n(t[i],t[s]);
    if(e>0&&e<4)for(let i of[l0.helper(e,0),l0.digit(e,0)])for(let s of[l0.helper(e+1,0),l0.digit(e+1,0)])n(i,s)
  }
}
var Pu=[1,2,3,4].map(n=>t0[n].base[0]),A1=[1,2,3,4].map(n=>t0[n].base[2]);
function dD(n){
  if(n<=Pu[0])return[Math.max(.3,1+(n-Pu[0])/.016),A1[0]];
  for(let e=0;
  e<3;
  e++)if(n<=Pu[e+1]){
    let t=(n-Pu[e])/(Pu[e+1]-Pu[e]);
    return[1+e+t,A1[e]+(A1[e+1]-A1[e])*t]
  }
  return[Math.min(4.7,4+(n-Pu[3])/.016),A1[3]]
}
var R1=[0,0,0,0];
function pD(n,e,t,i){
  let s=1e9;
  for(let o=0;
  o<3;
  o++){
    let r=Dr(n,o),a=Dr(n,o+1),l=a.x-r.x,c=a.y-r.y,u=a.z-r.z,f=l*l+c*c+u*u,h=((e-r.x)*l+(t-r.y)*c+(i-r.z)*u)/f;
    h=Math.max(o===0?-.5:0,Math.min(1,h));
    let p=e-r.x-l*h,d=t-r.y-c*h,m=i-r.z-u*h,x=Math.hypot(p,d,m);
    if(x<s){
      s=x;
      let v=Lr(n,o,0),y=Lr(n,o,1),b=x||1;
      R1[0]=(o>0?t0[n].len[0]:0)+(o>1?t0[n].len[1]:0)+h*t0[n].len[o],R1[1]=(p*y.x+d*y.y+m*y.z)/b,R1[2]=(p*v.x+d*v.y+m*v.z)/b
    }
  }
  return R1[3]=s,R1
}
var Qa=(n,e,t)=>(t=Math.min(1,Math.max(0,(t-n)/(e-n))),t*t*(3-2*t));
function dy(n,e,t){
  let i=(n-.066)/(Ah.end-.066),s=.0042*Math.exp(-Math.pow((n-.105)/.04,2)),o=.005*Qa(.19,.25,n)*(1-Qa(.33,.4,n)),r=Math.pow(Math.abs(Math.sin(Math.PI*n/.029+1.7*Math.sin(e+.5)+.8*Math.sin(2*e+1.3))),.6)*2-1.25,a=Math.pow(Math.abs(Math.sin(Math.PI*n/.036+1.9*Math.sin(e-.8)+.7*Math.sin(2*e))),.6)*2-1.25,l=Math.sin(n*38+2*Math.sin(e*2+1))+.6*Math.sin(3*e+n*23),c=.041+.015*Math.pow(Math.max(0,Math.min(1,i*1.9)),.8)+.0035*Qa(.3,.42,n)+.0022*Math.exp(-Math.pow((n-.08)/.012,2)),u=.0016*Math.exp(-Math.pow(Math.atan2(Math.sin(e+1.9),Math.cos(e+1.9))/.1,2));
  return t&&(t[0]=(s*r+o*a)/(s+o+8e-4)*.8+.1*l),c+s*r+o*a+.0015*l+u
}
function mD(n){
  let t=[],i=[0],s=[[.053,.0238,0],[.049,.0262,0],[.0462,.0318,0],[.0462,.0356,0],[.049,.0382,0],[.053,.0388,0],[.06,.0384,0],[.065,.0368,0]];
  for(let p of s)t.push(p);
  for(let p=.072;
  p<.3;
  p+=.0072)t.push([p,-1,0]);
  for(let p=.309;
  p<Ah.end-.02;
  p+=.015)t.push([p,-1,0]);
  let o=t.length,r=[Ah.end-.018,Ah.end-.006,Ah.end],a=n.pos.length/3,l=[],c=(p,d)=>{
    let[m,x]=t[p];
    if(x>=0){
      let y=Qa(.0262,.0356,x);
      return[Math.cos(d)*x*(1.4-.4*y),Math.sin(d)*x*(1-.1*y)+5e-4,m]
    }
    let v=dy(m,d,i)*(.9+.1*Qa(.066,.085,m));
    return[Math.cos(d)*v,Math.sin(d)*v*.9+5e-4,m]
  },u=(p,d,m,x,v)=>{
    n.pos.push(p[0],p[1],p[2]),n.nrm.push(d[0],d[1],d[2]),n.rest.push(p[0],p[1],p[2],1),n.hand.push(m,v,Math.sin(x),Math.cos(x));
    let y=Qa(.095,.165,m),b=Qa(.165,.235,m),g=Qa(Cu.fore-.045,Cu.fore+.045,m);
    n.si.push(l0.twist2,l0.twist1,l0.forearm,l0.upperArm),n.sw.push((1-y)*(1-g),y*(1-b)*(1-g),b*(1-g),g)
  };
  for(let p=0;
  p<o;
  p++)for(let d=0;
  d<24;
  d++){
    let m=d/24*Math.PI*2,x=c(p,m),y=c(p,m+.001),b=p<o-1?c(p+1,m):null,g=p>0?c(p-1,m):null,E=[y[0]-x[0],y[1]-x[1],y[2]-x[2]],M=b||x,_=g||x,T=[M[0]-_[0],M[1]-_[1],M[2]-_[2]],w=[E[1]*T[2]-E[2]*T[1],E[2]*T[0]-E[0]*T[2],E[0]*T[1]-E[1]*T[0]],S=Math.hypot(w[0],w[1],w[2])||1;
    w=w.map(R=>R/S),t[p][1]<0?dy(t[p][0],m,i):i[0]=0,u(x,w,t[p][0],m,i[0]),l.push(x)
  }
  for(let p=0;
  p<2;
  p++)for(let d=0;
  d<24;
  d++){
    let m=d/24*Math.PI*2,x=[.8,.42][p],v=dy(Ah.end-.02,m,null),y=[Math.cos(m)*v*x,Math.sin(m)*v*.9*x+5e-4,r[p]],b=[.55,.9][p],g=Math.sqrt(1-b*b);
    u(y,[Math.cos(m)*g,Math.sin(m)*g,b],r[p],m,0)
  }
  u([0,5e-4,r[2]],[0,0,1],r[2],0,0);
  let f=o+2,h=a+f*24;
  for(let p=0;
  p<f-1;
  p++)for(let d=0;
  d<24;
  d++){
    let m=a+p*24+d,x=a+p*24+(d+1)%24,v=m+24,y=x+24;
    n.idx.push(m,x,v,x,y,v)
  }
  for(let p=0;
  p<24;
  p++)n.idx.push(a+(f-1)*24+p,a+(f-1)*24+(p+1)%24,h)
}
var d5=null;
function My(n={}){
  if(d5&&!n.force)return d5;
  let e=performance.now();
  xy=0;
  let t=n.hxy||.0034,i=n.hzF||.0047,s=n.hzP||.006,o=n.hzC||.008,r=[1e9,1e9,1e9],a=[-1e9,-1e9,-1e9];
  for(let M of zu)for(let _=0;
  _<3;
  _++)r[_]=Math.min(r[_],M.bc[_]-M.br),a[_]=Math.max(a[_],M.bc[_]+M.br);
  let l=.006,c=fy(r[0]-l,a[0]+l,()=>t),u=fy(r[1]-l,a[1]+l,()=>t),f=fy(r[2]-l,a[2]+l,M=>M<-.022?i:M<.004?s:o),{
    pos:h,idx:p
  }=fD(c,u,f,[0,0,-.05]),d=h.length/3,m={
    pos:h,nrm:new Array(d*3),idx:p,si:new Array(d*4),sw:new Array(d*4),rest:new Array(d*4),hand:new Array(d*4)
  },x=6e-4,v=[0,0,0,0],y=[0,0,0,0],b=[0,0,0,0,0];
  for(let M=0;
  M<d;
  M++){
    let _=h[M*3],T=h[M*3+1],w=h[M*3+2],S=Rh(_+x,T-x,w-x),R=Rh(_-x,T-x,w+x),z=Rh(_-x,T+x,w-x),I=Rh(_+x,T+x,w+x),L=(S-R-z+I)/(4*x),U=(-S-R+z+I)/(4*x),k=(-S+R-z+I)/(4*x),C=L*L+U*U+k*k||1e-12,F=-((S+R+z+I)/4)/C,H=Math.abs(F)*Math.sqrt(C);
    H>.0012&&(F*=.0012/H),_+=L*F,T+=U*F,w+=k*F,h[M*3]=_,h[M*3+1]=T,h[M*3+2]=w;
    let N=Math.sqrt(C);
    L/=N,U/=N,k/=N,m.nrm[M*3]=L,m.nrm[M*3+1]=U,m.nrm[M*3+2]=k,Rh(_,T,w,!0),Ql.fill(0);
    let Z=0,Q=1e9;
    for(let G=0;
    G<ir;
    G++){
      let te=gy[G]/zu[G].R,oe=hD(te);
      oe>Ql[p5[G]]&&(Ql[p5[G]]=oe),te<Q&&(Q=te,Z=p5[G])
    }
    Ql[Z]<1e-4&&(Ql[Z]=1e-4);
    let W=0;
    for(let G=1;
    G<nr;
    G++)Ql[G]>Ql[W]&&(W=G);
    v.fill(-1),y.fill(0);
    for(let G=0;
    G<nr;
    G++){
      let te=g5[W*nr+G]?Ql[G]:0;
      if(te<=y[3])continue;
      let oe=3;
      for(;
      oe>0&&te>y[oe-1];
      )y[oe]=y[oe-1],v[oe]=v[oe-1],oe--;
      y[oe]=te,v[oe]=G
    }
    let J=y[0]+y[1]+y[2]+y[3]||1;
    for(let G=0;
    G<4;
    G++)m.si[M*4+G]=v[G]<0?0:v[G],m.sw[M*4+G]=y[G]/J
  }{
    let M=Array.from({
      length:d
    },()=>[]),_=new Set;
    for(let w=0;
    w<p.length;
    w+=3)for(let S=0;
    S<3;
    S++){
      let R=p[w+S],z=p[w+(S+1)%3],I=R<z?R*d+z:z*d+R;
      _.has(I)||(_.add(I),M[R].push(z),M[z].push(R))
    }
    let T=new Float64Array(nr);
    for(let w=0;
    w<(n.relax??3);
    w++){
      let S=m.si.slice(),R=m.sw.slice();
      for(let z=0;
      z<d;
      z++){
        T.fill(0);
        let I=M[z],L=1/I.length;
        for(let k=0;
        k<4;
        k++)T[S[z*4+k]]+=R[z*4+k];
        for(let k of I)for(let C=0;
        C<4;
        C++)T[S[k*4+C]]+=R[k*4+C]*L;
        v.fill(-1),y.fill(0);
        for(let k=0;
        k<nr;
        k++){
          let C=T[k];
          if(C<=y[3])continue;
          let A=3;
          for(;
          A>0&&C>y[A-1];
          )y[A]=y[A-1],v[A]=v[A-1],A--;
          y[A]=C,v[A]=k
        }
        let U=y[0]+y[1]+y[2]+y[3];
        for(let k=0;
        k<4;
        k++)m.si[z*4+k]=v[k]<0?0:v[k],m.sw[z*4+k]=y[k]/U
      }
    }
  }
  for(let M=0;
  M<d;
  M++){
    let _=h[M*3],T=h[M*3+1],w=h[M*3+2],S=m.nrm[M*3+1],R=0;
    b.fill(0);
    for(let A=0;
    A<4;
    A++){
      let F=m.si[M*4+A],H=m.sw[M*4+A];
      F>=5?b[F>=20?(F-20)/3|0:(F-5)/3|0]+=H:R+=H
    }
    let z=dD(_),I=(z[1]-w)*R,L=z[0]*R,U=S*R,k=Math.max(-1,Math.min(1,_/.045))*R,C=Math.max(-1,Math.min(1,_/.045));
    for(let A=0;
    A<5;
    A++)if(b[A]>0){
      let F=pD(A,_,T,w),H=F[1],N=F[2];
      if(A===0){
        let Z=Qa(.55,1.05,F[0]/t0[0].len[0]);
        H=S+(H-S)*Z,N=C+(N-C)*Z
      }
      I+=F[0]*b[A],L+=A*b[A],U+=H*b[A],k+=N*b[A]
    }
    m.rest[M*4]=_,m.rest[M*4+1]=T,m.rest[M*4+2]=w,m.rest[M*4+3]=0,m.hand[M*4]=I,m.hand[M*4+1]=L,m.hand[M*4+2]=U,m.hand[M*4+3]=k
  }{
    let M=new Int32Array(d),_=[];
    for(let S=0;
    S<d;
    S++)M[S]=S;
    let T=S=>{
      for(;
      M[S]!==S;
      )S=M[S]=M[M[S]];
      return S
    };
    for(let S=0;
    S<p.length;
    S+=3)for(let R=0;
    R<3;
    R++){
      let z=T(p[S+R]),I=T(p[S+(R+1)%3]);
      z!==I&&Math.hypot(h[z*3]-h[I*3],h[z*3+1]-h[I*3+1],h[z*3+2]-h[I*3+2])<25e-5&&(M[Math.max(z,I)]=Math.min(z,I))
    }
    let w=new Int32Array(d).fill(-1);
    for(let S=0;
    S<d;
    S++)T(S)===S&&(w[S]=_.length,_.push(S));
    if(_.length<d){
      let S=[];
      for(let R=0;
      R<p.length;
      R+=3){
        let z=w[T(p[R])],I=w[T(p[R+1])],L=w[T(p[R+2])];
        z!==I&&I!==L&&z!==L&&S.push(z,I,L)
      }
      p.length=0;
      for(let R of S)p.push(R);
      for(let[R,z]of[[h,3],[m.nrm,3],[m.si,4],[m.sw,4],[m.rest,4],[m.hand,4]]){
        for(let I=0;
        I<_.length;
        I++)for(let L=0;
        L<z;
        L++)R[I*z+L]=R[_[I]*z+L];
        R.length=_.length*z
      }
    }
  }
  let g=h.length/3,E=p.length/3;
  return mD(m),d5={
    position:Float32Array.from(m.pos),normal:Float32Array.from(m.nrm),skinIndex:Uint16Array.from(m.si),skinWeight:Float32Array.from(m.sw),rest:Float32Array.from(m.rest),hand:Float32Array.from(m.hand),index:Uint32Array.from(m.idx),vertexCount:m.pos.length/3,triCount:m.idx.length/3,gloveVerts:g,gloveTris:E,evals:xy,ms:performance.now()-e
  },d5
}
function qE(n){
  let e=Float32Array.from(n.position),t=Float32Array.from(n.normal),i=Uint32Array.from(n.index);
  for(let s=0;
  s<e.length;
  s+=3)e[s]=-e[s],t[s]=-t[s];
  for(let s=0;
  s<i.length;
  s+=3){
    let o=i[s+1];
    i[s+1]=i[s+2],i[s+2]=o
  }
  return{
    ...n,position:e,normal:t,index:i
  }
}
var D1=K,_y=St,ZE=Je,mi=(n,e,t)=>new D1(n,e,t);
function Ch(n,e,t){
  let i=e.clone().normalize(),s=t.clone().negate();
  s.addScaledVector(i,-s.dot(i)).normalize();
  let o=new D1().crossVectors(i,s);
  return{
    p:n.clone(),q:new _y().setFromRotationMatrix(new ZE().makeBasis(o,i,s))
  }
}
function z1(n,e,t,i,s,o,r,a){
  return mn(n.toArray(),[s,o,r],new _y().setFromRotationMatrix(new ZE().makeBasis(e,t,i)),a)
}
var XE=mi(0,1,0),nn={};
function tc(n){
  let e=mi(Math.cos(n.tilt),0,Math.sin(n.tilt)),t=mi(Math.sin(n.tilt),0,-Math.cos(n.tilt)),i=mi(...n.web),s=Math.cos(n.roll),o=Math.sin(n.roll),r=t.clone().multiplyScalar(s).addScaledVector(XE,-o),a=t.clone().multiplyScalar(-o).addScaledVector(XE,-s),l=n.roll>=0?i.clone():i.clone().addScaledVector(t,n.depth).addScaledVector(r,-n.depth),c=n.pad||[0,0,0];
  l.addScaledVector(e,-(n.drop||0)).addScaledVector(a,c[0]);
  let u=l.clone().addScaledVector(e,n.len/2-.004).addScaledVector(r,n.depth/2).addScaledVector(a,n.width/2),f=a.clone().negate(),h=[z1(u,e,f,r.clone().negate(),n.len/2,n.width/2,n.depth/2,n.round)];
  if(n.pad){
    let y=n.pad[2],b=n.len-.004-y;
    h.push(z1(l.clone().addScaledVector(e,y+b/2).addScaledVector(r,(n.depth+c[1])/2).addScaledVector(a,(n.width-c[0])/2),e,f,r.clone().negate(),b/2,(n.width+c[0])/2,(n.depth+c[1])/2,n.round+.003))
  }
  let p=e.clone().multiplyScalar(-Math.cos(n.rake)).addScaledVector(r,-Math.sin(n.rake)),d=r.clone().multiplyScalar(Math.cos(n.rake)).addScaledVector(e,-Math.sin(n.rake)),m=l.clone().addScaledVector(a,n.width/2).addScaledVector(e,-.004),x=(y,b)=>m.clone().addScaledVector(d,y).addScaledVector(p,b);
  h.push(z1(x((n.top[0]+n.top[1])/2,n.top[2]+n.top[3]/2),p.clone().negate(),f,d.clone().negate(),n.top[3]/2,n.topW/2,(n.top[1]-n.top[0])/2,.004)),h.push(vs(x(n.guard[0],n.guard[2]).toArray(),x(n.guard[1],n.guard[2]).toArray(),.0035));
  let v=x(n.trigger[0],n.trigger[1]);
  return{
    colliders:h,frame:Ch(m,p,d),trigger:[v.clone().addScaledVector(a,-.004).toArray(),v.clone().addScaledVector(a,.004).toArray()],a:e,f:r,n:a
  }
}
var YE=[.1,1.62,1.02,0],el=[1.55,1.78,1.08,0],gD=[.1,1.62,1.02,-.1],y5=[1.55,1.78,1.08,-.1],b5=d0({
  thumb:[1.3,0,0,1],index:[-.45,.1,.06,.36],middle:gD,ring:YE,little:YE
}),I1=tc({
  web:[-.0335,-.012,-.045],tilt:.22,roll:-.3,drop:.012,rake:.3,len:.094,width:.028,depth:.045,round:.009,top:[.012,.2,.005,.04],topW:.034,guard:[.036,.1,-.024],trigger:[.084,-.01]
}),jE=[1.3,.55,.6,-.1],wy=[.8,.1,.06,.36];
nn.rifle_grip={
  ...I1,about:"firing hand on an AR-style pistol grip, index straight along the receiver. Frame: origin at the top rear of the grip (where the web of the thumb sits), +Y up, -Z muzzle.",fit:{
    from:b5,to:d0({
      thumb:jE,index:wy,middle:y5,ring:el,little:el
    })
  }
};
nn.trigger={
  ...I1,about:"same grip with the index pad on the trigger (colliders include the trigger as a thin bar). setTrigger(0..1) pulls.",colliders:I1.colliders.concat([vs(I1.trigger[0],I1.trigger[1],.0032)]),fit:{
    from:d0({
      index:[-.25,.2,.1,.16]
    },b5),to:d0({
      thumb:jE,index:[.34,1.6,.95,.2],middle:y5,ring:el,little:el
    })
  }
};
var KE=tc({
  web:[-.0335,-.012,-.045],tilt:.16,roll:-.2,drop:.008,rake:.31,len:.1,width:.03,depth:.05,round:.011,top:[.012,.15,.004,.032],topW:.027,guard:[.04,.096,-.03],trigger:[.082,-.013]
});
nn.pistol_grip={
  ...KE,about:"high firing grip on a service pistol, index straight along the frame. Frame: origin at the top of the backstrap under the beavertail, +Y up, -Z muzzle.",fit:{
    from:b5,to:d0({
      thumb:[.95,.18,.22,.3],index:wy,middle:y5,ring:el,little:el
    })
  }
};
nn.slide_stop={
  ...KE,about:"pistol_grip with the thumb pressing the slide stop down (the lever sits on the left of the frame above the trigger).",fit:{
    from:b5,to:d0({
      thumb:[1.15,.52,.66,.34],index:wy,middle:y5,ring:el,little:el
    })
  }
};
{
  let n=tc({
    web:[-.0335,-.012,-.029],tilt:-.45,roll:0,drop:.016,pad:[.014,.017,.03],rake:.31,len:.1,width:.03,depth:.05,round:.014,top:[.012,.15,.004,.032],topW:.027,guard:[.04,.096,-.03],trigger:[.082,-.013]
  });
  nn.pistol_support={
    ...n,about:"support hand wrapped over the firing hand's fingers (the grip shape is padded by those fingers), thumb forward along the frame. Frame: the SAME part frame as pistol_grip (the pistol's tang), so both hands take one frame.",fit:{
      from:d0({
        thumb:[0,-.1,-.1,.7],fingers:[-.2,1.1,.6,0]
      }),to:d0({
        thumb:[.6,.2,.2,.7],fingers:el
      })
    }
  }
}{
  let n=mi(-.05,-.0315,-.078),e=mi(.042,-.0315,-.066),t=n.clone().sub(e).normalize(),i=mi(.1,-.5,-.86);
  i.addScaledVector(t,-i.dot(t)).normalize();
  let s=new D1().crossVectors(i,t);
  nn.foregrip={
    colliders:[vs(n.toArray(),e.toArray(),.0165),z1(n.clone().addScaledVector(t,.03),t,s,i,.021,.022,.1,.006)],frame:Ch(n.clone().addScaledVector(t,.009),t,i),about:"fist round a vertical foregrip. Frame: origin at the top of the grip where it meets the handguard, +Y up along the grip, -Z muzzle (the hand may be turned about +Y freely).",fit:{
      from:d0({
        thumb:[1.25,0,0,.85],fingers:[-.05,.04,.02,0]
      }),to:d0({
        thumb:[1.25,.55,.7,-.12],fingers:[1.5,1.8,1.1,-.02]
      })
    }
  }
}{
  let n=mi(0,-.0375,-.082);
  nn.handguard={
    colliders:[mn(n.toArray(),[.09,.0225,.0225],null,.012)],frame:Ch(n,mi(0,-1,0),mi(-1,0,0)),about:"support hand cupped under a ~45 mm handguard, fingers up the far side, thumb along the near side pointing at the muzzle. Frame: origin on the handguard's centre line under the middle of the palm, +Y up, -Z muzzle.",fit:{
      from:d0({
        thumb:[.25,-.1,-.2,1],fingers:[-.05,.04,.02,.04]
      }),to:d0({
        thumb:[1.2,.3,.35,1],fingers:[1.5,1.6,1,0]
      })
    }
  }
}{
  let n=mi(.004,-.1035,-.059);
  nn.mag_cup={
    colliders:[mn(n.toArray(),[.012,.09,.031],null,.003)],frame:Ch(mi(.004,-.0135,-.059),mi(0,-1,0),mi(0,0,-1)),about:"palm up under a magazine base plate, fingers up its front face, thumb up its side. Frame: origin at the centre of the base plate, +Y along the magazine toward the gun, -Z the magazine's front (bullet noses).",fit:{
      from:d0({
        thumb:[.9,0,0,.9],fingers:[.2,.05,.02,0]
      }),to:d0({
        thumb:[1.3,.3,.3,-.1],index:[1.42,.3,.2,0],middle:[1.6,.3,.2,0],ring:[1.6,.3,.2,0],little:[1.36,.34,.22,0]
      })
    }
  }
}{
  let e=mi(0,Math.cos(.95),Math.sin(.95)),t=mi(0,-Math.sin(.95),Math.cos(.95)),i=mi(-.006,-.05,-.088);
  nn.mag_pinch={
    colliders:[z1(i,mi(1,0,0),e,t,.09,.012,.031,.003)],frame:Ch(i,mi(-1,0,0),t.clone().negate()),about:"a magazine held by its flat sides between the thumb and the fingers. Frame: origin at the middle of the magazine body, +Y toward its feed lips, -Z its front.",fit:{
      from:d0({
        thumb:[.55,-.1,-.2,1],fingers:[.35,.1,.05,0]
      }),to:d0({
        thumb:[1.25,.5,.5,.1],fingers:[1.3,1.1,.6,0]
      })
    }
  }
}{
  let n=d0({
    fingers:[.3,1.25,.85,0]
  }),e=ra(n,tr()),t=e.j[5].clone().lerp(e.j[6],.62),i=e.j[9].clone().lerp(e.j[10],.62),s=mi(0,-1,0).applyQuaternion(e.q[4]),o=t.clone().addScaledVector(s,t0[1].rad[1]+.006),r=i.clone().addScaledVector(mi(0,-1,0).applyQuaternion(e.q[7]),t0[2].rad[1]+.006),a=r.clone().sub(o).normalize();
  o.addScaledVector(a,-.016),r.addScaledVector(a,.014);
  let l=o.clone().add(r).multiplyScalar(.5),c=mi(0,0,1).applyQuaternion(e.q[4]).negate();
  nn.charging_handle={
    colliders:[vs(o.toArray(),r.toArray(),.005)],frame:Ch(l,new D1().crossVectors(a,c),c.clone()),about:"index and middle fingers hooked over an AR charging handle, the others folded. Frame: origin at the middle of the handle, +Y up, -Z muzzle (rack by moving the hand along +Z of the part).",fit:{
      digits:[1,2],rest:d0({
        thumb:[.25,.2,.3,.45],ring:[1.3,1.55,.9,0],little:[1.3,1.5,.85,-.04]
      }),from:d0({
        fingers:[.3,.35,.2,0]
      }),to:d0({
        fingers:[.3,1.8,1.25,0]
      })
    }
  }
}
var $E=new _y,xD=new D1;
function M5(n,e,t,i,s){
  let o=nn[n];
  if(!o)throw new Error('weapon_hands: unknown grip "'+n+'"');
  return $E.copy(o.frame.q).invert(),s.copy(t).multiply($E),i.copy(xD.copy(o.frame.p).negate().applyQuaternion(s)).add(e),i
}
var vD={
  from:d0({
    thumb:[1.3,0,0,.95]
  },di.open),to:d0({
    thumb:[1.15,.75,.95,.1],index:[1.5,1.9,1.3,-.04],middle:[1.52,1.9,1.3,0],ring:[1.54,1.9,1.3,-.03],little:[1.56,1.9,1.3,-.08]
  })
};
function Ey(){
  let n={
    fist:Jl([],{
      ...vD,palm:Fr
    })
  };
  for(let e in nn)n[e]=Jl(nn[e].colliders,{
    ...nn[e].fit,palm:Fr
  });
  return n
}
function JE(n=Ey()){
  for(let e in n)di[e]=n[e];
  return di
}
var zy={};
ar(zy,{
  ARM:()=>Cu,BONE:()=>l0,BONE_NAMES:()=>T1,COLORS:()=>Ay,DEFAULT_POLE:()=>S5,DIGITS:()=>t0,DIGIT_NAMES:()=>Eh,GRIPS:()=>nn,LIMITS:()=>xs,POSES:()=>di,REST:()=>jl,SHOULDER:()=>er,TRIGGER_PULL:()=>oS,TWIST_SHARE:()=>Iy,WETNESS:()=>kh,WRIST_LIMITS:()=>sS,armGeometry:()=>aS,armMaterial:()=>lS,box:()=>mn,capsule:()=>vs,clampPose:()=>ly,createArm:()=>Fh,fitGrip:()=>rS,fitReferencePoses:()=>Ey,handSocket:()=>M5,lerpPose:()=>tn,limitViolation:()=>LE,makePose:()=>d0,mirrorColliders:()=>Lh,penetration:()=>Kl,selfPenetration:()=>wD,showcase:()=>TD,transformColliders:()=>Th
});
var Ay={
  olive:[.15,.156,.094],gusset:[.066,.071,.05],tan:[.33,.245,.14],tanDark:[.235,.172,.1],rubber:[.06,.062,.068],stitch:[.5,.44,.3],cuff:[.062,.066,.056],strap:[.036,.038,.04],tab:[.56,.15,.03],navy:[.046,.068,.106],hem:[.028,.04,.062],orange:[.5,.145,.028],refl:[.42,.42,.4]
},kh={
  value:.7
},ys=Ay,L1=t0.map(n=>[n.len[0],n.len[0]+n.len[1],n.total]),Ty=P1.web,yD=Ty.c.map((n,e)=>n-Ty.ab[e]*.009),Du=Ty.ab.map(n=>n*.018),bD=Du[0]*Du[0]+Du[1]*Du[1]+Du[2]*Du[2],nc=P1.guard.map(n=>[n.c[0],n.c[1],n.c[2],Math.cos(n.yaw),Math.sin(n.yaw),1/(n.r[0]+.001),1/(n.r[1]+.0035),1/(n.r[2]+.001)]),_5=[.0165,-.037,.02,.028],w5=[-.047,.0085,.22];