const express = require('express');
const app=express();
app.use(express.json());

let events =[]

events.push(
    {
    title:'devhost',
    desc:'technical event organized by sosc',
    image:'devhost.jpeg',
    date:'06-11-2025',
    capacity:500
})

events.push({
    title:'aerophelia',
    desc:'aeromodelling event organized by challengers',
    image:'aero.jpeg',
    date:'06-11-2025',
    capacity:500
})

events.push({
    title:'ssth',
    desc:'event organized by ssth',
    image:'ssth.jpeg',
    date:'06-11-2025',
    capacity:500
})

events.push({
    title:'src',
    desc:'event organized by src',
    image:'src.jpeg',
    date:'06-11-2025',
    capacity:500
})

//console.log(events);

events=events.filter((events)=>events.title!='ssth')
//console.log(events);

let eventIndex=events.findIndex((events)=>events.title=='src')
events[eventIndex]={
    title:'robotic src',
    desc:'event organized by src',
    image:'src.jpeg',
    date:'06-11-2025',
    capacity:500
}
//console.log(events);

app.get('/events',(req,res)=>{
    res.json(events)
})

app.post('/events',(req,res)=>{
    const title=req.body.title;
    const desc=req.body.desc;
    const image=req.body.image;
    const date=req.body.date;
    const capacity=req.body.capacity;
    console.log(title,desc,image,date,capacity);
    res.send(200);
})

// {
//     "title":"ssth",
//     "desc":"event organized by ssth",
//     "image":"ssth.jpeg",
//     "date":"06-11-2025",
//     "capacity":500
// }

app.put('/events/:eventtitle',(req,res)=>{
    let eventIndex=events.findIndex((events)=>events.title==req.params.eventtitle)
    events[eventIndex]=req.body;
    console.log(events);
    res.send(200);
})

app.delete('/events/:eventtitle',(req,res)=>{
    let eventindex=events.findIndex((events)=>events.title==req.params.eventtitle)
    events=events.filter((events)=>events.title!=eventindex)
    console.log(events);
    res.send(200);
})

app.listen(3000,()=>{
    console.log('server started');
});