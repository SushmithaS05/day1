const express=require('express')

const app= express()
app.use(express.json());

app.get('/resume',
    (request,response)=>{
        const resume={
            'name':'sushmitha'


        }
        response.json(resume)
    })
app.get('/skills',
    (request,response)=>{
        const skills={

            'skills':['react','html']
        }
        response.json(skills)        
    })

app.get('/users/:userid',(request,response) =>{
    const userId=request.params.userid
    console.log(userId)
    response.send(200)
} )  


app.get('/login',(request,response) =>{
    const email=request.query.email;
    const password=request.query.password;
    console.log(email)
    console.log(password)
    response.send(200)
} )  


app.listen(3000,()=>{
    console.log('I have started')
})

app.post('/login',(request,response) =>{
    const email=request.body.email;
    const password=request.body.password;
    console.log(email)
    console.log(password)
    response.send(200)
} )  

app.listen(3000,()=>{
    console.log('I have started')
})