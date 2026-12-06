// Bounded deterministic educational calculations. No model-generated code or eval.
export function calculate(operation,values){
 if(!Array.isArray(values)||values.length<1||values.length>64||!values.every(v=>typeof v==='number'&&Number.isFinite(v)&&Math.abs(v)<=1e100))throw new TypeError('bounded finite values required');
 let result;
 switch(operation){
  case 'sum':result=values.reduce((a,b)=>a+b,0);break;
  case 'mean':result=values.reduce((a,b)=>a+b,0)/values.length;break;
  case 'median':{const s=[...values].sort((a,b)=>a-b),i=Math.floor(s.length/2);result=s.length%2?s[i]:(s[i-1]+s[i])/2;break;}
  case 'population-variance':{const m=values.reduce((a,b)=>a+b,0)/values.length;result=values.reduce((a,b)=>a+(b-m)**2,0)/values.length;break;}
  case 'independent-uncertainty':if(values.some(x=>x<0))throw new RangeError('nonnegative uncertainties required');result=Math.hypot(...values);break;
  default:throw new RangeError('unsupported operation');
 }
 if(!Number.isFinite(result))throw new RangeError('nonfinite result');
 return {operation,result,count:values.length,status:'deterministic-calculation',assumptions:operation==='independent-uncertainty'?'Independent standard uncertainties, same units, unit sensitivity coefficients.':'Numeric inputs supplied by caller; no physical measurement or unit conversion.'};
}
