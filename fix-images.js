const fs = require('fs');

async function replaceImages() {
    const getImages = async (q) => {
        const res = await fetch('https://unsplash.com/napi/search/photos?query=' + q + '&per_page=5');
        const data = await res.json();
        return data.results.map(r => r.urls.regular);
    };

    const jeans = await getImages('jeans');
    const shirts = await getImages('shirt');
    const tshirts = await getImages('tshirt');

    let productsCode = fs.readFileSync('src/data/products.ts', 'utf8');

    const allImgs = [
        jeans[0], jeans[1], jeans[2],
        shirts[0], shirts[1], shirts[2],
        tshirts[0], tshirts[1], tshirts[2]
    ];

    let imgIndex = 0;
    productsCode = productsCode.replace(/https:\/\/images\.unsplash\.com\/photo-[a-z0-9-]+[^\"]+/g, () => {
        return allImgs[imgIndex++];
    });

    fs.writeFileSync('src/data/products.ts', productsCode);

    let pageCode = fs.readFileSync('src/app/page.tsx', 'utf8');
    imgIndex = 3; // use the 4th item for categories ideally
    pageCode = pageCode.replace(/https:\/\/images\.unsplash\.com\/photo-[a-z0-9-]+[^\"]+/g, () => {
        const url = imgIndex < 6 ? (imgIndex === 3 ? jeans[3] : imgIndex === 4 ? shirts[3] : tshirts[3]) : tshirts[4];
        imgIndex++;
        return url;
    });
    fs.writeFileSync('src/app/page.tsx', pageCode);

    console.log('Done replacing images');
}
replaceImages();
