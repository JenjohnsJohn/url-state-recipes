export function filters(input){
  const params=new URLSearchParams(input);
  const page=Number(params.get('page'));
  return {page:Number.isSafeInteger(page)&&page>0?page:1,tags:[...new Set(params.getAll('tag').filter(Boolean))].sort()};
}
export function query({page,tags}){
  const p=new URLSearchParams();
  if(page!==1)p.set('page',String(page));
  for(const value of tags)p.append('tag',value);
  return p.toString();
}
