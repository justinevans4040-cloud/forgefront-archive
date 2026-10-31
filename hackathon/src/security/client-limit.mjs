// Direct socket identity only: loopback demo does not trust proxy headers.
export function createClientLimiter({maximum=240,windowMs=60000,now=Date.now,capacity=4096}={}){
 const clients=new Map();
 return req=>{
  const time=now(),identity=req.socket?.remoteAddress??'unknown';
  for(const [id,entry]of clients)if(time-entry.start>=windowMs)clients.delete(id);
  let entry=clients.get(identity);
  if(!entry){if(clients.size>=capacity)return {allowed:false,retryAfter:Math.ceil(windowMs/1000)};entry={start:time,count:0};clients.set(identity,entry);}
  return {allowed:++entry.count<=maximum,retryAfter:Math.max(1,Math.ceil((windowMs-(time-entry.start))/1000))};
 };
}
