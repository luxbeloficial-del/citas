(function(w){var n=navigator,z='',c,p='',g,r,V={es:1,en:1,pt:1,fr:1},M={
MX:'Mexico_City Monterrey Tijuana Cancun Merida Hermosillo Chihuahua Mazatlan Matamoros Ciudad_Juarez Ojinaga Bahia_Banderas Ensenada',CO:'Bogota',AR:'Buenos_Aires Cordoba Salta Jujuy Tucuman Catamarca La_Rioja San_Juan Mendoza San_Luis Rio_Gallegos Ushuaia',CL:'Santiago Punta_Arenas Coyhaique Easter',PE:'Lima',EC:'Guayaquil Galapagos',VE:'Caracas',GT:'Guatemala',HN:'Tegucigalpa',SV:'El_Salvador',NI:'Managua',CR:'Costa_Rica',PA:'Panama',DO:'Santo_Domingo',BO:'La_Paz',PY:'Asuncion',UY:'Montevideo',PR:'Puerto_Rico',CU:'Havana',ES:'Madrid Canary Ceuta',
BR:'Sao_Paulo Fortaleza Recife Bahia Belem Manaus Cuiaba Campo_Grande Porto_Velho Boa_Vista Rio_Branco Maceio Araguaina Noronha Santarem Eirunepe',PT:'Lisbon Madeira Azores',FR:'Paris Reunion Martinique Guadeloupe Cayenne',
US:'New_York Chicago Denver Los_Angeles Phoenix Anchorage Detroit Honolulu Boise Indianapolis Louisville Juneau',CA:'Toronto Vancouver Edmonton Winnipeg Halifax Montreal St_Johns Regina',GB:'London',IE:'Dublin',AU:'Sydney Melbourne Brisbane Perth Adelaide Darwin Hobart',NZ:'Auckland'}
try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}c=z.split('/').pop();if(/Argentina/.test(z))p='AR';else if(/Indiana|Kentucky|North_Dakota/.test(z))p='US'
if(!p)for(g in M)if((' '+M[g]+' ').indexOf(' '+c+' ')>=0)p=g
// Donde se habla un solo idioma manda el país; en los demás, el idioma del celular
var h=(n.languages&&n.languages.length?n.languages:[n.language||'']).map(function(x){return x.slice(0,2).toLowerCase()}).filter(function(x){return V[x]})[0]
var a=p=='BR'||p=='PT'?'pt':p=='FR'?'fr':/^(MX|CO|AR|CL|PE|EC|VE|GT|HN|SV|NI|CR|PA|DO|BO|PY|UY|PR|CU|ES)$/.test(p)?'es':h||'en',s
try{s=localStorage.getItem('luxbel-idioma')}catch(e){}var l=V[s]?s:a
r={es:/^(MX|CO|AR|CL|PE|EC|VE|GT|HN|SV|NI|CR|PA|DO|BO|PY|UY|PR|CU|ES|US)$/.test(p)?p:'MX',en:/^(GB|CA|AU|IE|NZ)$/.test(p)?p:'US',pt:p=='PT'?p:'BR',fr:p=='CA'?p:'FR'}[l]
w.IDI={l:l,auto:!V[s],auto1:a,pais:p,loc:l+'-'+r,h24:l=='pt'||l=='fr'||/^(ES|AR|CL|UY|PY|BR|PT|FR|GB)$/.test(p)}
var t=/*T*/{}[l]||{};w.tr=function(x){return t[x]||x}
w.trae1=function(q){var i=document.createTreeWalker(document.querySelector(q),4),x;while(x=i.nextNode())if(t[x.data])x.data=t[x.data]}
if(l!='es'){document.documentElement.lang=w.IDI.loc;document.title=w.tr(document.title);document.write('<script defer src="/*B*/js/idiomas/'+l+'.js"><\/script>')}})(window);
