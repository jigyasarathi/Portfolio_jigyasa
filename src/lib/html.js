export const esc=t=>String(t||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const store=(k,v)=>{try{return v===undefined?localStorage[k]:localStorage[k]=v}catch(e){}};
