// GitHub Pages serves the interface; the existing clinic Worker owns all data.
const backend="https://clinic-record-accuracy.kyle-george-1801.chatgpt.site";
export function clinicFetch(path:string,init:RequestInit={}){
 const github=location.hostname==="neomematrix.github.io";
 if(!github)return fetch(path,init);
 const storageKey="homestead-clinic-workspace-v1";
 let key=localStorage.getItem(storageKey);
 if(!key){key=crypto.randomUUID();localStorage.setItem(storageKey,key);}
 const shared=localStorage.getItem("homestead-clinic-shared-workspace-v1");
 const headers=new Headers(init.headers);headers.set("X-Clinic-Demo-Key",shared||key);
 return fetch(backend+"/api/github/"+path.replace(/^\/api\//,""),{...init,headers,credentials:"omit"});
}

// A team workspace key is a randomly generated capability, not a public constant.
export function joinClinicWorkspace(key:string){
 if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(key))throw new Error("Enter a valid team workspace key.");
 localStorage.setItem("homestead-clinic-shared-workspace-v1",key.toLowerCase());
 location.reload();
}
export function leaveClinicWorkspace(){localStorage.removeItem("homestead-clinic-shared-workspace-v1");location.reload();}
