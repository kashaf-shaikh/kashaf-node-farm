'use strict';

// * Blocking, synchronous way.
/*
const textIn = fs.readFileSync('./txt/input.txt','utf-8');
console.log(textIn);

const textOut = `This is what we know about the avacado: ${textIn}.\nCreated on ${Date.now()}`;
fs.writeFileSync('./txt/output.txt',textOut);
console.log('File Written!');
*/
// * Non-Blocking ,asynchronous Way.   CallBack Hell
/*
fs.readFile("./txt/start.txt", "utf-8", (err, data) => {
  fs.readFile(`./txt/${data}.txt`, "utf-8", (err, data2) => {
    console.log(data2);
    fs.readFile(`./txt/append.txt`, "utf-8", (err, data3) => {
      console.log(data3);
      fs.writeFile("./txt/final.txt", `${data2}\n${data3}`, "utf-8", (err) => {
        console.log(`Your file has been written :D`);
      });
    });
  });
});
console.log("Reading File...");
*/

// * Create our First Node js Server.
// core Modules.
const fs = require('fs');
const http = require('http');
const url = require('url');

// Local Module
const replaceTemplate = require('./modules/replaceTemplate');

// external Module.
const slugify = require('slugify');
const strict = require('assert/strict');

// * We will not read file again and agian .
const data = fs.readFileSync('./dev-data/data.json', 'utf-8');
const dataObj = JSON.parse(data); //Array of objects.

const tempOverview = fs.readFileSync(
  `${__dirname}/templates/template-overview.html`,
  'utf-8',
);
const tempCard = fs.readFileSync(
  `${__dirname}/templates/template-card.html`,
  'utf-8',
);
const tempProduct = fs.readFileSync(
  `${__dirname}/templates/template-product.html`,
  'utf-8',
);

//slugify
const slugs = dataObj.map((card) =>
  slugify(card.productName, { lower: true, strict: true }),
);
console.log(slugs);

const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);

  // *OverView Page
  if (pathname === '/' || pathname === '/overview') {
    const cardsHtml = dataObj
      .map(function (card) {
        return replaceTemplate(tempCard, card);
      })
      .join('');

    const output = tempOverview.replaceAll('{%PRODUCT_CARDS%}', cardsHtml);
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end(output);

    // *Product Page
  } else if (pathname === '/product') {
    res.writeHead(200, { 'content-type': 'text/html' });
    const product = dataObj[query.id];
    const output = replaceTemplate(tempProduct, product);
    res.end(output);

    // * API
  } else if (pathname === '/api') {
    res.writeHead(200, 'OKK', { 'content-type': 'application/json' });
    res.end(data);

    // *Not Found
  } else {
    res.writeHead(404, 'Page is Not Found By Kashaf.', {
      'content-type': 'text/html',
      'demo-header-kashaf': 'shaikh',
    });
    res.end('<h1>Page Not Found!</h1>');
  }
});

// server.listen(8000, '127.0.0.1', () => {
//   console.log(`server is running on http://localhost:${8000}`);
// });
const PORT = process.env.PORT || 8000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
