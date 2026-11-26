// function must return single element 
// <> </> : fragments can be used to group elements 
// component- any js returns html directory
// component can be called as html tag
// the tag must be closed
//component first character must be capital
// 
function Hello(args){
  return (
    <>              
      <h1>{args.name}</h1>
      <img 
      src={args.imageUrl} 
      alt={args.name}
       style={{ height: "100px" , width: "75px" }}
       />
      <h2>Rs.{args.price}</h2>
      <h3>Author {args.author}</h3>
      <h4> Rating: {args.rating}</h4>
    </>
    
  );
}



export default function App(){
  const books = 
    [
  {
    "name": "The Alchemist",
    "author": "Paulo Coelho",
    "price": 299,
    "rating": 4.5,
    "imageUrl": "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"
  },
  {
    "name": "Atomic Habits",
    "author": "James Clear",
    "price": 499,
    "rating": 4.8,
    "imageUrl": "https://m.media-amazon.com/images/I/81wgcld4wxL.jpg"
  },
  {
    "name": "Rich Dad Poor Dad",
    "author": "Robert T. Kiyosaki",
    "price": 349,
    "rating": 4.6,
    "imageUrl": "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg"
  },
  {
    "name": "The Psychology of Money",
    "author": "Morgan Housel",
    "price": 399,
    "rating": 4.7,
    "imageUrl": "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg"
  },
  {
    "name": "Ikigai",
    "author": "Hector Garcia and Francesc Miralles",
    "price": 299,
    "rating": 4.3,
    "imageUrl": "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg"
  },
  {
    "name": "Deep Work",
    "author": "Cal Newport",
    "price": 450,
    "rating": 4.5,
    "imageUrl": "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg"
  },
  {
    "name": "Think and Grow Rich",
    "author": "Napoleon Hill",
    "price": 250,
    "rating": 4.2,
    "imageUrl": "https://m.media-amazon.com/images/I/71UypkUjStL.jpg"
  },
  {
    "name": "The Subtle Art of Not Giving a F*ck",
    "author": "Mark Manson",
    "price": 399,
    "rating": 4.1,
    "imageUrl": "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg"
  },
  {
    "name": "Harry Potter and the Philosopher's Stone",
    "author": "J.K. Rowling",
    "price": 499,
    "rating": 4.8,
    "imageUrl": "https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg"
  },
  {
    "name": "The 7 Habits of Highly Effective People",
    "author": "Stephen R. Covey",
    "price": 450,
    "rating": 4.6,
    "imageUrl": "https://m.media-amazon.com/images/I/71UwSHSZRnS.jpg"
  }

  ]
  return ( 
  <>
  <h1>Hello React</h1> 
  <Hello name="Let us C" price="355" author="Yashwant Knitkar"/>
    <Hello name="Let us WE" price="755" author="Ramu PocheWala"/>
    <Hello {...books[0]} />
   {
    books.map((item)=><Hello {...item}/>)
   }
   </>


  );
}



