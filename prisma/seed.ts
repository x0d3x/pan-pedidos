import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.orderStatusHistory.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.customerProduct.deleteMany()
  await prisma.product.deleteMany()
  await prisma.customer.deleteMany()
  await prisma.user.deleteMany()
  await prisma.businessSetting.deleteMany()

  // Settings
  await prisma.businessSetting.create({
    data: { id: 1, nextDayCutoffTime: "20:00", orderDaysAvailable: 7 }
  })

  // Admin User
  const adminUser = await prisma.user.create({
    data: {
      phone: "123456789",
      name: "Administrador",
      pin: "1234",
      role: "ADMIN"
    }
  })

  // Products
  const productsData = [
    { name: "Marraqueta", unitType: "unidad", displayOrder: 1 },
    { name: "Hallulla", unitType: "unidad", displayOrder: 2 },
    { name: "Baguette", unitType: "unidad", displayOrder: 3 },
    { name: "Pan Hamburguesa", unitType: "unidad", displayOrder: 4 },
    { name: "Pan Hot Dog", unitType: "unidad", displayOrder: 5 },
    { name: "Pan Brioche", unitType: "unidad", displayOrder: 6 },
    { name: "Pan de Molde Blanco", unitType: "bolsa", displayOrder: 7 },
    { name: "Pan de Molde Integral", unitType: "bolsa", displayOrder: 8 },
    { name: "Dobladita", unitType: "unidad", displayOrder: 9 },
    { name: "Pan Pita", unitType: "bolsa", displayOrder: 10 },
  ]
  const products: any[] = []
  for (const p of productsData) {
    products.push(await prisma.product.create({ data: p }))
  }

  // Customers
  const customersData = [
    { phone: "987654321", name: "Juan (El Molino)", businessName: "Restaurante El Molino", contactName: "Juan Pérez", address: "Av. Principal 123", pin: "1111" },
    { phone: "987654322", name: "María (La Central)", businessName: "Panadería La Central", contactName: "María González", address: "Calle 1 #456", pin: "2222" },
    { phone: "987654323", name: "Carlos (Burger King)", businessName: "Burger King Centro", contactName: "Carlos Rodríguez", address: "Plaza 789", pin: "3333" },
    { phone: "987654324", name: "Ana (Café París)", businessName: "Café París", contactName: "Ana Martínez", address: "Avenida 10 #12", pin: "4444" },
    { phone: "987654325", name: "Pedro (Hotel Sol)", businessName: "Hotel Sol", contactName: "Pedro Sánchez", address: "Playa 45", pin: "5555" },
  ]

  const customers: any[] = []
  for (const c of customersData) {
    const user = await prisma.user.create({
      data: { phone: c.phone, name: c.name, pin: c.pin, role: "CUSTOMER" }
    })
    const customer = await prisma.customer.create({
      data: {
        userId: user.id,
        businessName: c.businessName,
        contactName: c.contactName,
        phone: c.phone,
        address: c.address
      }
    })
    customers.push(customer)
  }

  // Assign Products to Customers
  // Customer 0: All except sweet
  await prisma.customerProduct.createMany({
    data: [0, 1, 2, 3, 4, 5].map(i => ({ customerId: customers[0].id, productId: products[i].id }))
  })
  // Customer 1: Only traditional
  await prisma.customerProduct.createMany({
    data: [0, 1, 8].map(i => ({ customerId: customers[1].id, productId: products[i].id }))
  })
  // Customer 2: Burger & Hot Dog
  await prisma.customerProduct.createMany({
    data: [3, 4, 5].map(i => ({ customerId: customers[2].id, productId: products[i].id }))
  })
  // Customer 3: Cafe stuff
  await prisma.customerProduct.createMany({
    data: [2, 6, 7, 9].map(i => ({ customerId: customers[3].id, productId: products[i].id }))
  })
  // Customer 4: Hotel (All)
  await prisma.customerProduct.createMany({
    data: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => ({ customerId: customers[4].id, productId: products[i].id }))
  })

  // Create some historic orders
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  // Order for tomorrow (Customer 0)
  const order1 = await prisma.order.create({
    data: {
      customerId: customers[0].id,
      targetDeliveryDate: tomorrow,
      status: "CONFIRMADO",
      notes: "Por favor dejar en la puerta de atrás",
      items: {
        create: [
          { productId: products[0].id, quantity: 50 },
          { productId: products[1].id, quantity: 30 },
          { productId: products[3].id, quantity: 20 },
        ]
      }
    }
  })

  // Order for tomorrow (Customer 2)
  const order2 = await prisma.order.create({
    data: {
      customerId: customers[2].id,
      targetDeliveryDate: tomorrow,
      status: "CONFIRMADO",
      items: {
        create: [
          { productId: products[3].id, quantity: 100 },
          { productId: products[4].id, quantity: 50 },
          { productId: products[5].id, quantity: 40 },
        ]
      }
    }
  })

  // Order for yesterday (Customer 1)
  const order3 = await prisma.order.create({
    data: {
      customerId: customers[1].id,
      targetDeliveryDate: yesterday,
      status: "DESPACHADO",
      items: {
        create: [
          { productId: products[0].id, quantity: 100 },
          { productId: products[1].id, quantity: 100 },
        ]
      }
    }
  })

  console.log("Database seeded successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
