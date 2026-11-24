
use('taller_noviembre_2026');

/*db.clientes.insertOne({
"nombre" : "Ana",
"edad"   : 20,
"cursos" : ["Javascript","Data"]
})*/

/*db.clientes.insertOne(
      {
        nombre: "Laura Pérez",
        email: "laura.perez@example.com",
        telefono: ["+34 600123456", "+34 699987654"],
        direcciones: [
          {
            tipo: "casa",
            calle: "Calle Mayor 123",
            ciudad: "Madrid",
            pais: "España"
          },
          {
            tipo: "trabajo",
            calle: "Av. de América 45",
            ciudad: "Madrid",
            pais: "España"
          }
        ],
        compras: [
          { producto: "Laptop", precio: 1200, fecha: "2024-03-15" },
          { producto: "Ratón", precio: 25, fecha: "2024-04-22" }
        ]
      }
    )*/

    /*  db.clientes.insertMany([
    {
      nombre: "Laura Gómez",
      email: "laura.gomez@example.com",
      telefono: ["+34 600123456", "+34 699987654"],
      direcciones: [
        {
          tipo: "casa",
          calle: "Calle Mayor 123",
          ciudad: "Madrid",
          pais: "España"
        },
        {
          tipo: "trabajo",
          calle: "Av. de América 45",
          ciudad: "Madrid",
          pais: "España"
        }
      ],
      compras: [
        { producto: "Laptop", precio: 1200, fecha: "2024-03-15" },
        { producto: "Ratón", precio: 25, fecha: "2024-04-22" }
      ]
    },
    {
      nombre: "Carlos Ruiz",
      email: "carlos.ruiz@example.com",
      telefono: ["+34 611234567"],
      direcciones: [
        {
          tipo: "casa",
          calle: "Calle de Alcalá 58",
          ciudad: "Madrid",
          pais: "España"
        }
      ],
      compras: []
    },
    {
      nombre: "María López",
      email: "maria.lopez@example.com",
      telefono: ["+34 612345678"],
      direcciones: [
        {
          tipo: "casa",
          calle: "Calle Princesa 10",
          ciudad: "Barcelona",
          pais: "España"
        }
      ],
      compras: [
        { producto: "Tablet", precio: 350, fecha: "2023-11-10" }
      ]
    },
    {
    nombre: "José Martínez",
      email: "jose.martinez@example.com",
      telefono: ["+34 613456789"],
      direcciones: [],
      compras: [
        { producto: "Monitor", precio: 200, fecha: "2024-05-01" },
        { producto: "Teclado", precio: 50, fecha: "2024-05-02" }
      ]
    },
    {
      nombre: "Ana Torres",
      email: "ana.torres@example.com",
      telefono: [],
      direcciones: [
        {
          tipo: "casa",
          calle: "Rambla Catalunya 33",
          ciudad: "Barcelona",
          pais: "España"
        }
      ],
      compras: []
    },
    {
      nombre: "David Fernández",
      email: "david.fernandez@example.com",
      telefono: ["+34 614567890"],
      direcciones: [
        {
          tipo: "trabajo",
          calle: "Paseo de Gracia 22",
          ciudad: "Barcelona",
          pais: "España"
        }
      ],
      compras: [
        { producto: "Auriculares", precio: 80, fecha: "2024-02-14" }
      ]
    },
    {
    nombre: "Lucía Navarro",
      email: "lucia.navarro@example.com",
      telefono: ["+34 615678901"],
      direcciones: [],
      compras: [
        { producto: "Smartphone", precio: 900, fecha: "2023-12-20" },
        { producto: "Cargador", precio: 30, fecha: "2024-01-05" }
      ]
    },
    {
      nombre: "Miguel Álvarez",
      email: "miguel.alvarez@example.com",
      telefono: [],
      direcciones: [],
      compras: []
    },
    {
      nombre: "Isabel Romero",
      email: "isabel.romero@example.com",
      telefono: ["+34 616789012"],
      direcciones: [
        {
          tipo: "casa",
          calle: "Gran Vía 80",
          ciudad: "Valencia",
          pais: "España"
        }
      ],
      compras: [
        { producto: "Impresora", precio: 150, fecha: "2024-06-01" }
      ]
    },
    {

      nombre: "Raúl Díaz",
      email: "raul.diaz@example.com",
      telefono: ["+34 617890123"],
      direcciones: [
        {
          tipo: "trabajo",
          calle: "Av. Constitución 100",
          ciudad: "Sevilla",
          pais: "España"
        }
      ],
      compras: []
    }
  ])*/

    /*db.clientes.find()*/
    /*db.clientes.find().limit(2)*/
    /*db.clientes.find({ nombre: "Laura Gómez" })*/
    /*db.clientes.find({ "direcciones.ciudad": "Barcelona" })*/

    /*db.clientes.find({"compras.precio": {$gte:350}})*/
    /*db.clientes.find({}, {"nombre":1 , "email": 1, _id: 0})*/
    /*db.clientes.find({}, {"nombre":1 , "compras": 1 , _id:0})*/
    /*db.clientes.find({}, {"direccion" : "España" },{"nombre" : 0, "direcciones.ciudad" : 0 , _id: 0})*/
    /*db.clientes.find({ "compras.precio": { $gt: 500 } })*/
    /*db.clientes.find({$or:[ {estado : false}, {antiguedad : 3}] })*/
    /*db.clientes.find().sort({"nombre" : -1})*/
    /*db.clientes.updateOne ({nombre: "Laura Gomez"}, {$set:{ email:"laura.nueva@example.com" }})*/
    /*db.clientes.updateOne({ nombre: "Laura Gómez" },{ $set: { email: "laura.nueva@example.com" } })*/

/*use('restaurants');*/

/*db.restaurants.find()*/
db.restaurants.find({}, { "restaurant_id ": 1, "name" : 1, "borough" : 1, "cuisine": 1})
db.restaurants.find({}, {"borough": "Bronx"}).limit(5)
db.restaurants.find({"address.coord.0": { $lt: -95.754168 }});