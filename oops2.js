
class MobileShop {
    constructor() {
        this.mobiles = [];
    }

    addMobiles (mobile) {
        this.mobiles.push(mobile);
    }
    // removeMobile (mobile) {
    //     this.mobiles.indexOf(mobile);
    //     this.mobiles.splice(index, 1);
        
    // }
    listAllMobiles () {
        this.mobiles.forEach(function (mb, index) {
            console.log(` ${index + 1}) ${mb.brand} - ${mb.model} - ${mb.price} - ${mb.color}`);
        }
        )

    }
}

class Mobile {
  constructor(brand, model, price, color) {
    this.id = Math.floor(Math.random() * 100000);
    this.brand = brand;
    this.model = model;
    this.price = price;
      this.color = color;
      this.sims = []
  }

    getMobileInfo () {
        console.log(`${this.brand} - ${TouchList.model} = ${
        this.price} - ${this.color}`);
    }
    
    insertSim (sim) {
        if (this.sim.length === 2) {
            console.log("Sorry you already  have 2 sims installed. ");
            return;
        }
        this.sims.push(sim);
    }
}

class Sim {
    constructor(brand, balance) {
        this.brand = brand;
        this.balance = balance;
    }
    addBalance (balance) {
        if (balance > 0) {
            console.log("to add balnce give amount greater than 0"); 
            return;
        }
        this.balance += balance;
    }


}

let myMobileShop = new MobileShop();
let samsung = new Mobile("Samsung", "Galaxy S23 ultra", 120000, "black");

let tatadocomo = new Sim("Tata docomo", 300);

samsung.insertSim(tatadocomo);
myMobileShop.addMobiles(samsung);
