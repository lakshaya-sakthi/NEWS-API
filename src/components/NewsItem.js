import React from 'react'

const NewsItem = ({title,description,image,url}) => {
  return (
    <div onClick={()=>window.open(url,"_blank")} style={{
        border:'1px solid grey',
        padding:'10px',
        cursor:'pointer'
    }}>
        <img src={image||'https://placehold.co/300x180'}
        alt='News'
        style={{width:'100%',height:'200px',objectFit:'cover'}} />
        <h4>{title}</h4>
        <p>{description||'No Description'}</p>
    </div>
  )
}

export default NewsItem