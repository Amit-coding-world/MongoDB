use("CrudDb")

db.createCollection("courses")
// console.log(db)

// db.courses.insertOne({
//     name:"rahul is a web dev free",
//     price:0,
//     assignment:12,
//     projects: 54
// })
// db.courses.insertMany( 
//     {
//     name:"anil is a web dev free",
//     price:0,
//     assignment:12,
//     projects: 5
// },{
//     name:"amt is a web dev free",
//     price:0,
//     assignment:12,
//     projects: 4
// },{
//     name:"mit is a web dev free",
//     price:0,
//     assignment:12,
//     projects: 0
// }
// )

            //Read

// let a= db.courses.find({price:0})

// console.log(a.count())
// console.log(a.toArray())

// let b= db.courses.findOne({price:0})
// console.log(b)

        //Update


// db.courses.updateOne({price:0},{$set:{price: 100}})
// db.courses.updateMany({price:0},{$set:{price: 1000}})


        //Delete

// db.courses.deleteOne({price:100})
// db.courses.deleteMany({price:100})
