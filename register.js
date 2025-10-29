const express = require('express');
const app=express();
app.use(express.json());

let events =[]
let registration=[]
events.push(
    {
    title:'devhost',
    desc:'technical event organized by sosc',
    image:'devhost.jpeg',
    date:'06-11-2025',
    capacity:1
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

    events.push(title,desc,image,date,capacity)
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


//registration 

app.get('/register',(req,res)=>{
    res.json(registration)
})

app.post('/register', (req, res) => {
  const name = req.body.name;
  const phone = req.body.phone;
  const event = req.body.event;

  const cur = events.find(ev => ev.title === event);
  const count = registration.filter(reg => reg.event === event).length;

  if (count >= cur.capacity) {
    return res.json('Event is full');
  }

  registration.push({ name, phone, event });
  console.log(name, phone, event);

  return res.send('done');
});

app.put('/register/:user',(req,res)=>{
    const name=req.params.user
    let index=registration.findIndex((registration)=>registration.name==name)
    registration[index]=req.body;
    console.log(registration);
    res.send(200);
})


app.get('/register/:user',(req,res)=>{
    const name=req.params.user
    const target=registration.find((registration)=>registration.name==name);
    if(!target){console.log('not found');}
    res.json(target)
})

app.delete('/register/:user',(req,res)=>{
    const name=req.params.user
    const target=registration.find((registration)=>registration.name==name);
    if(!target){console.log('not found');}
    res.json(target)
})
app.listen(3000,()=>{
    console.log('server started');
});