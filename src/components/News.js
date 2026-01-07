import React,{useEffect,useState} from 'react';
import NewsItem from './NewsItem';
const News = ({category}) => {
    //Create a state to store the news articles
    const[article,setArticle]=useState([]);
    //useEffect() runs when the category changes
    useEffect(()=>{
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=5865f6ec29c94de7a6127a66cbe489bb`)
        .then(res=>res.json())
        .then(data=>{
            setArticle(data.articles || []);
        })
        .catch(err=>console.error(err));
    },[category]);
  return (
    <div>
        <p>{category} News</p>
        <div style={{display:"grid",
        gridTemplateColumns:"repeat(4,1fr)",
        gap:"20px"
        }}>

            {article.map((news,index)=>(
                <NewsItem
                // key={index}
                title={news.title}
                description={news.description}
                image={news.urlToImage}
                url={news.url}
                />
            ))}
        </div>
    </div>
  )
}

export default News