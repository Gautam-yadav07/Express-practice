import express from 'express'


const app = express();


// built in middleware function
app.use(express.json())
app.use(express.urlencoded())


//Application middleware

app.use((req, res,next)=>{
  console.log("Application middleware")

  // throw new Error("Something went wront")
  // next(err)   // error propogate
  next()
})




// app.use((req, res, next)=>{
//   setTimeout(()=>{
//     console.log("Async")
//   },6000)

//   next()
// })




app.use((req, res,next)=>{
  console.log("Application middleware 2")
  next()   //control pass to next middlware
})





app.use("/user", (req, res, next)=>{
  console.log("route specific middleware")
  next()
})




// error middleware
app.use((err, req, res, next)=>{
   console.log(err.message)
   res.status(500).send("Error middleware")
})





app.get('/', (req, res) => {
    res.send('Home page');
});

app.get("/user", (req, res)=>{
  res.redirect("/product")
 res.send("User Route")
})



app.get("/product", (req, res, next)=>{
  res.send("Product route")
  // next()
  next('route')
},
(req, res)=>{
    console.log("This will skip")
})


app.get("/product", (req, res, next)=>{
  console.log("Next Route")
})



const Port = 5000
app.listen(Port,() => {
  console.log(`Server is running on Port ${Port}`)
})