let api_key = 'ee180648d2e148f6aa0d5547dc776664';
let url = 'https://newsapi.org/v2/everything?q=';

window.addEventListener('load',()=>{
    fetchNews('India');
});

function addNews(abc){
    fetchNews(abc);
}

async function fetchNews(qurey){
    let res = await fetch(`${url}${qurey}&apiKey=${api_key}`);
    let data = await res.json();

    let articles = data.articles;
    
    extractElements(articles);
}

function extractElements(articles){
    const main = document.getElementById('main');
    const temp = document.getElementById('template');

    main.innerHTML = '';

    articles.forEach(element => {
        if(!element.urlToImage) return;
        const eleClone = temp.content.cloneNode(true);
        
        storeData(element,eleClone);
        
        main.appendChild(eleClone);
    });


}

function storeData(article,eleClone){
    const news_img = eleClone.querySelector('#news-img');
    news_img.style.backgroundImage = `url(${article.urlToImage})`

    const title = eleClone.querySelector('#title');
    title.innerHTML = `${article.author}`

    const para = eleClone.querySelector('#para');
    para.innerHTML = `${article.content}`
}

const btn = document.getElementById('btn');
btn.addEventListener('click',()=>{
    let query = document.getElementById('text').value;

    fetchNews(query);
})