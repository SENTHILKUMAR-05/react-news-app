import { useEffect, useState } from "react"
import { Badge } from "react-bootstrap"
import NewsList from "./NewsList";


const News = ({categories}) => {
    const [articles,setarticals]=useState([]);

    useEffect(()=> {
        let url =`https://newsapi.org/v2/top-headlines?country=us&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;
        
       

        fetch(url)   //  JAVA script pre defined function to request url
        .then(response => response.json()) // To convert the data from url to json format
        .then(data=> setarticals(data.articles))  // Assign the data to the articles variable by using set functions.
        .then(err =>console.error("Error in Fetching:",err) )
 
    },[categories])

  

  return (
    <div>
      
      <h3 className="text-center mt-3">Latest <span>
         <Badge bg="success">News</Badge> </span>
        </h3>
    {/* Map function to pass all my data in an array */}
      
    {articles.map(
        (news , index) => {   //news-just variable , index - normal index.

        return < NewsList key={index} 
        title={news.title}
        description={news.description}
        src={news.urlToImage}
        url={news.url} 

        />
        
    }
    )}

    </div>
  )
}

export default News
