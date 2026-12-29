const replaceTemplate = (temp,product)=>{
let output = temp.replaceAll('{%PRODUCTNAME%}', product.productName);
  output = output.replaceAll('{%IMAGE%}', product.image)
  output = output.replaceAll('{%PRICE%}', product.price)
  output = output.replaceAll('{%FROM%}', product.from)
  output = output.replaceAll('{%NUTRIENTS%}', product.nutrients)
  output = output.replaceAll('{%QUANTITY%}', product.quantity)
  output = output.replaceAll('{%DESCRIPTIONS%}', product.description)
  output = output.replaceAll('{%ID%}', product.id)

  
  if(!product.organic) output = output.replace(/{%NOT_ORGANIC%}/g, 'not-organic');
  return output;
}

module.exports = replaceTemplate;