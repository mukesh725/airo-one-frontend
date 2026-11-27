/**
 * AIRO Essentials — Full Blinkit Product Catalog & Foodtown Sticky-Department Storefront
 * Renders 17 Blinkit departments, sticky left sidebar with scroll-spy, horizontal carousels,
 * live search, and Blinkit ADD/stepper controls synced with AppState.cart in js/app.js.
 */

const BLINKIT_DEPARTMENTS = [
  {
    "id": "dairy-bread-eggs",
    "name": "Dairy, Bread & Eggs",
    "subtitle": "Fresh milk, toned & full cream, buffalo A2 milk & daily dairy",
    "products": [
      {
        "id": "bl-101",
        "name": "Heritage Daily Health Toned Milk",
        "weight": "500 ml",
        "price": 33,
        "mrp": 33,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/62f53af6-6b73-4c65-9df1-40021dc711a4.png"
      },
      {
        "id": "bl-102",
        "name": "Amul Taaza Toned Milk",
        "weight": "500 ml",
        "price": 31,
        "mrp": 31,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5734b087-3ad9-485f-bbe2-52079cd9e35d.png"
      },
      {
        "id": "bl-103",
        "name": "Amul Gold Full Cream Milk",
        "weight": "500 ml",
        "price": 39,
        "mrp": 39,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/628c97e0-5ed4-425d-a667-1d3bfa6f0bde.png"
      },
      {
        "id": "bl-104",
        "name": "Heritage Full Cream Milk",
        "weight": "500 ml",
        "price": 45,
        "mrp": 45,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/4881cd31-5320-4b3f-b917-7c5f0923362e.png"
      },
      {
        "id": "bl-105",
        "name": "Arokya Toned Milk",
        "weight": "500 ml",
        "price": 32,
        "mrp": 32,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9e524796-126f-4427-8005-b0fee5fe4029.png"
      },
      {
        "id": "bl-106",
        "name": "Heritage Special Long Life Milk (90 Days Shelf Life)",
        "weight": "450 ml",
        "price": 33,
        "mrp": 34,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/4b3b0e9c-731c-45c9-bffa-fb75a4f59aeb.png"
      },
      {
        "id": "bl-107",
        "name": "Country Delight Buffalo Milk",
        "weight": "450 ml",
        "price": 59,
        "mrp": 62,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/6e7eba87-a136-409a-9aab-7022ca4051be.png"
      },
      {
        "id": "bl-108",
        "name": "Arokya Full Cream Milk",
        "weight": "500 ml",
        "price": 45,
        "mrp": 45,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/14116e92-4c91-48a6-b73d-f53c1ee618da.png"
      },
      {
        "id": "bl-109",
        "name": "Amul Buffalo A2 Milk",
        "weight": "500 ml",
        "price": 45,
        "mrp": 45,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1ded64a0-9f20-4a1d-8211-156f221b377b.png"
      },
      {
        "id": "bl-110",
        "name": "Godrej Jersey Toned Milk - 14g Protein",
        "weight": "500 ml",
        "price": 32,
        "mrp": 33,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786843918347-183.png"
      }
    ]
  },
  {
    "id": "vegetables-fruits",
    "name": "Fruits & Vegetables",
    "subtitle": "Daily farm-fresh veggies, leafy greens, herbs & seasonal fruits",
    "products": [
      {
        "id": "bl-111",
        "name": "Coriander Bunch (Kottimeera)",
        "weight": "100 g",
        "price": 13,
        "mrp": 16,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/cc8401ed-66f1-4d31-9e89-d5eace0a9665.png"
      },
      {
        "id": "bl-112",
        "name": "Green Chilli (Mirapakaya)",
        "weight": "100 g",
        "price": 12,
        "mrp": 14,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9b4cd95e-3f9e-4305-92a0-16d9875c6b4d.png"
      },
      {
        "id": "bl-113",
        "name": "Potato (Bangala Dumpa)",
        "weight": "1 kg",
        "price": 34,
        "mrp": 43,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1779767007480-819.png"
      },
      {
        "id": "bl-114",
        "name": "Onion (Ulligadda)",
        "weight": "1 kg",
        "price": 66,
        "mrp": 75,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f53c1ea1-cfa0-438b-a14c-b4f5ebeed7dd.png"
      },
      {
        "id": "bl-115",
        "name": "Desi Tomato",
        "weight": "500 g",
        "price": 29,
        "mrp": 37,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/27a22d9c-469e-483d-bebf-7a2b1e86a64c.png"
      },
      {
        "id": "bl-116",
        "name": "Orange Carrot",
        "weight": "500 g",
        "price": 25,
        "mrp": 30,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1779793527760-106.png"
      },
      {
        "id": "bl-117",
        "name": "Brown Coconut (Kobbarikaya)",
        "weight": "1 pc",
        "price": 45,
        "mrp": 57,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/b27395a2-a1dc-45ca-8fe2-a3f7dce31272.png"
      },
      {
        "id": "bl-118",
        "name": "Karpooravalli Banana (Aratipandu)",
        "weight": "500 g",
        "price": 54,
        "mrp": 66,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778572786367-454.png"
      },
      {
        "id": "bl-119",
        "name": "Nagpur Orange (Narinja Pandu)",
        "weight": "500 g",
        "price": 51,
        "mrp": 62,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9a665ac6-4d81-4513-bf60-bfb553a630b3.png"
      },
      {
        "id": "bl-120",
        "name": "Daily Apple",
        "weight": "500 g",
        "price": 128,
        "mrp": 166,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/327e0746-9ff0-4be3-8595-ba6504490aee.png"
      },
      {
        "id": "bl-121",
        "name": "Green Kiwi",
        "weight": "3 pcs",
        "price": 104,
        "mrp": 124,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/d354b145-e461-41ef-9a1e-e23e13612d19.png"
      },
      {
        "id": "bl-122",
        "name": "Kiran Watermelon",
        "weight": "2 kg",
        "price": 95,
        "mrp": 110,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1775916344446-149.png"
      }
    ]
  },
  {
    "id": "chips-namkeen",
    "name": "Snacks & Munchies",
    "subtitle": "Lay's, Kurkure, Bingo & crunchy munchies",
    "products": [
      {
        "id": "bl-123",
        "name": "Lay's West Indies Hot n Sweet Chilli Flavour Potato Chips",
        "weight": "58 g",
        "price": 25,
        "mrp": 25,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776240040304-421.png"
      },
      {
        "id": "bl-124",
        "name": "Kurkure Masala Munch Crisps",
        "weight": "75 g",
        "price": 20,
        "mrp": 20,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1780634830965-687.png"
      },
      {
        "id": "bl-125",
        "name": "Lay's American Style Cream & Onion Potato Chips",
        "weight": "58 g",
        "price": 25,
        "mrp": 25,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776398906000-171.png"
      },
      {
        "id": "bl-126",
        "name": "Kurkure Puffcorn Yummy Cheese Puffs",
        "weight": "58 g",
        "price": 20,
        "mrp": 20,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1781075086335-4.png"
      },
      {
        "id": "bl-127",
        "name": "Bingo Original Style Chilli Potato Chips",
        "weight": "43 g",
        "price": 19,
        "mrp": 20,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1770963085463-102.png"
      },
      {
        "id": "bl-128",
        "name": "Lay's Spanish Tomato Tango Flavour Chips",
        "weight": "58 g",
        "price": 25,
        "mrp": 25,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776398906000-176.png"
      },
      {
        "id": "bl-129",
        "name": "Lay's India's Magic Masala Potato Chips",
        "weight": "58 g",
        "price": 25,
        "mrp": 25,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776398906000-172.png"
      },
      {
        "id": "bl-130",
        "name": "Lay's Chile Limon Flavour Potato Chips",
        "weight": "58 g",
        "price": 25,
        "mrp": 25,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776398906000-170.png"
      },
      {
        "id": "bl-131",
        "name": "Bingo Original Style Chilli Sprinkled Potato Chips",
        "weight": "75 g",
        "price": 37,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1770963085463-155.png"
      },
      {
        "id": "bl-132",
        "name": "Lay's Hot Chips Style Asian Fiery Chilli Potato Chips",
        "weight": "54 g",
        "price": 21,
        "mrp": 25,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1782804903726-202.png"
      }
    ]
  },
  {
    "id": "drinks-juices",
    "name": "Cold Drinks & Juices",
    "subtitle": "Chilled soft drinks, Diet Coke, Thums Up & Sprite",
    "products": [
      {
        "id": "bl-133",
        "name": "Coca-Cola Diet Coke Soft Drink",
        "weight": "330 ml",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/83b37878-5b24-469f-819c-3e1390cad7f2.png"
      },
      {
        "id": "bl-134",
        "name": "Thums Up Soft Drink",
        "weight": "750 ml",
        "price": 38,
        "mrp": 40,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1770356946958-58.png"
      },
      {
        "id": "bl-135",
        "name": "Thums Up Soft Drink - Pack of 8",
        "weight": "8 x 250 ml",
        "price": 160,
        "mrp": 160,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1770356946958-382.png"
      },
      {
        "id": "bl-136",
        "name": "Thums Up Cola Soft Drink",
        "weight": "2.25 ltr",
        "price": 87,
        "mrp": 90,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/aadb0b83-88f8-4459-9e8c-7480f9c984de.png"
      },
      {
        "id": "bl-137",
        "name": "Sprite Lime Flavored Soft Drink",
        "weight": "750 ml",
        "price": 38,
        "mrp": 40,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/14328338-fc0e-4734-ad5f-65a94f467b75.png"
      },
      {
        "id": "bl-138",
        "name": "Sprite Lime Soft Drink",
        "weight": "250 ml",
        "price": 20,
        "mrp": 20,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1772095801028-40.png"
      },
      {
        "id": "bl-139",
        "name": "Sprite Zero Lime Soft Drink",
        "weight": "750 ml",
        "price": 38,
        "mrp": 40,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f5397fab-f897-4394-a930-2718f4600c7f.png"
      },
      {
        "id": "bl-140",
        "name": "Thums Up Soft Drink Can",
        "weight": "300 ml",
        "price": 40,
        "mrp": 40,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776412056592-248.png"
      }
    ]
  },
  {
    "id": "instant-food",
    "name": "Breakfast & Instant Food",
    "subtitle": "Maggi, Yippee! & 2-minute instant noodles",
    "products": [
      {
        "id": "bl-141",
        "name": "Maggi Masala - 2 Minutes Instant Noodles Made With Quality Spices",
        "weight": "280 g",
        "price": 60,
        "mrp": 60,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778664014838-481.png"
      },
      {
        "id": "bl-142",
        "name": "Maggi 2 Minutes Instant Noodles Made With Quality Spices",
        "weight": "420 g",
        "price": 80,
        "mrp": 90,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778664014838-505.png"
      },
      {
        "id": "bl-143",
        "name": "Maggi Double Masala Instant Noodles",
        "weight": "95 g",
        "price": 20,
        "mrp": 20,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771553348655-939.png"
      },
      {
        "id": "bl-144",
        "name": "Yippee Magic Masala Instant Noodles with Added Veggies",
        "weight": "408 g",
        "price": 81,
        "mrp": 90,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1775218772831-48.png"
      },
      {
        "id": "bl-145",
        "name": "Yippee Magic Masala Instant Noodles with Added Veggies",
        "weight": "280 g",
        "price": 50,
        "mrp": 60,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1775218772831-6.png"
      },
      {
        "id": "bl-146",
        "name": "Maggi Nutrilicious Veg Atta Noodles Made with Only Atta Flour",
        "weight": "290 g",
        "price": 99,
        "mrp": 116,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778063967419-36.png"
      },
      {
        "id": "bl-147",
        "name": "Yippee Instant Noodles",
        "weight": "350 g",
        "price": 55,
        "mrp": 75,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786953035980-249.png"
      },
      {
        "id": "bl-148",
        "name": "Maggi 2 - Minute Instant Noodles Made With Quality Spices",
        "weight": "840 g",
        "price": 175,
        "mrp": 180,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1781696808777-14.png"
      },
      {
        "id": "bl-149",
        "name": "Maggi Nutrilicious Veg Atta Instant Noodles",
        "weight": "72.5 g",
        "price": 30,
        "mrp": 30,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778063967419-91.png"
      }
    ]
  },
  {
    "id": "tea-coffee-milk-drinks",
    "name": "Tea, Coffee & Health Drinks",
    "subtitle": "Red Label, Taj Mahal, Tata Tea Gold & Cafe Niloufer",
    "products": [
      {
        "id": "bl-150",
        "name": "Brooke Bond Red Label Tea",
        "weight": "100 g",
        "price": 50,
        "mrp": 50,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778758335441-664.png"
      },
      {
        "id": "bl-151",
        "name": "Tata Tea Gemini Tea",
        "weight": "500 g",
        "price": 206,
        "mrp": 285,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9c9b602f-311c-497d-a13b-25c9214b76a0.png"
      },
      {
        "id": "bl-152",
        "name": "Brooke Bond Red Label Tea",
        "weight": "250 g",
        "price": 155,
        "mrp": 155,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778758335441-915.png"
      },
      {
        "id": "bl-153",
        "name": "Brooke Bond Taj Mahal Rich & Flavourful Tea",
        "weight": "100 g",
        "price": 85,
        "mrp": 85,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/8d520b80-19b7-4dc3-8fd0-ac82c5dcac04.png"
      },
      {
        "id": "bl-154",
        "name": "Brooke Bond Red Label Natural Care Tea",
        "weight": "250 g",
        "price": 180,
        "mrp": 180,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/bc6cf8f7-45f6-406b-9732-c8354990579b.png"
      },
      {
        "id": "bl-155",
        "name": "Brooke Bond Taj Mahal Rich & Flavourful Tea",
        "weight": "250 g",
        "price": 220,
        "mrp": 220,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1781463447011-172.png"
      },
      {
        "id": "bl-156",
        "name": "Cafe Niloufer Supreme Tea Powder",
        "weight": "250 g",
        "price": 152,
        "mrp": 160,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/aef92708-ff6d-4ef7-9766-afe2ced0eeb0.png"
      },
      {
        "id": "bl-157",
        "name": "Tata Tea Gold",
        "weight": "100 g",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/a9643d0c-3ca2-4a15-8965-93b0c30ed217.png"
      },
      {
        "id": "bl-158",
        "name": "Tata Tea Agni Elaichi Tea",
        "weight": "250 g",
        "price": 85,
        "mrp": 85,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ee246518-a458-44e8-80ce-8c346afb99e8.png"
      },
      {
        "id": "bl-159",
        "name": "Cafe Niloufer Double Delight Leaf & Dust Blend Tea",
        "weight": "250 g",
        "price": 152,
        "mrp": 160,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/3006e607-b93c-4b06-bc47-df9a8cd1943c.png"
      }
    ]
  },
  {
    "id": "bakery-biscuits",
    "name": "Bakery & Biscuits",
    "subtitle": "Hide & Seek, Lotus Biscoff, Dark Fantasy & Good Day cookies",
    "products": [
      {
        "id": "bl-160",
        "name": "Hide & Seek Choco Chip Cookies",
        "weight": "100 g",
        "price": 29,
        "mrp": 30,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1785180077784-3.png"
      },
      {
        "id": "bl-161",
        "name": "Lotus Biscoff Caramelized Cookies",
        "weight": "75 g",
        "price": 30,
        "mrp": 30,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771912086444-215.png"
      },
      {
        "id": "bl-162",
        "name": "Hide & Seek Chocolate Chip Cookies",
        "weight": "200 g",
        "price": 46,
        "mrp": 60,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776829632782-4.png"
      },
      {
        "id": "bl-163",
        "name": "Sunfeast Dark Fantasy Choco Fill Cookies",
        "weight": "69 g",
        "price": 39,
        "mrp": 40,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1785296870947-392.png"
      },
      {
        "id": "bl-164",
        "name": "Britannia Good Day Cashew Biscuit",
        "weight": "200 g",
        "price": 40,
        "mrp": 40,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/8003702b-f268-4e4f-bb2c-e02d81602497.png"
      },
      {
        "id": "bl-165",
        "name": "Britannia Good Day Butter Cookies",
        "weight": "248 g",
        "price": 35,
        "mrp": 40,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/4a9937e9-c321-43c7-9275-1e30387eb72f.png"
      },
      {
        "id": "bl-166",
        "name": "Hide & Seek Milano Choco Chip Cookies",
        "weight": "120 g",
        "price": 63,
        "mrp": 120,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776829632782-26.png"
      },
      {
        "id": "bl-167",
        "name": "Lotus Biscoff Original Caramelized Cookies",
        "weight": "225 g",
        "price": 110,
        "mrp": 110,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771912086444-227.png"
      },
      {
        "id": "bl-168",
        "name": "Sunfeast Dark Fantasy Choco Fills Chocolate Biscuit Pack",
        "weight": "230 g",
        "price": 96,
        "mrp": 170,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1785296870947-450.png"
      },
      {
        "id": "bl-169",
        "name": "Haldiram's Heaven Atta Bakery Cookies",
        "weight": "175 g",
        "price": 85,
        "mrp": 85,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/84b68b80-a696-4e08-a2ae-7808823f20ba.png"
      }
    ]
  },
  {
    "id": "sweets-chocolates",
    "name": "Sweet Tooth",
    "subtitle": "KitKat, Dairy Milk Silk, Bournville & Kinder Joy",
    "products": [
      {
        "id": "bl-170",
        "name": "Nestle KitKat 4 Fingers Choco Coated Wafer Bar",
        "weight": "38.5 g",
        "price": 30,
        "mrp": 30,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/dce27cb9-f7c0-49b8-9721-7c8eaa142a86.png"
      },
      {
        "id": "bl-171",
        "name": "Cadbury Dairy Milk Chocolate Bar",
        "weight": "25 g",
        "price": 25,
        "mrp": 25,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5fccba1a-1f4b-4d1f-ada7-153835ebd773.png"
      },
      {
        "id": "bl-172",
        "name": "Amul Dark Chocolate Bar",
        "weight": "35 g",
        "price": 45,
        "mrp": 45,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771595609969-1774.png"
      },
      {
        "id": "bl-173",
        "name": "Cadbury Dairy Milk Milkinis Milk Chocolate Bar",
        "weight": "34 g",
        "price": 36,
        "mrp": 36,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9b730ed2-c331-4a7e-91bd-3e7169278ceb.png"
      },
      {
        "id": "bl-174",
        "name": "Cadbury Dairy Milk Fruit & Nut Chocolate Bar",
        "weight": "36 g",
        "price": 50,
        "mrp": 50,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/0ba4b8ec-ab1c-497b-8498-998dc62d2738.png"
      },
      {
        "id": "bl-175",
        "name": "Cadbury Dairy Milk Silk Oreo Milk Chocolate Bar",
        "weight": "58.5 g",
        "price": 100,
        "mrp": 100,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771395208762-1276.png"
      },
      {
        "id": "bl-176",
        "name": "Cadbury Bournville 70% Dark Dark Chocolate Bar",
        "weight": "75 g",
        "price": 143,
        "mrp": 150,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776059695367-47.png"
      },
      {
        "id": "bl-177",
        "name": "Kinder Joy Pink 20g",
        "weight": "20 g",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1784201400764-124.png"
      },
      {
        "id": "bl-178",
        "name": "Cadbury Dairy Milk Silk Milk Chocolate Bar",
        "weight": "60 g",
        "price": 105,
        "mrp": 105,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771841412291-319.png"
      },
      {
        "id": "bl-179",
        "name": "Cadbury 5 Star Chocolatey Bar",
        "weight": "35.2 g",
        "price": 20,
        "mrp": 20,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1785237940178-65.png"
      }
    ]
  },
  {
    "id": "atta-rice-dal",
    "name": "Atta, Rice & Dal",
    "subtitle": "Aashirvaad Shudh Chakki, MP Sharbati, Khapli & organic atta",
    "products": [
      {
        "id": "bl-180",
        "name": "Aashirvaad Shudh Chakki Atta (100% Atta, 0% Maida, 5 Kg)",
        "weight": "5 kg",
        "price": 244,
        "mrp": 267,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5cbf25bd-cc94-4480-9b2f-280c3c76b400.png"
      },
      {
        "id": "bl-181",
        "name": "Aashirvaad Select 100% MP Sharbati Atta",
        "weight": "2 kg",
        "price": 141,
        "mrp": 156,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1780996492697-155.png"
      },
      {
        "id": "bl-182",
        "name": "Aashirvaad High Fibre Multigrain Atta",
        "weight": "2 kg",
        "price": 131,
        "mrp": 156,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1780996492697-267.png"
      },
      {
        "id": "bl-183",
        "name": "Aashirvaad Shudh Chakki Atta (100% Atta, 0% Maida)",
        "weight": "10 kg",
        "price": 457,
        "mrp": 499,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/178ee5ad-1ac5-4218-abc2-6d6e9adf2d5f.png"
      },
      {
        "id": "bl-184",
        "name": "Milld High Protein Atta",
        "weight": "1 kg",
        "price": 249,
        "mrp": 299,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1782388920414-621.png"
      },
      {
        "id": "bl-185",
        "name": "Two Brothers Khapli Wheat Atta, Stoneground",
        "weight": "2 kg",
        "price": 305,
        "mrp": 425,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ffe45658-9291-46b9-a9a6-2fceca46366f.png"
      },
      {
        "id": "bl-186",
        "name": "Whole Farm Chakki Atta (100% Atta, 0% Maida)",
        "weight": "10 kg",
        "price": 390,
        "mrp": 606,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5a934f90-7342-41d6-a084-b1cb5b2d751d.png"
      },
      {
        "id": "bl-187",
        "name": "Aashirvaad Organic Atta",
        "weight": "1 kg",
        "price": 74,
        "mrp": 86,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1780996492697-78.png"
      },
      {
        "id": "bl-188",
        "name": "Whole Farm Chakki Atta (100% Atta, 0% Maida)",
        "weight": "5 kg",
        "price": 196,
        "mrp": 290,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/63708712-d1dd-4676-9da1-8ad476fe29ac.png"
      }
    ]
  },
  {
    "id": "oil-ghee-masala",
    "name": "Masala, Oil & More",
    "subtitle": "Fortune, Saffola, Pansari & cold-pressed cooking oils",
    "products": [
      {
        "id": "bl-189",
        "name": "Fortune Premium Kachi Ghani Pure Mustard Oil",
        "weight": "500 ml",
        "price": 127,
        "mrp": 149,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/3c5c742e-0be0-411f-9c60-b99a8ae41efa.png"
      },
      {
        "id": "bl-190",
        "name": "Fortune Premium Kachi Ghani Pure Mustard Oil (910 g)",
        "weight": "910 g",
        "price": 226,
        "mrp": 245,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771824015094-4.png"
      },
      {
        "id": "bl-191",
        "name": "Fortune Sunlite Refined Sunflower Oil",
        "weight": "1 ltr",
        "price": 193,
        "mrp": 240,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/61c67eb1-3f1b-423c-bc55-6b7fba83a5c9.png"
      },
      {
        "id": "bl-192",
        "name": "Pansari Kacchi Ghani Mustard Oil",
        "weight": "1 ltr",
        "price": 217,
        "mrp": 245,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f897d996-1f8e-4f55-8db0-19ef6ee1bd96.png"
      },
      {
        "id": "bl-193",
        "name": "Dalda Kachi Ghani Mustard Oil",
        "weight": "1 ltr",
        "price": 210,
        "mrp": 246,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1770013136174-367.png"
      },
      {
        "id": "bl-194",
        "name": "Tata Simply Better Pure Cold Pressed Mustard Oil /Sarso Oil",
        "weight": "1 ltr",
        "price": 309,
        "mrp": 375,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1785226658018-412.png"
      },
      {
        "id": "bl-195",
        "name": "Fortune Rice Bran Oil",
        "weight": "870 g",
        "price": 187,
        "mrp": 230,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9aeb0ccc-6a54-43ff-ac9a-a8006b66cc27.png"
      },
      {
        "id": "bl-196",
        "name": "Saffola Gold Corn & Rice Bran Refined Blended Cooking Oil (1 ltr)",
        "weight": "910 g",
        "price": 205,
        "mrp": 240,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/b3b025d5-7d23-4955-b2a9-b4471df66b29.png"
      }
    ]
  },
  {
    "id": "sauces-spreads",
    "name": "Sauces & Spreads",
    "subtitle": "Heinz, Kissan, Maggi Hot & Sweet, Del Monte & Tabasco",
    "products": [
      {
        "id": "bl-197",
        "name": "Heinz Tomato Ketchup",
        "weight": "435 g",
        "price": 90,
        "mrp": 165,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/74dbb80f-ee4b-4642-8071-9a52f0372c68.png"
      },
      {
        "id": "bl-198",
        "name": "Kissan Tomato Ketchup",
        "weight": "825 g",
        "price": 99,
        "mrp": 99,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/f07e5c72-95e3-49a3-8697-e9b53d21b583.png"
      },
      {
        "id": "bl-199",
        "name": "Maggi Hot & Sweet Tomato Chilli Sauce",
        "weight": "200 g",
        "price": 80,
        "mrp": 80,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/e5b2c171-702c-42f4-a4da-bd78d8b6a6f0.png"
      },
      {
        "id": "bl-200",
        "name": "Maggi Hot & Sweet Tomato Chilli Sauce",
        "weight": "1 kg",
        "price": 175,
        "mrp": 190,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5679662b-1fee-4818-871f-d3e8cdb876a2.png"
      },
      {
        "id": "bl-201",
        "name": "Kissan Fresh Tomato Ketchup",
        "weight": "415 g",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/d7fbdd6f-2635-4ab2-9587-a74b1e784045.png"
      },
      {
        "id": "bl-202",
        "name": "Del Monte Tomato Ketchup",
        "weight": "800 g",
        "price": 71,
        "mrp": 100,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/d37bc044-cc6b-42cc-b51e-2da8d04778f2.png"
      },
      {
        "id": "bl-203",
        "name": "Tabasco Red Pepper Chilli Sauce",
        "weight": "60 ml",
        "price": 216,
        "mrp": 269,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1a0ea447-6e13-4e9e-b50d-2732384e6c57.png"
      },
      {
        "id": "bl-204",
        "name": "Maggi Rich Tomato Ketchup",
        "weight": "190 g",
        "price": 75,
        "mrp": 75,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778470572131-1581.png"
      },
      {
        "id": "bl-205",
        "name": "Troovy Tomato Ketchup - No Chemicals",
        "weight": "340 g",
        "price": 190,
        "mrp": 190,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/be0a3846-898d-455c-82dd-89b3f5e419b4.png"
      },
      {
        "id": "bl-206",
        "name": "Veeba Chef's Choice Tomato Ketchup",
        "weight": "900 g",
        "price": 83,
        "mrp": 128,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1775803841373-316.png"
      }
    ]
  },
  {
    "id": "chicken-meat-fish",
    "name": "Chicken, Meat & Fish",
    "subtitle": "Licious, Meatzza & Nutrich fresh & frozen chicken cuts",
    "products": [
      {
        "id": "bl-207",
        "name": "Licious Chicken Breast - Boneless",
        "weight": "400 g",
        "price": 369,
        "mrp": 369,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ae74da23-0977-40d6-9c39-2fa662cbfa31.png"
      },
      {
        "id": "bl-208",
        "name": "Licious Chicken Curry Cut",
        "weight": "450 g",
        "price": 225,
        "mrp": 225,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/4318c2bb-d5bc-4495-a2ad-d5ac6827aed0.png"
      },
      {
        "id": "bl-209",
        "name": "Licious Chicken Curry Cut (Small Pieces)",
        "weight": "450 g",
        "price": 225,
        "mrp": 225,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/a91a137c-5c94-468c-8625-c7a00d08023e.png"
      },
      {
        "id": "bl-210",
        "name": "Meatzza Boneless Frozen Raw Chicken Breast (Antibiotic Free)",
        "weight": "500 g",
        "price": 325,
        "mrp": 325,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/6c9f8113-d24e-432f-8a4a-807e64ce8d5b.png"
      },
      {
        "id": "bl-211",
        "name": "Nutrich Fresh Chicken Curry Cut",
        "weight": "400 g",
        "price": 144,
        "mrp": 160,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9ba36d48-939d-4e90-ae5d-436d086145ce.png"
      },
      {
        "id": "bl-212",
        "name": "Meatigo Fresh Boneless Chicken Breast",
        "weight": "400 g",
        "price": 259,
        "mrp": 310,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786016931431-476.png"
      },
      {
        "id": "bl-213",
        "name": "Katlego Chicken Curry Cut",
        "weight": "400 g",
        "price": 125,
        "mrp": 159,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771079945541-3.png"
      },
      {
        "id": "bl-214",
        "name": "Meatzza Bone-in Frozen Chicken Curry Cut (Antibiotic Free)",
        "weight": "500 g",
        "price": 215,
        "mrp": 215,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/6e127fad-f3f8-4d35-9a4c-420dc7025fc2.png"
      },
      {
        "id": "bl-215",
        "name": "Nutrich Chicken Breast Boneless",
        "weight": "300 g",
        "price": 184,
        "mrp": 199,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/02a0b08e-293d-49af-9354-693e876b7f51.png"
      }
    ]
  },
  {
    "id": "dry-fruits-cereals",
    "name": "Organic & Healthy Living (Dry Fruits & Cereals)",
    "subtitle": "Makhana, California almonds, cashews, walnuts & peanuts",
    "products": [
      {
        "id": "bl-216",
        "name": "Whole Farm Grocery Raw Makhana",
        "weight": "100 g",
        "price": 125,
        "mrp": 210,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/19217ea1-db1d-48a3-bb0d-733615c083d2.png"
      },
      {
        "id": "bl-217",
        "name": "Whole Farm Premium Raw Peanut",
        "weight": "200 g",
        "price": 41,
        "mrp": 90,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ddc53631-745a-49ba-bef9-56c102ebe385.png"
      },
      {
        "id": "bl-218",
        "name": "Farmley Classic Delight Date Bites",
        "weight": "200 g",
        "price": 359,
        "mrp": 425,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/bac2805e-9c28-457f-9d34-a0b4a62bf67d.png"
      },
      {
        "id": "bl-219",
        "name": "Whole Farm Grocery Cashew (200 g)",
        "weight": "200 g",
        "price": 232,
        "mrp": 299,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/7fa9edba-b515-477b-870f-a59d36950455.png"
      },
      {
        "id": "bl-220",
        "name": "Mr. Makhana Pudina Party Flavoured Makhana",
        "weight": "21 g",
        "price": 46,
        "mrp": 50,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/cfabb6bb-e5d9-4300-bf32-bd30302f8bcf.png"
      },
      {
        "id": "bl-221",
        "name": "Tata Sampann Pure California Almonds",
        "weight": "500 g",
        "price": 641,
        "mrp": 845,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/22d6b41d-b40d-443e-a1f0-13598917ee04.png"
      },
      {
        "id": "bl-222",
        "name": "Whole Farm Premium American Almonds (100 g)",
        "weight": "100 g",
        "price": 154,
        "mrp": 190,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/5cbf6bc9-e118-4a8a-8477-e01d57f63a18.png"
      },
      {
        "id": "bl-223",
        "name": "Jabsons Bharuchi Khari Sing Rock Salt Peanuts",
        "weight": "200 g",
        "price": 97,
        "mrp": 100,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1699ab70-8f28-4d49-9a1a-9cb23dd2d5d1.png"
      },
      {
        "id": "bl-224",
        "name": "Whole Farm Premium 2 Halves Walnut Kernels",
        "weight": "100 g",
        "price": 166,
        "mrp": 240,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1da67db1-a3cf-44e5-ae4c-0d6609e71808.png"
      }
    ]
  },
  {
    "id": "baby-care",
    "name": "Baby Care",
    "subtitle": "Pampers Premium Care diapers, Mee Mee & Mother Sparsh wipes",
    "products": [
      {
        "id": "bl-225",
        "name": "Mee Mee Caring Baby Wipes with Aloe Vera",
        "weight": "3 x 72 wipes",
        "price": 193,
        "mrp": 297,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/79f9d6e6-90c2-4764-a239-5f45ca841230.png"
      },
      {
        "id": "bl-226",
        "name": "Mother Sparsh 99% Unscented Pure Water Baby Wipes",
        "weight": "2 x 72 wipes",
        "price": 371,
        "mrp": 568,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1781149230337-264.png"
      },
      {
        "id": "bl-227",
        "name": "Pampers Premium Care Baby Diaper",
        "weight": "44 pcs",
        "price": 816,
        "mrp": 1499,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/dfb0ab79-bf40-4821-8f5a-c242f807df43.png"
      },
      {
        "id": "bl-228",
        "name": "Pampers Premium Care Baby Diaper",
        "weight": "36 pcs",
        "price": 888,
        "mrp": 1499,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/14483744-3990-47ba-9e14-49d397e40724.png"
      },
      {
        "id": "bl-229",
        "name": "Little's Soft Cleansing Baby Wipes / Wet Wipes",
        "weight": "80 wipes",
        "price": 83,
        "mrp": 190,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778594065812-62.png"
      },
      {
        "id": "bl-230",
        "name": "Pampers Premium Care Style Baby Diapers",
        "weight": "19 pcs",
        "price": 824,
        "mrp": 1399,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/138003be-8566-44b6-b75d-147a0475ca9c.png"
      },
      {
        "id": "bl-231",
        "name": "Little's Soft Cleansing Baby Wipes Lid Pack | Wet Wipes",
        "weight": "80 wipes",
        "price": 79,
        "mrp": 220,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1778576673285-511.png"
      },
      {
        "id": "bl-232",
        "name": "Pampers Premium Care Baby Diaper",
        "weight": "54 pcs",
        "price": 890,
        "mrp": 1399,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/48116da9-4a3c-42f3-9680-97bfdb915500.png"
      }
    ]
  },
  {
    "id": "bath-body",
    "name": "Personal Care (Bath & Body)",
    "subtitle": "Dove, Mysore Sandal, Pears, Lux & Ghar Soaps",
    "products": [
      {
        "id": "bl-233",
        "name": "Dove Beauty Cream Soap",
        "weight": "100 g",
        "price": 65,
        "mrp": 65,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9ea34243-476b-4905-a91e-037efc3b483d.png"
      },
      {
        "id": "bl-234",
        "name": "Mysore Sandal Soap",
        "weight": "75 g",
        "price": 42,
        "mrp": 42,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/92cc6a2c-5579-416e-98b4-7e9c75f74ef4.png"
      },
      {
        "id": "bl-235",
        "name": "Dove Cream Beauty Bathing Soap (3 x 125 g)",
        "weight": "3 x 125 g",
        "price": 220,
        "mrp": 272,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/8c6b676b-b615-4c8a-ac31-7895ed412393.png"
      },
      {
        "id": "bl-236",
        "name": "Pears Pure & Gentle Soap (125 g) - Pack of 5",
        "weight": "5 x 125 g",
        "price": 264,
        "mrp": 401,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/a1366d38-5ccd-4395-9b7c-ea4ac7d47448.png"
      },
      {
        "id": "bl-237",
        "name": "Pears Pure & Gentle Glow Soap",
        "weight": "3 x 125 g",
        "price": 188,
        "mrp": 211,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/6424a1f1-f4bd-4c97-9f40-85789f0c8cf1.png"
      },
      {
        "id": "bl-238",
        "name": "Pears Pure & Gentle Glycerin Soap",
        "weight": "100 g",
        "price": 54,
        "mrp": 54,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/da0b301a-54a1-45fc-9c97-d1da121fe4a5.png"
      },
      {
        "id": "bl-239",
        "name": "Lux Natural Glow Soap Mega Pack",
        "weight": "3 x 150 g",
        "price": 158,
        "mrp": 185,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/52fd6e12-c0f6-4810-ab08-23843f1beee3.png"
      },
      {
        "id": "bl-240",
        "name": "Ghar Soaps Sandalwood & Saffron Magic Soap (Pack of 3)",
        "weight": "3 x 100 g",
        "price": 399,
        "mrp": 470,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ab7129f4-42ab-412d-bba3-433b0bb48d18.png"
      }
    ]
  },
  {
    "id": "cleaners-repellents",
    "name": "Cleaning & Household",
    "subtitle": "Dettol, Savlon, All Out, Hit & Pee Safe home essentials",
    "products": [
      {
        "id": "bl-241",
        "name": "Hit Spray Flies & Mosquito Repellent Spray",
        "weight": "400 ml",
        "price": 228,
        "mrp": 240,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1772535388856-611.png"
      },
      {
        "id": "bl-242",
        "name": "Ezypac Pest Glue Trap",
        "weight": "1 pc",
        "price": 99,
        "mrp": 149,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1776933020071-43.png"
      },
      {
        "id": "bl-243",
        "name": "Dettol Original Multi-Use Skin & Surface Disinfectant Wipes",
        "weight": "40 wipes",
        "price": 136,
        "mrp": 149,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/6a7e9f35-ecea-44e7-8610-2ea73d5e8543.png"
      },
      {
        "id": "bl-244",
        "name": "Savlon Germ Protection Disinfectant Wipes (Skin Friendly)",
        "weight": "72 wipes",
        "price": 210,
        "mrp": 230,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1780033780141-443.png"
      },
      {
        "id": "bl-245",
        "name": "Dettol Antiseptic Liquid",
        "weight": "250 ml",
        "price": 167,
        "mrp": 167,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/28e22703-546d-4db7-a48a-6011c455a24d.png"
      },
      {
        "id": "bl-246",
        "name": "All Out Ultra Liquid Vaporizer Mosquito Killer Machine with Refill",
        "weight": "1 pack",
        "price": 110,
        "mrp": 110,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1786167427636-81.png"
      },
      {
        "id": "bl-247",
        "name": "All Out Ultra Liquid Vaporizer Mosquito Repellent Refill",
        "weight": "2 x 45 ml",
        "price": 169,
        "mrp": 175,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/ff493bd3-c533-429b-b046-bb1edaaf1027.png"
      },
      {
        "id": "bl-248",
        "name": "Pee Safe Toilet Seat Sanitizer Spray (Floral)",
        "weight": "75 ml",
        "price": 199,
        "mrp": 199,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/9fce9a74-0dbd-4f2b-8e6e-b1f345c34392.png"
      }
    ]
  },
  {
    "id": "pet-care",
    "name": "Pet Care",
    "subtitle": "Pedigree, Drools, PurePet & Royal Canin dog food",
    "products": [
      {
        "id": "bl-249",
        "name": "Drools Chicken Chunks in Gravy Adult Wet Dog Food",
        "weight": "150 g",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/43ab4806-76f3-4e2a-bf4e-346e7aedaa25.png"
      },
      {
        "id": "bl-250",
        "name": "Pedigree Adult Dry Dog Food - Chicken & Vegetables",
        "weight": "1.2 kg",
        "price": 313,
        "mrp": 340,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/43ab4806-76f3-4e2a-bf4e-346e7aedaa25.png"
      },
      {
        "id": "bl-251",
        "name": "Pedigree Adult Wet Dog Food - Chicken & Liver Chunks in Gravy flavour",
        "weight": "70 g",
        "price": 50,
        "mrp": 50,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1771817802649-314.png"
      },
      {
        "id": "bl-252",
        "name": "Drools Adult Veg Chunks In Gravy Wet Dog Food",
        "weight": "120 g",
        "price": 60,
        "mrp": 60,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/7e1e7ad7-00b6-4575-a591-26f90f050672.png"
      },
      {
        "id": "bl-253",
        "name": "PurePet Mutton Biryani Fresh Dog Food",
        "weight": "300 g",
        "price": 132,
        "mrp": 150,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1777433855055-179.png"
      },
      {
        "id": "bl-254",
        "name": "Pedigree Adult Wet Dog Food, Chicken & Liver Chunks in Gravy",
        "weight": "130 g",
        "price": 70,
        "mrp": 70,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1777522895462-559.png"
      },
      {
        "id": "bl-255",
        "name": "Pedigree Dry Dog Food - Chicken & Vegetables",
        "weight": "370 g",
        "price": 100,
        "mrp": 100,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/2ddbb0fc-41a5-4f82-84e1-707dfe2924cc.png"
      },
      {
        "id": "bl-256",
        "name": "Royal Canin Maxi Starter Dry Dog Food",
        "weight": "220 g",
        "price": 250,
        "mrp": 250,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/fef19e1b-1974-47ce-b0b0-cf81dfa85567.png"
      }
    ]
  },
  {
    "id": "ice-creams-more",
    "name": "Ice Creams & More",
    "subtitle": "Amul, Kwality Wall's, Mother Dairy & NIC ice cream tubs",
    "products": [
      {
        "id": "bl-257",
        "name": "Amul Vanilla Magic Ice Cream Tub",
        "weight": "1 ltr",
        "price": 195,
        "mrp": 195,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/dd61e14d-e3f6-47fd-9448-23c4c33c20e5.png"
      },
      {
        "id": "bl-258",
        "name": "Amul Gold Vanilla Magic Ice Cream Tub",
        "weight": "1 ltr",
        "price": 230,
        "mrp": 230,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/1e26bd22-886a-47bd-a124-60fc227ebf85.png"
      },
      {
        "id": "bl-259",
        "name": "Kwality Wall's Vanilla Ice Cream Tub",
        "weight": "700 ml",
        "price": 136,
        "mrp": 160,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1779075684469-582.png"
      },
      {
        "id": "bl-260",
        "name": "Amul Chocochips Ice Cream Tub",
        "weight": "1 ltr",
        "price": 230,
        "mrp": 230,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1782113659502-438.png"
      },
      {
        "id": "bl-261",
        "name": "Amul Chocolate Brownie Ice Cream Tub",
        "weight": "1 ltr",
        "price": 230,
        "mrp": 230,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1782191834621-18.png"
      },
      {
        "id": "bl-262",
        "name": "Mother Dairy Choco Brownie Ice Cream Tub",
        "weight": "500 ml",
        "price": 143,
        "mrp": 150,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/rc-upload-1782198535399-266.png"
      },
      {
        "id": "bl-263",
        "name": "Amul Fruit N Nut Fantasy Ice Cream Tub",
        "weight": "1 ltr",
        "price": 230,
        "mrp": 230,
        "eta": "10 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/06ac6b2a-5880-45c7-b04a-31d56aad6d5e.png"
      },
      {
        "id": "bl-264",
        "name": "NIC Choco Chips Ice Cream Tub",
        "weight": "500 ml",
        "price": 345,
        "mrp": 375,
        "eta": "8 MINS",
        "img": "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=360/da/cms-assets/cms/product/c58e5791-67f8-4d90-a848-793769635166.png"
      }
    ]
  }
];

(function initEssentialsStorefront() {
  const sidebarList = document.getElementById('deptSidebarList');
  const sidebarAside = document.getElementById('essentialsDeptSidebar');
  const mobileToggleBtn = document.getElementById('deptMobileToggleBtn');
  const mobileActiveLabel = document.getElementById('deptMobileActiveLabel');
  const mainContainer = document.getElementById('storefrontDepartmentsMain');
  const searchInput = document.getElementById('essentialsHeroSearch');
  const searchClear = document.getElementById('essentialsSearchClear');
  const emptyState = document.getElementById('essentialsEmptyState');
  const emptyResetBtn = document.getElementById('essentialsEmptyResetBtn');
  const filterBanner = document.getElementById('deptFilterBanner');
  const filterBannerText = document.getElementById('deptFilterBannerText');
  const backToAllDeptsBtn = document.getElementById('backToAllDeptsBtn');

  if (!mainContainer) return;

  let activeDepartmentId = 'all';
  let highlightedSidebarId = BLINKIT_DEPARTMENTS[0].id;
  let searchQuery = '';
  let scrollObserver = null;

  function getCartQuantity(productId) {
    if (typeof AppState === 'undefined' || !Array.isArray(AppState.cart)) return 0;
    const found = AppState.cart.find(item => item.id === productId);
    return found ? found.quantity : 0;
  }

  function closeMobileDropdown() {
    if (sidebarAside) sidebarAside.classList.remove('is-open');
    if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', 'false');
  }

  if (mobileToggleBtn && sidebarAside) {
    mobileToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !sidebarAside.classList.contains('is-open');
      sidebarAside.classList.toggle('is-open', willOpen);
      mobileToggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!sidebarAside.contains(e.target)) {
        closeMobileDropdown();
      }
    });
  }

  function updateSidebarActiveState(deptId) {
    highlightedSidebarId = deptId;
    if (mobileActiveLabel) {
      if (deptId === 'all') {
        mobileActiveLabel.textContent = 'All Departments';
      } else {
        const d = BLINKIT_DEPARTMENTS.find(item => item.id === deptId);
        if (d) mobileActiveLabel.textContent = d.name;
      }
    }
    if (!sidebarList) return;
    sidebarList.querySelectorAll('.dept-sidebar-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-dept') === deptId);
    });
  }

  function renderSidebar() {
    if (!sidebarList) return;
    let html = `
      <li>
        <button type="button" class="dept-sidebar-btn ${activeDepartmentId === 'all' && highlightedSidebarId === 'all' ? 'active' : ''}" data-dept="all">
          <span>All Departments</span>
        </button>
      </li>`;

    BLINKIT_DEPARTMENTS.forEach(dept => {
      const isActive = (activeDepartmentId === dept.id) || (activeDepartmentId === 'all' && highlightedSidebarId === dept.id);
      html += `
        <li>
          <button type="button" class="dept-sidebar-btn ${isActive ? 'active' : ''}" data-dept="${dept.id}">
            <span>${dept.name}</span>
            <span class="dept-sidebar-count">${dept.products.length}</span>
          </button>
        </li>`;
    });

    sidebarList.innerHTML = html;

    sidebarList.querySelectorAll('.dept-sidebar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const deptId = btn.getAttribute('data-dept');
        closeMobileDropdown();
        if (deptId === 'all') {
          selectDepartment('all');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        if (activeDepartmentId === 'all' && !searchQuery.trim()) {
          updateSidebarActiveState(deptId);
          const targetEl = document.getElementById(`dept-${deptId}`);
          if (targetEl) {
            const yOffset = -92;
            const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        } else {
          selectDepartment(deptId);
        }
      });
    });
  }

  function setupScrollSpy() {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }
    if (activeDepartmentId !== 'all' || !('IntersectionObserver' in window)) return;

    const sections = mainContainer.querySelectorAll('.department-section');
    if (!sections.length) return;

    scrollObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        const id = visible[0].target.id.replace('dept-', '');
        updateSidebarActiveState(id);
      }
    }, {
      rootMargin: '-110px 0px -55% 0px',
      threshold: 0.05
    });

    sections.forEach(sec => scrollObserver.observe(sec));
  }

  function buildProductCardHTML(product) {
    const qty = getCartQuantity(product.id);
    const hasDiscount = product.mrp && product.mrp > product.price;
    const discountPct = hasDiscount ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

    const actionControl = qty > 0
      ? `<div class="blinkit-qty-stepper" data-product-id="${product.id}">
           <button type="button" class="blinkit-qty-btn" data-action="dec" data-id="${product.id}" aria-label="Decrease quantity">−</button>
           <span class="blinkit-qty-val">${qty}</span>
           <button type="button" class="blinkit-qty-btn" data-action="inc" data-id="${product.id}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="blinkit-add-btn" data-action="add" data-id="${product.id}">ADD</button>`;

    return `
      <article class="blinkit-card" data-product-id="${product.id}">
        <div class="blinkit-img-box">
          ${discountPct >= 5 ? `<span class="blinkit-discount-badge">${discountPct}% OFF</span>` : ''}
          <img src="${product.img}" alt="${product.name}" loading="lazy">
        </div>
        <div class="blinkit-eta-pill">⚡ ${product.eta}</div>
        <h3 class="blinkit-title">${product.name}</h3>
        <div class="blinkit-weight">${product.weight}</div>
        <div class="blinkit-footer">
          <div class="blinkit-price-col">
            <span class="blinkit-price">₹${product.price}</span>
            ${hasDiscount ? `<span class="blinkit-mrp">₹${product.mrp}</span>` : ''}
          </div>
          ${actionControl}
        </div>
      </article>
    `;
  }

  function renderDepartments() {
    const query = searchQuery.trim().toLowerCase();
    const departmentsToRender = activeDepartmentId === 'all'
      ? BLINKIT_DEPARTMENTS
      : BLINKIT_DEPARTMENTS.filter(d => d.id === activeDepartmentId);

    mainContainer.querySelectorAll('.department-section').forEach(el => el.remove());

    if (filterBanner) {
      if (activeDepartmentId !== 'all') {
        const activeDept = BLINKIT_DEPARTMENTS.find(d => d.id === activeDepartmentId);
        if (filterBannerText && activeDept) {
          filterBannerText.textContent = `Viewing Department: ${activeDept.name}`;
        }
        filterBanner.classList.add('visible');
      } else {
        filterBanner.classList.remove('visible');
      }
    }

    let totalMatches = 0;

    departmentsToRender.forEach(dept => {
      const filteredProducts = query
        ? dept.products.filter(p =>
            p.name.toLowerCase().includes(query) ||
            dept.name.toLowerCase().includes(query) ||
            p.weight.toLowerCase().includes(query)
          )
        : dept.products;

      if (filteredProducts.length === 0) return;
      totalMatches += filteredProducts.length;

      const isSingleDept = activeDepartmentId !== 'all' || query.length > 0;

      const section = document.createElement('section');
      section.className = 'department-section';
      section.id = `dept-${dept.id}`;
      section.innerHTML = `
        <div class="department-header">
          <div class="department-title-group">
            <div class="department-title-row">
              <h2 class="department-title">${dept.name}</h2>
              <span class="department-count-badge">${filteredProducts.length} items</span>
            </div>
            <p class="department-subtitle">${dept.subtitle}</p>
          </div>
          <div class="department-actions">
            ${!isSingleDept ? `
              <button type="button" class="dept-arrow-btn" data-scroll="prev" aria-label="Scroll ${dept.name} left">‹</button>
              <button type="button" class="dept-arrow-btn" data-scroll="next" aria-label="Scroll ${dept.name} right">›</button>
            ` : ''}
            <button type="button" class="dept-see-all-btn" data-dept="${dept.id}">
              ${activeDepartmentId === dept.id ? 'Show All Departments' : 'See All →'}
            </button>
          </div>
        </div>
        <div class="dept-carousel-track ${isSingleDept ? 'is-expanded' : ''}">
          ${filteredProducts.map(buildProductCardHTML).join('')}
        </div>
      `;

      const track = section.querySelector('.dept-carousel-track');
      const prevBtn = section.querySelector('[data-scroll="prev"]');
      const nextBtn = section.querySelector('[data-scroll="next"]');
      const seeAllBtn = section.querySelector('.dept-see-all-btn');

      if (prevBtn && track) {
        prevBtn.addEventListener('click', () => track.scrollBy({ left: -420, behavior: 'smooth' }));
      }
      if (nextBtn && track) {
        nextBtn.addEventListener('click', () => track.scrollBy({ left: 420, behavior: 'smooth' }));
      }
      if (seeAllBtn) {
        seeAllBtn.addEventListener('click', () => {
          const targetDept = activeDepartmentId === dept.id ? 'all' : dept.id;
          selectDepartment(targetDept);
        });
      }

      if (emptyState) {
        mainContainer.insertBefore(section, emptyState);
      } else {
        mainContainer.appendChild(section);
      }
    });

    if (emptyState) {
      emptyState.classList.toggle('visible', totalMatches === 0);
    }

    setupScrollSpy();
  }

  function findProductById(productId) {
    for (const dept of BLINKIT_DEPARTMENTS) {
      const found = dept.products.find(p => p.id === productId);
      if (found) return found;
    }
    return null;
  }

  function selectDepartment(deptId) {
    activeDepartmentId = deptId || 'all';
    highlightedSidebarId = activeDepartmentId === 'all' ? BLINKIT_DEPARTMENTS[0].id : activeDepartmentId;
    renderSidebar();
    renderDepartments();
  }

  mainContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    const product = findProductById(id);
    if (!product) return;

    if (action === 'add' && typeof addToCart === 'function') {
      addToCart({ id: product.id, name: product.name, weight: product.weight, price: product.price });
      renderDepartments();
    } else if (action === 'inc' && typeof incrementItemQuantity === 'function') {
      incrementItemQuantity(id);
      renderDepartments();
    } else if (action === 'dec' && typeof decrementItemQuantity === 'function') {
      decrementItemQuantity(id);
      renderDepartments();
    }
  });

  const cartDrawerItems = document.getElementById('cartDrawerItems');
  if (cartDrawerItems) {
    cartDrawerItems.addEventListener('click', () => {
      setTimeout(renderDepartments, 50);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (searchClear) {
        searchClear.classList.toggle('visible', searchQuery.length > 0);
      }
      renderDepartments();
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchClear.classList.remove('visible');
      renderDepartments();
    });
  }

  if (emptyResetBtn && searchInput) {
    emptyResetBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      if (searchClear) searchClear.classList.remove('visible');
      selectDepartment('all');
    });
  }

  if (backToAllDeptsBtn) {
    backToAllDeptsBtn.addEventListener('click', () => {
      selectDepartment('all');
    });
  }

  renderSidebar();
  renderDepartments();
})();
