export function load<T>(key:string,fallback:T):T{try{const value=localStorage.getItem(`thaaymadi-${key}`);return value?JSON.parse(value) as T:fallback;}catch{return fallback;}}
export function save<T>(key:string,value:T){localStorage.setItem(`thaaymadi-${key}`,JSON.stringify(value));}
function openDatabase(){return new Promise<IDBDatabase>((resolve,reject)=>{const request=indexedDB.open('thaaymadi-prototype',1);request.onupgradeneeded=()=>request.result.createObjectStore('files');request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function fileWrite(operation:(store:IDBObjectStore)=>void){const db=await openDatabase();return new Promise<void>((resolve,reject)=>{const tx=db.transaction('files','readwrite');operation(tx.objectStore('files'));tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error);};tx.onabort=()=>{db.close();reject(tx.error);};});}
export function storeFile(id:string,file:File){return fileWrite(store=>store.put(file,id));}
export function removeFile(id:string){return fileWrite(store=>store.delete(id));}
export function clearFiles(){return fileWrite(store=>store.clear());}
export async function getFile(id:string){const db=await openDatabase();return new Promise<File|undefined>((resolve,reject)=>{const tx=db.transaction('files');const req=tx.objectStore('files').get(id);req.onsuccess=()=>resolve(req.result as File|undefined);req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();});}
