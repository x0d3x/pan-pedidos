-- Seed data for D1

-- Settings
INSERT INTO "BusinessSetting" ("id", "nextDayCutoffTime", "orderDaysAvailable") VALUES (1, '20:00', 7);

-- Admin user
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('admin-001', 'ADMIN', '123456789', 'Administrador', '1234', 1);

-- Customer users
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('user-001', 'CUSTOMER', '987654321', 'Restaurante El Molino', '0000', 1);
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('user-002', 'CUSTOMER', '987654322', 'Panadería La Central', '0000', 1);
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('user-003', 'CUSTOMER', '987654323', 'Burger King Centro', '0000', 1);
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('user-004', 'CUSTOMER', '987654324', 'Café París', '0000', 1);
INSERT INTO "User" ("id", "role", "phone", "name", "pin", "isActive") VALUES ('user-005', 'CUSTOMER', '987654325', 'Hotel Sol', '0000', 1);

-- Customers
INSERT INTO "Customer" ("id", "userId", "businessName", "contactName", "phone", "address", "isActive") VALUES ('cust-001', 'user-001', 'Restaurante El Molino', 'Juan Pérez', '987654321', 'Av. Principal 123', 1);
INSERT INTO "Customer" ("id", "userId", "businessName", "contactName", "phone", "address", "isActive") VALUES ('cust-002', 'user-002', 'Panadería La Central', 'María González', '987654322', 'Calle 1 #456', 1);
INSERT INTO "Customer" ("id", "userId", "businessName", "contactName", "phone", "address", "isActive") VALUES ('cust-003', 'user-003', 'Burger King Centro', 'Carlos Rodríguez', '987654323', 'Plaza 789', 1);
INSERT INTO "Customer" ("id", "userId", "businessName", "contactName", "phone", "address", "isActive") VALUES ('cust-004', 'user-004', 'Café París', 'Ana Martínez', '987654324', 'Avenida 10 #12', 1);
INSERT INTO "Customer" ("id", "userId", "businessName", "contactName", "phone", "address", "isActive") VALUES ('cust-005', 'user-005', 'Hotel Sol', 'Pedro Sánchez', '987654325', 'Playa 45', 1);

-- Products
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-001', 'Marraqueta', 'unidad', 1, 1);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-002', 'Hallulla', 'unidad', 1, 2);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-003', 'Baguette', 'unidad', 1, 3);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-004', 'Pan Hamburguesa', 'unidad', 1, 4);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-005', 'Pan Hot Dog', 'unidad', 1, 5);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-006', 'Pan Brioche', 'unidad', 1, 6);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-007', 'Pan de Molde Blanco', 'bolsa', 1, 7);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-008', 'Pan de Molde Integral', 'bolsa', 1, 8);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-009', 'Dobladita', 'unidad', 1, 9);
INSERT INTO "Product" ("id", "name", "unitType", "isActive", "displayOrder") VALUES ('prod-010', 'Pan Pita', 'bolsa', 1, 10);

-- Customer Products (El Molino: products 1-6)
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-001');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-002');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-003');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-004');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-005');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-001', 'prod-006');

-- Customer Products (La Central: 1,2,9)
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-002', 'prod-001');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-002', 'prod-002');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-002', 'prod-009');

-- Customer Products (Burger King: 4,5,6)
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-003', 'prod-004');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-003', 'prod-005');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-003', 'prod-006');

-- Customer Products (Café París: 3,7,8,10)
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-004', 'prod-003');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-004', 'prod-007');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-004', 'prod-008');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-004', 'prod-010');

-- Customer Products (Hotel Sol: all)
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-001');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-002');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-003');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-004');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-005');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-006');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-007');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-008');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-009');
INSERT INTO "CustomerProduct" ("customerId", "productId") VALUES ('cust-005', 'prod-010');

-- Sample orders (for tomorrow's date dynamically set via SQL date functions)
INSERT INTO "Order" ("id", "customerId", "targetDeliveryDate", "status", "notes", "createdAt", "updatedAt") VALUES ('order-001', 'cust-001', DATE('now', '+1 day'), 'CONFIRMADO', 'Dejar en puerta trasera', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO "Order" ("id", "customerId", "targetDeliveryDate", "status", "notes", "createdAt", "updatedAt") VALUES ('order-002', 'cust-003', DATE('now', '+1 day'), 'CONFIRMADO', NULL, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
INSERT INTO "Order" ("id", "customerId", "targetDeliveryDate", "status", "notes", "createdAt", "updatedAt") VALUES ('order-003', 'cust-002', DATE('now', '-1 day'), 'DESPACHADO', NULL, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Order items
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-001', 'order-001', 'prod-001', 50);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-002', 'order-001', 'prod-002', 30);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-003', 'order-001', 'prod-004', 20);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-004', 'order-002', 'prod-004', 100);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-005', 'order-002', 'prod-005', 50);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-006', 'order-002', 'prod-006', 40);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-007', 'order-003', 'prod-001', 100);
INSERT INTO "OrderItem" ("id", "orderId", "productId", "quantity") VALUES ('item-008', 'order-003', 'prod-002', 100);
