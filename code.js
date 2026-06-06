const input = require("readline-sync");

let day = input.questionInt(
  "Choose Day:\n1. Monday\n2. Tuesday\n3. Wednesday\n4. Thursday\n5. Friday\n6. Saturday\n7. Sunday\n",
);

let meal = input.questionInt(
  "Choose Meal:\n1. Breakfast\n2. Lunch\n3. Dinner\n",
);

let items = [];
let totalPrice = 0;
let count, choice, qty;

// MONDAY
if (day == 1) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nMonday Breakfast\n1. Sandwich - Rs50\n2. Poha - Rs40\n3. Dosa - Rs60",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Sandwich x${qty}`);
        totalPrice += 50 * qty;
      } else if (choice == 2) {
        items.push(`Poha x${qty}`);
        totalPrice += 40 * qty;
      } else if (choice == 3) {
        items.push(`Dosa x${qty}`);
        totalPrice += 60 * qty;
      }
    }
  }

  // LUNCH
  else if (meal == 2) {
    console.log(
      "\nMonday Lunch\n1. Rajma Rice - Rs120\n2. Chole Bhature - Rs100\n3. Veg Thali - Rs140",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Rajma Rice x${qty}`);
        totalPrice += 120 * qty;
      } else if (choice == 2) {
        items.push(`Chole Bhature x${qty}`);
        totalPrice += 100 * qty;
      } else if (choice == 3) {
        items.push(`Veg Thali x${qty}`);
        totalPrice += 140 * qty;
      }
    }
  }

  // DINNER
  else if (meal == 3) {
    console.log(
      "\nMonday Dinner\n1. Paneer Curry - Rs150\n2. Dal Makhani - Rs130\n3. Noodles - Rs110",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Paneer Curry x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 2) {
        items.push(`Dal Makhani x${qty}`);
        totalPrice += 130 * qty;
      } else if (choice == 3) {
        items.push(`Noodles x${qty}`);
        totalPrice += 110 * qty;
      }
    }
  }
}

// TUESDAY
if (day == 2) {
  if (meal == 1) {
    console.log(
      "\nTuesday Breakfast\n1. Idli Sambar - Rs50\n2. Upma - Rs45\n3. Aloo Paratha - Rs55",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Idli Sambar x${qty}`);
        totalPrice += 50 * qty;
      } else if (choice == 2) {
        items.push(`Upma x${qty}`);
        totalPrice += 45 * qty;
      } else if (choice == 3) {
        items.push(`Aloo Paratha x${qty}`);
        totalPrice += 55 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nTuesday Lunch\n1. Fried Rice - Rs130\n2. Kadhi Chawal - Rs125\n3. Paneer Thali - Rs150",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Fried Rice x${qty}`);
        totalPrice += 130 * qty;
      } else if (choice == 2) {
        items.push(`Kadhi Chawal x${qty}`);
        totalPrice += 125 * qty;
      } else if (choice == 3) {
        items.push(`Paneer Thali x${qty}`);
        totalPrice += 150 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nTuesday Dinner\n1. Shahi Paneer - Rs145\n2. Pizza - Rs170\n3. Biryani - Rs200",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Shahi Paneer x${qty}`);
        totalPrice += 145 * qty;
      } else if (choice == 2) {
        items.push(`Pizza x${qty}`);
        totalPrice += 170 * qty;
      } else if (choice == 3) {
        items.push(`Biryani x${qty}`);
        totalPrice += 200 * qty;
      }
    }
  }
}

// WEDNESDAY
if (day == 3) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nWednesday Breakfast\n1. Bread Butter - Rs35\n2. Dosa - Rs60\n3. Poha - Rs40",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Bread Butter x${qty}`);
        totalPrice += 35 * qty;
      } else if (choice == 2) {
        items.push(`Dosa x${qty}`);
        totalPrice += 60 * qty;
      } else if (choice == 3) {
        items.push(`Poha x${qty}`);
        totalPrice += 40 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nWednesday Lunch\n1. Veg Pulao - Rs120\n2. Chole Rice - Rs110\n3. Veg Thali - Rs140",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Veg Pulao x${qty}`);
        totalPrice += 120 * qty;
      } else if (choice == 2) {
        items.push(`Chole Rice x${qty}`);
        totalPrice += 110 * qty;
      } else if (choice == 3) {
        items.push(`Veg Thali x${qty}`);
        totalPrice += 140 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nWednesday Dinner\n1. Manchurian - Rs150\n2. Paneer Tikka - Rs170\n3. Noodles - Rs120",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Manchurian x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 2) {
        items.push(`Paneer Tikka x${qty}`);
        totalPrice += 170 * qty;
      } else if (choice == 3) {
        items.push(`Noodles x${qty}`);
        totalPrice += 120 * qty;
      }
    }
  }
}

// THURSDAY
if (day == 4) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nThursday Breakfast\n1. Upma - Rs45\n2. Sandwich - Rs50\n3. Poha - Rs40",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Upma x${qty}`);
        totalPrice += 45 * qty;
      } else if (choice == 2) {
        items.push(`Sandwich x${qty}`);
        totalPrice += 50 * qty;
      } else if (choice == 3) {
        items.push(`Poha x${qty}`);
        totalPrice += 40 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nThursday Lunch\n1. Rajma Rice - Rs120\n2. Chole Bhature - Rs100\n3. Veg Thali - Rs140",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Rajma Rice x${qty}`);
        totalPrice += 120 * qty;
      } else if (choice == 2) {
        items.push(`Chole Bhature x${qty}`);
        totalPrice += 100 * qty;
      } else if (choice == 3) {
        items.push(`Veg Thali x${qty}`);
        totalPrice += 140 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nThursday Dinner\n1. Shahi Paneer - Rs150\n2. Dal Makhani - Rs130\n3. Naan - Rs30",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Shahi Paneer x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 2) {
        items.push(`Dal Makhani x${qty}`);
        totalPrice += 130 * qty;
      } else if (choice == 3) {
        items.push(`Naan x${qty}`);
        totalPrice += 30 * qty;
      }
    }
  }
}

// FRIDAY
if (day == 5) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nFriday Breakfast\n1. Paratha - Rs50\n2. Dosa - Rs60\n3. Sandwich - Rs50",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Paratha x${qty}`);
        totalPrice += 50 * qty;
      } else if (choice == 2) {
        items.push(`Dosa x${qty}`);
        totalPrice += 60 * qty;
      } else if (choice == 3) {
        items.push(`Sandwich x${qty}`);
        totalPrice += 50 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nFriday Lunch\n1. Veg Thali - Rs140\n2. Rajma Rice - Rs120\n3. Paneer Thali - Rs150",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Veg Thali x${qty}`);
        totalPrice += 140 * qty;
      } else if (choice == 2) {
        items.push(`Rajma Rice x${qty}`);
        totalPrice += 120 * qty;
      } else if (choice == 3) {
        items.push(`Paneer Thali x${qty}`);
        totalPrice += 150 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nFriday Dinner\n1. Butter Chicken - Rs180\n2. Naan - Rs30\n3. Dal Makhani - Rs130",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Butter Chicken x${qty}`);
        totalPrice += 180 * qty;
      } else if (choice == 2) {
        items.push(`Naan x${qty}`);
        totalPrice += 30 * qty;
      } else if (choice == 3) {
        items.push(`Dal Makhani x${qty}`);
        totalPrice += 130 * qty;
      }
    }
  }
}
// SATURDAY
if (day == 6) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nSaturday Breakfast\n1. Chole Kulche - Rs80\n2. Poha - Rs40\n3. Dosa - Rs60",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Chole Kulche x${qty}`);
        totalPrice += 80 * qty;
      } else if (choice == 2) {
        items.push(`Poha x${qty}`);
        totalPrice += 40 * qty;
      } else if (choice == 3) {
        items.push(`Dosa x${qty}`);
        totalPrice += 60 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nSaturday Lunch\n1. Paneer Thali - Rs150\n2. Fried Rice - Rs130\n3. Veg Pulao - Rs120",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Paneer Thali x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 2) {
        items.push(`Fried Rice x${qty}`);
        totalPrice += 130 * qty;
      } else if (choice == 3) {
        items.push(`Veg Pulao x${qty}`);
        totalPrice += 120 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nSaturday Dinner\n1. Pizza - Rs180\n2. Manchurian - Rs150\n3. Noodles - Rs120",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Pizza x${qty}`);
        totalPrice += 180 * qty;
      } else if (choice == 2) {
        items.push(`Manchurian x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 3) {
        items.push(`Noodles x${qty}`);
        totalPrice += 120 * qty;
      }
    }
  }
}

// SUNDAY
if (day == 7) {
  // BREAKFAST
  if (meal == 1) {
    console.log(
      "\nSunday Breakfast\n1. Aloo Paratha - Rs60\n2. Sandwich - Rs50\n3. Idli Sambar - Rs50",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Aloo Paratha x${qty}`);
        totalPrice += 60 * qty;
      } else if (choice == 2) {
        items.push(`Sandwich x${qty}`);
        totalPrice += 50 * qty;
      } else if (choice == 3) {
        items.push(`Idli Sambar x${qty}`);
        totalPrice += 50 * qty;
      }
    }
  } else if (meal == 2) {
    console.log(
      "\nSunday Lunch\n1. Special Thali - Rs180\n2. Paneer Thali - Rs150\n3. Veg Pulao - Rs120",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Special Thali x${qty}`);
        totalPrice += 180 * qty;
      } else if (choice == 2) {
        items.push(`Paneer Thali x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 3) {
        items.push(`Veg Pulao x${qty}`);
        totalPrice += 120 * qty;
      }
    }
  } else if (meal == 3) {
    console.log(
      "\nSunday Dinner\n1. Biryani - Rs200\n2. Shahi Paneer - Rs150\n3. Naan - Rs30",
    );

    count = input.questionInt("How many different items do you want (1-3)? ");

    for (let i = 1; i <= count; i++) {
      choice = input.questionInt(`Choose item ${i}: `);
      qty = input.questionInt("Enter quantity: ");

      if (choice == 1) {
        items.push(`Biryani x${qty}`);
        totalPrice += 200 * qty;
      } else if (choice == 2) {
        items.push(`Shahi Paneer x${qty}`);
        totalPrice += 150 * qty;
      } else if (choice == 3) {
        items.push(`Naan x${qty}`);
        totalPrice += 30 * qty;
      }
    }
  }
}

console.log("\n----- BILL -----");

for (let item of items) {
  console.log(item);
}

console.log("Total Price: Rs" + totalPrice);

let paid = input.questionInt("\nEnter amount paid: ");

while (paid < totalPrice) {
  let remaining = totalPrice - paid;

  console.log("Remaining Amount: Rs" + remaining);

  let extra = input.questionInt("Enter remaining amount: ");

  paid += extra;
}

console.log("Payment Successful!");

if (paid > totalPrice) {
  console.log("Change Returned: Rs" + (paid - totalPrice));
}
