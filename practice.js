const slugify = require("slugify");
const text = 'My new Product & $ is Avacardo GOOD!';
const slug =  slugify(text,{lower:true,replacement:'_'});
console.log(slug);

   