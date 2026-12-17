function print(text) {
    console.log(text);
    const out = document.getElementById("output");
    if (out) out.textContent += text + "\n";
  }
  function Entity() {}
  Entity.prototype.describe = function () {
    return `${this.constructor.name}: ${JSON.stringify(this)}`;
  };
  Entity.prototype.printInfo = function () {
    print(this.describe());
  };
  function Product(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
  }
  Product.prototype = Object.create(Entity.prototype);
  Product.prototype.constructor = Product;
  Product.prototype.describe = function () {
    return `Товар: ${this.name} | ${this.price} грн | категорія: ${this.category}`;
  };
  function Order() {
    this.products = [];
    this.totalPrice = 0;
  }
  Order.prototype = Object.create(Entity.prototype);
  Order.prototype.constructor = Order;
  Order.prototype.addProduct = function (product) {
    this.products.push(product);
    this.totalPrice += product.price;
  };
  Order.prototype.describe = function () {
    const names = this.products.map((p) => p.name).join(", ") || "порожньо";
    return `Замовлення: [${names}] | загальна сума: ${this.totalPrice} грн`;
  };
  function Customer(name) {
    this.name = name;
    this.orders = [];
  }
  Customer.prototype = Object.create(Entity.prototype);
  Customer.prototype.constructor = Customer;
  Customer.prototype.addOrder = function (order) {
    this.orders.push(order);
  };
  Customer.prototype.showOrders = function () {
    print(`Замовлення клієнта ${this.name}:`);
    if (this.orders.length === 0) {
      print("  Замовлень немає");
      return;
    }
    this.orders.forEach((order, i) => {
      print(`  ${i + 1}. ${order.describe()}`);
    });
  };
  Customer.prototype.describe = function () {
    return `Клієнт: ${this.name} | кількість замовлень: ${this.orders.length}`;
  };
  const laptop = new Product("Ноутбук", 32000, "Електроніка");
  const mouse = new Product("Миша", 800, "Аксесуари");
  const book = new Product("JavaScript для початківців", 450, "Книги");
  const order1 = new Order();
  order1.addProduct(laptop);
  order1.addProduct(mouse);
  const order2 = new Order();
  order2.addProduct(book);
  const customer = new Customer("Іван Петренко");
  customer.addOrder(order1);
  customer.addOrder(order2);
  print("-- Товари --");
  laptop.printInfo();
  mouse.printInfo();
  book.printInfo();
  print("\n-- Замовлення --");
  order1.printInfo();
  order2.printInfo();
  print("\n-- Клієнт --");
  customer.printInfo();
  customer.showOrders();
  print("\n-- Перевірка прототипного наслідування --");
  print(`laptop instanceof Entity: ${laptop instanceof Entity}`);
  print(`Object.getPrototypeOf(Product.prototype) === Entity.prototype: ${Object.getPrototypeOf(Product.prototype) === Entity.prototype}`);
  print(`Загальна сума order1: ${order1.totalPrice} грн`);