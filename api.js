const exp = require("express");
const appobj = exp();

const villageData=[{
    "id":1,
    "name":"amnour",
    "people":4000,
    "area":"500 km"

}]

appobj.use(exp.json());
appobj.get("/village",(req,res)=>{
    res.status(200).json(villageData);
})

appobj.post("/userpost",(req,res)=>{
    const{id,name,people,area}=req.body;
    const newVillageData={id,name,people,area};
    villageData.push(newVillageData);
    res.json({"msg":"vilage data update success"});
})

appobj.put("/userUpdate/:id",(req,res)=>{
    const {id}= req.params;
    const {name,people,area}=req.body;
    const villageUpdate=villageData.find(vilage => vilage.id===parseInt(id));
    if(villageUpdate){
        villageUpdate.name=name;
        villageUpdate.people=people;
        villageUpdate.area=area;
        res.json({"msg":"vilage data update success",villageData:villageUpdate})
    }
    else{
       res.json(villageData); 
    }
    
})

appobj.delete("/deleteUser/:id",(req,res)=>{
    const id=req.params;
    const villageUpdate=villageData.find(vilage => vilage.id===parseInt(id));
    if(villageUpdate){
        res.json({"msg":"vilage data delete success",villageData:villageUpdate})
    }
    else{
       res.json(villageData); 
    }

})


appobj.listen(7000, () => {
    console.log("Welcome ");
});



















































// appobj.use(exp.json());
// appobj.get("/name", (req, res) => {
//     res.status(200).json(
//         {
//             "id": 1,
//             "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
//             "price": 109.95,
//             "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
//             "category": "men's clothing",
//         });
// });

// appobj.post("/users",(req,res)=>{
//     const {name,age,address}=req.body;
//     res.status(200).json({
//         "Name":name,
//         "Age":age,
//         "Address":address
//     });
// });

// appobj.put("/userupdate/:id",(req,res)=>{
//     const id=req.params.id;
//     res.status(201).json({
//         "name":"rajmohan",
//         "id":id
//     });
// });

// appobj.delete("/userdelete/:id",(req,res)=>{
//     const id=req.params.id;
//     res.status(200).json({
//         "id":id,
//         "msg":"user are deleted !"
//     })
// })