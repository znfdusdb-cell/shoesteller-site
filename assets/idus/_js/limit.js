window.w=ms=>new Promise(r=>setTimeout(r,ms));
window.B=(k,root)=>[...(root||document).querySelectorAll('button')].filter(b=>b.innerText.trim().startsWith(k));
window.U=async(f,t=20000)=>{const e=Date.now()+t;while(Date.now()<e){const r=f();if(r)return r;await w(200)}throw Error('timeout '+f.toString().slice(0,60))};
window.put=(el,v)=>{const P=el.tagName=='TEXTAREA'?HTMLTextAreaElement:HTMLInputElement;Object.getOwnPropertyDescriptor(P.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))};
window.C=()=>[...document.querySelectorAll('.ProductFormCmsComponent')];
window.TB=k=>[...document.querySelectorAll('*')].filter(e=>e.children.length==0&&e.textContent.trim()==k&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().y<115&&!e.closest('.ProductFormCmsComponent')).slice(-1)[0];
window.SV=()=>B('저장').filter(b=>b.innerText.trim()=='저장'&&b.getBoundingClientRect().width>0).slice(-1)[0];
window.X=c=>c.querySelector('textarea:not([aria-hidden=true])');
window.seq=()=>C().map((c,i)=>i+':'+(X(c)?X(c).value.slice(0,16).replace(/\n/g,' '):c.querySelector('img')?'[img]':'[line]')).join(' | ');
window.HT='하루에 세 분의 주문만 받습니다';
window.TX='한 분 한 분의 퀄리티를 위해 하루 세 분만 주문을 받습니다. 발송까지 7일을 잡은 것도 같은 이유예요. 서두르지 않고 한 켤레씩 제대로 그려서, 주문 후 7일 안에 보내 드립니다.\n\n오늘 주문이 마감됐다면 다음 날 다시 찾아 주세요.';
window.openD=async()=>{B('수정하기')[0].click();await U(()=>C().length>0,30000);await w(1500);return seq()};
window.limit=async()=>{if(C().some(c=>X(c)&&X(c).value==HT))throw Error('already');
 let i=C().findIndex(c=>X(c)&&X(c).value.startsWith('받아 본 분들'));if(i<1)throw Error('no anchor '+i);const n=C().length;
 for(const [k,v] of [['타이틀',HT],['본문',TX],['구분선',null]]){const m=C().length;C()[i-1].click();await w(500);TB(k).click();await U(()=>C().length==m+1);await w(300);if(v){put(X(C()[i]),v);await w(300);if(X(C()[i]).value!=v)throw Error('put '+k)}else if(X(C()[i])||C()[i].querySelector('img'))throw Error('line pos');i++}
 if(C().length!=n+3)throw Error('count');return seq()};
window.saveD=async()=>{SV().click();await U(()=>!C().length);await w(1500);const b=B('국내 저장')[0];b.click();await U(()=>document.body.innerText.includes('저장이 완료'),20000);return 'SAVED'};
window.run=()=>{window.J={s:'run'};(async()=>{const a=await openD();const b=await limit();return a.length+'->'+b+' '+await saveD()})().then(r=>J.s='ok '+r,e=>J.s='ERR '+e.message)};
