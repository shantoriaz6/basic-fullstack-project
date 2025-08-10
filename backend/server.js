import express from "express";
const app = express();

//app.get('/',(req,res)=>{
//    res.send("server is ready");
//})
//
//get a list of 5 jokes

app.get('/api/jokes',(req,res)=>{
    const jokes =
    [
  {
    "id": 1,
    "title": "Cache Crisis",
    "content": "Why did the developer go broke? Because he used up all his cache."
  },
  {
    "id": 2,
    "title": "Bug Magnet",
    "content": "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    "id": 3,
    "title": "Console Comfort",
    "content": "How do you comfort a JavaScript bug? You console it."
  },
  {
    "id": 4,
    "title": "React Breakup",
    "content": "Why did the React component break up with the Redux store? It felt too controlled."
  },
  {
    "id": 5,
    "title": "Stack Overflow Edition",
    "content": "What’s a backend developer’s favorite game? Call of Duty: Stack Overflow Edition."
  }
];
res.send(jokes);

});

const port = process.env.PORT ||3000;
app.listen(port,()=>{
    console.log(`serve at http://localhost:${port}`);
});
