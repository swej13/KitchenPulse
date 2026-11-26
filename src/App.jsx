import { useEffect, useMemo, useState } from "react";

const initialIngredients = [
  {"id": 1, "name": "Milk", "category": "Dairy", "quantity": 20, "unit": "litres", "minimum": 8, "cost": 62, "expiry": "2026-11-24", "supplier": "Shree Dairy"},
  {"id": 2, "name": "Khoya / Mawa", "category": "Dairy", "quantity": 8, "unit": "kg", "minimum": 3, "cost": 280, "expiry": "2026-11-23", "supplier": "Mawa House"},
  {"id": 3, "name": "Sugar", "category": "Sweeteners", "quantity": 25, "unit": "kg", "minimum": 8, "cost": 48, "expiry": "2027-05-21", "supplier": "Sweet Supply Co."},
  {"id": 4, "name": "Ghee", "category": "Dairy", "quantity": 6, "unit": "litres", "minimum": 2, "cost": 620, "expiry": "2026-12-15", "supplier": "Pure Ghee Traders"},
  {"id": 5, "name": "Besan", "category": "Flours", "quantity": 8, "unit": "kg", "minimum": 3, "cost": 95, "expiry": "2027-03-21", "supplier": "Shakti Foods"},
  {"id": 6, "name": "All-purpose Flour", "category": "Flours", "quantity": 10, "unit": "kg", "minimum": 4, "cost": 52, "expiry": "2027-02-21", "supplier": "Shakti Foods"},
  {"id": 7, "name": "Cardamom", "category": "Spices", "quantity": 0.5, "unit": "kg", "minimum": 0.15, "cost": 1800, "expiry": "2027-06-21", "supplier": "Spice Market"},
  {"id": 8, "name": "Almonds", "category": "Dry Fruits", "quantity": 2, "unit": "kg", "minimum": 0.5, "cost": 850, "expiry": "2027-01-21", "supplier": "Dry Fruit Depot"},
  {"id": 9, "name": "Cashews", "category": "Dry Fruits", "quantity": 3, "unit": "kg", "minimum": 0.75, "cost": 920, "expiry": "2027-01-21", "supplier": "Dry Fruit Depot"},
  {"id": 10, "name": "Pistachios", "category": "Dry Fruits", "quantity": 1, "unit": "kg", "minimum": 0.25, "cost": 1250, "expiry": "2027-01-21", "supplier": "Dry Fruit Depot"},
  {"id": 11, "name": "Raisins", "category": "Dry Fruits", "quantity": 2, "unit": "kg", "minimum": 0.5, "cost": 360, "expiry": "2027-02-21", "supplier": "Dry Fruit Depot"},
  {"id": 12, "name": "Saffron", "category": "Spices", "quantity": 0.05, "unit": "kg", "minimum": 0.01, "cost": 18000, "expiry": "2027-07-21", "supplier": "Spice Market"},
  {"id": 13, "name": "Cocoa Powder", "category": "Baking", "quantity": 2, "unit": "kg", "minimum": 0.5, "cost": 480, "expiry": "2027-03-21", "supplier": "Bake Essentials"},
  {"id": 14, "name": "Dark Chocolate", "category": "Baking", "quantity": 3, "unit": "kg", "minimum": 1, "cost": 650, "expiry": "2027-01-21", "supplier": "Bake Essentials"},
  {"id": 15, "name": "Baking Powder", "category": "Baking", "quantity": 0.5, "unit": "kg", "minimum": 0.1, "cost": 220, "expiry": "2027-05-21", "supplier": "Bake Essentials"},
  {"id": 16, "name": "Rice", "category": "Grains", "quantity": 5, "unit": "kg", "minimum": 2, "cost": 75, "expiry": "2027-01-21", "supplier": "Grain House"},
  {"id": 17, "name": "Paneer", "category": "Dairy", "quantity": 4, "unit": "kg", "minimum": 1.5, "cost": 340, "expiry": "2026-11-25", "supplier": "Shree Dairy"},
  {"id": 18, "name": "Tomatoes", "category": "Vegetables", "quantity": 3, "unit": "kg", "minimum": 1, "cost": 80, "expiry": "2026-11-23", "supplier": "Fresh Farm"},
  {"id": 19, "name": "Onions", "category": "Vegetables", "quantity": 4, "unit": "kg", "minimum": 1.5, "cost": 45, "expiry": "2026-11-28", "supplier": "Fresh Farm"},
  {"id": 20, "name": "Cream", "category": "Dairy", "quantity": 5, "unit": "litres", "minimum": 2, "cost": 210, "expiry": "2026-11-25", "supplier": "Shree Dairy"},
  {"id": 21, "name": "Oil", "category": "Cooking Oil", "quantity": 5, "unit": "litres", "minimum": 2, "cost": 160, "expiry": "2027-01-21", "supplier": "Oil Traders"},
  {"id": 22, "name": "Lemon", "category": "Fruits", "quantity": 1, "unit": "kg", "minimum": 0.25, "cost": 90, "expiry": "2026-11-24", "supplier": "Fresh Farm"},
  {"id": 23, "name": "Jaggery", "category": "Sweeteners", "quantity": 4, "unit": "kg", "minimum": 1, "cost": 85, "expiry": "2027-04-21", "supplier": "Sweet Supply Co."}
];

const initialRecipes = [
  {"id": 1, "name": "Rasmalai", "price": 90, "category": "Milk-based Dessert", "prepTime": 45, "allergens": "Milk, nuts", "instructions": "Bring milk to a boil and reduce slightly. Prepare soft chenna discs, simmer in lightly sweetened syrup until tender. Cool and soak in saffron-cardamom milk. Garnish with pistachios and chill before serving.", "portions": 1, "ingredients": [{"ingredientId": 1, "quantity": 0.18}, {"ingredientId": 3, "quantity": 0.035}, {"ingredientId": 7, "quantity": 0.001}, {"ingredientId": 10, "quantity": 0.003}, {"ingredientId": 12, "quantity": 0.0002}]},
  {"id": 2, "name": "Chocolate Brownie", "price": 120, "category": "Bakery Dessert", "prepTime": 35, "allergens": "Wheat, milk; recipe may contain egg", "instructions": "Melt dark chocolate with ghee. Fold in sugar, cocoa, flour and baking powder; use your kitchen's chosen binder. Bake until centre is fudgy, cool and portion.", "portions": 1, "ingredients": [{"ingredientId": 6, "quantity": 0.045}, {"ingredientId": 3, "quantity": 0.035}, {"ingredientId": 13, "quantity": 0.012}, {"ingredientId": 14, "quantity": 0.035}, {"ingredientId": 4, "quantity": 0.012}, {"ingredientId": 15, "quantity": 0.001}]},
  {"id": 3, "name": "Gulab Jamun", "price": 40, "category": "Traditional Sweet", "prepTime": 40, "allergens": "Milk, wheat", "instructions": "Mix khoya with a little flour to form a soft dough. Shape without cracks and fry slowly in ghee until golden. Soak in warm cardamom sugar syrup.", "portions": 1, "ingredients": [{"ingredientId": 2, "quantity": 0.04}, {"ingredientId": 6, "quantity": 0.008}, {"ingredientId": 4, "quantity": 0.012}, {"ingredientId": 3, "quantity": 0.04}, {"ingredientId": 7, "quantity": 0.0005}]},
  {"id": 4, "name": "Kaju Katli", "price": 80, "category": "Traditional Sweet", "prepTime": 30, "allergens": "Tree nuts", "instructions": "Grind cashews finely. Cook sugar syrup to soft consistency, add cashew powder and stir into smooth dough. Cool, knead gently, roll thin and cut diamonds.", "portions": 1, "ingredients": [{"ingredientId": 9, "quantity": 0.045}, {"ingredientId": 3, "quantity": 0.025}, {"ingredientId": 4, "quantity": 0.003}, {"ingredientId": 7, "quantity": 0.0003}]},
  {"id": 5, "name": "Motichoor Ladoo", "price": 50, "category": "Traditional Sweet", "prepTime": 50, "allergens": "May contain nuts", "instructions": "Prepare thin besan batter and fry tiny boondi droplets in ghee. Combine warm boondi with sugar syrup, cardamom and chopped nuts. Shape ladoos.", "portions": 1, "ingredients": [{"ingredientId": 5, "quantity": 0.035}, {"ingredientId": 3, "quantity": 0.03}, {"ingredientId": 4, "quantity": 0.012}, {"ingredientId": 8, "quantity": 0.003}, {"ingredientId": 7, "quantity": 0.0004}]},
  {"id": 6, "name": "Besan Barfi", "price": 45, "category": "Traditional Sweet", "prepTime": 35, "allergens": "Tree nuts", "instructions": "Roast besan slowly in ghee until aromatic. Combine with sugar syrup, cardamom and chopped almonds. Spread, cool and cut into squares.", "portions": 1, "ingredients": [{"ingredientId": 5, "quantity": 0.04}, {"ingredientId": 4, "quantity": 0.015}, {"ingredientId": 3, "quantity": 0.025}, {"ingredientId": 8, "quantity": 0.004}, {"ingredientId": 7, "quantity": 0.0003}]},
  {"id": 7, "name": "Jalebi", "price": 35, "category": "Fried Sweet", "prepTime": 35, "allergens": "Wheat", "instructions": "Prepare smooth flour batter and rest it. Pipe spirals into hot oil, fry crisp, dip briefly in warm cardamom sugar syrup and serve fresh.", "portions": 1, "ingredients": [{"ingredientId": 6, "quantity": 0.035}, {"ingredientId": 3, "quantity": 0.035}, {"ingredientId": 21, "quantity": 0.025}, {"ingredientId": 7, "quantity": 0.0002}]},
  {"id": 8, "name": "Kesar Badam Kheer", "price": 70, "category": "Milk-based Dessert", "prepTime": 55, "allergens": "Milk, tree nuts", "instructions": "Wash and soak rice. Simmer in milk, stirring regularly until creamy. Add sugar, saffron, cardamom and sliced almonds. Serve warm or chilled.", "portions": 1, "ingredients": [{"ingredientId": 1, "quantity": 0.22}, {"ingredientId": 16, "quantity": 0.018}, {"ingredientId": 3, "quantity": 0.025}, {"ingredientId": 8, "quantity": 0.006}, {"ingredientId": 12, "quantity": 0.0002}, {"ingredientId": 7, "quantity": 0.0003}]},
  {"id": 9, "name": "Chocolate Barfi", "price": 55, "category": "Fusion Sweet", "prepTime": 30, "allergens": "Milk", "instructions": "Cook khoya gently until softened. Add sugar and cocoa powder, mix until thick. Spread in tray, cool, cut and garnish with pistachios.", "portions": 1, "ingredients": [{"ingredientId": 2, "quantity": 0.045}, {"ingredientId": 3, "quantity": 0.02}, {"ingredientId": 13, "quantity": 0.008}, {"ingredientId": 10, "quantity": 0.003}, {"ingredientId": 4, "quantity": 0.004}]}
];

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function money(value) {
  return `₹${Number(value || 0).toFixed(2)}`;
}

function expiryStatus(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiry = new Date(date);
  expiry.setHours(0, 0, 0, 0);

  const days = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

  if (days < 0) return { label: "Expired", color: "bg-red-100 text-red-700" };
  if (days <= 3) return { label: "Expiring soon", color: "bg-amber-100 text-amber-700" };
  return { label: "Fresh", color: "bg-green-100 text-green-700" };
}

const foodImages = {
  "Rasmalai": "https://images.unsplash.com/photo-1579888944880-d98341245702?auto=format&fit=crop&w=900&q=85",
  "Chocolate Brownie": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
  "Gulab Jamun": "https://images.unsplash.com/photo-1601303516534-7a7a2c3f2a8b?auto=format&fit=crop&w=900&q=85",
  "Kaju Katli": "https://images.unsplash.com/photo-1615832494233-1c4f1b1a1e5f?auto=format&fit=crop&w=900&q=85",
  "Motichoor Ladoo": "https://images.unsplash.com/photo-1589301760014-d929f397b6b6?auto=format&fit=crop&w=900&q=85",
  "Besan Barfi": "https://images.unsplash.com/photo-1605197161470-3f5a9b4f8a8f?auto=format&fit=crop&w=900&q=85",
  "Jalebi": "https://images.unsplash.com/photo-1601303516534-7a7a2c3f2a8b?auto=format&fit=crop&w=900&q=85",
  "Kesar Badam Kheer": "https://images.unsplash.com/photo-1579888944880-d98341245702?auto=format&fit=crop&w=900&q=85",
  "Chocolate Barfi": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",

  "Paneer Butter Masala": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=85",
  "Veg Biryani": "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=85",
  Tomatoes: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=400&q=80",
  Milk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=400&q=80",
  Paneer: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80",
  Spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80",
  Rice: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
  Cream: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
  Onions: "https://images.unsplash.com/photo-1508313880080-c4b4b9a5a2b5?auto=format&fit=crop&w=400&q=80",
};
const ingredientImage = (name, category) => foodImages[name] || (
  category === "Vegetables" ? foodImages.Spinach :
  category === "Dairy" ? foodImages.Milk :
  category === "Grains" ? foodImages.Rice :
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=400&q=80"
);

function App() {
  const [page, setPage] = useState("Dashboard");

  const [ingredients, setIngredients] = useState(() =>
    loadData("kitchenpulse-sweets-final-ingredients", initialIngredients)
  );

  const [waste, setWaste] = useState(() =>
    loadData("kitchenpulse-sweets-final-waste", [])
  );

  const [batches, setBatches] = useState(() =>
    loadData("kitchenpulse-sweets-final-batches", [
      { id: 1, ingredientId: 1, batchNo: "MIL-001", quantity: 20, expiry: "2026-11-24" },
      { id: 2, ingredientId: 2, batchNo: "MAW-001", quantity: 8, expiry: "2026-11-23" },
      { id: 3, ingredientId: 3, batchNo: "SUG-001", quantity: 25, expiry: "2027-05-21" },
      { id: 4, ingredientId: 4, batchNo: "GHE-001", quantity: 6, expiry: "2026-12-15" },
      { id: 5, ingredientId: 5, batchNo: "BES-001", quantity: 8, expiry: "2027-03-21" },
      { id: 6, ingredientId: 6, batchNo: "FLR-001", quantity: 10, expiry: "2027-02-21" },
      { id: 7, ingredientId: 7, batchNo: "CAR-001", quantity: 0.5, expiry: "2027-06-21" },
      { id: 8, ingredientId: 8, batchNo: "ALM-001", quantity: 2, expiry: "2027-01-21" },
      { id: 9, ingredientId: 9, batchNo: "CAS-001", quantity: 3, expiry: "2027-01-21" },
      { id: 10, ingredientId: 10, batchNo: "PIS-001", quantity: 1, expiry: "2027-01-21" },
      { id: 11, ingredientId: 11, batchNo: "RAI-001", quantity: 2, expiry: "2027-02-21" },
      { id: 12, ingredientId: 12, batchNo: "SAF-001", quantity: 0.05, expiry: "2027-07-21" },
      { id: 13, ingredientId: 13, batchNo: "COC-001", quantity: 2, expiry: "2027-03-21" },
      { id: 14, ingredientId: 14, batchNo: "CHO-001", quantity: 3, expiry: "2027-01-21" },
      { id: 15, ingredientId: 15, batchNo: "BPO-001", quantity: 0.5, expiry: "2027-05-21" },
      { id: 16, ingredientId: 16, batchNo: "RIC-001", quantity: 5, expiry: "2027-01-21" },
      { id: 17, ingredientId: 17, batchNo: "PAN-001", quantity: 4, expiry: "2026-11-25" },
      { id: 18, ingredientId: 18, batchNo: "TOM-001", quantity: 3, expiry: "2026-11-23" },
      { id: 19, ingredientId: 19, batchNo: "ONI-001", quantity: 4, expiry: "2026-11-28" },
      { id: 20, ingredientId: 20, batchNo: "CRE-001", quantity: 5, expiry: "2026-11-25" },
      { id: 21, ingredientId: 21, batchNo: "OIL-001", quantity: 5, expiry: "2027-01-21" },
      { id: 22, ingredientId: 22, batchNo: "LEM-001", quantity: 1, expiry: "2026-11-24" },
      { id: 23, ingredientId: 23, batchNo: "JAG-001", quantity: 4, expiry: "2027-04-21" }
    ])
  );

  const [recipes, setRecipes] = useState(() =>
    loadData("kitchenpulse-sweets-final-recipes", initialRecipes)
  );

  const [checklist, setChecklist] = useState(() =>
    loadData("kitchenpulse-sweets-final-checklist", [
      { id: 1, task: "Check refrigerator temperature", done: false },
      { id: 2, task: "Check ingredient expiry dates", done: false },
      { id: 3, task: "Sanitize kitchen surfaces", done: false },
      { id: 4, task: "Check inventory levels", done: false },
      { id: 5, task: "Clean kitchen equipment", done: false },
    ])
  );

  const [orders, setOrders] = useState(() =>
    loadData("kitchenpulse-sweets-final-orders", [])
  );

  const [receipts, setReceipts] = useState(() => loadData("kitchenpulse-sweets-final-receipts", []));
  const [productionRecords, setProductionRecords] = useState(() => loadData("kitchenpulse-sweets-final-production", []));
  const [salesRecords, setSalesRecords] = useState(() => loadData("kitchenpulse-sweets-final-sales", []));
  const [customerRecords, setCustomerRecords] = useState(() => loadData("kitchenpulse-sweets-final-customers", []));
  const [receivingForm, setReceivingForm] = useState({ ingredientId: "", quantity: "", unitCost: "", supplier: "", invoiceNo: "", batchNo: "", expiry: "", receivedDate: new Date().toISOString().slice(0, 10) });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showIngredientModal, setShowIngredientModal] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState(null);

  const [showWasteModal, setShowWasteModal] = useState(false);
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);

  const [ingredientForm, setIngredientForm] = useState({
    name: "",
    category: "Vegetables",
    quantity: "",
    unit: "kg",
    minimum: "",
    cost: "",
    expiry: "",
    supplier: "",
  });

  const [wasteForm, setWasteForm] = useState({
    ingredientId: "",
    quantity: "",
    reason: "Spoilage",
    date: new Date().toISOString().slice(0, 10),
  });

  const [batchForm, setBatchForm] = useState({
    ingredientId: "",
    batchNo: "",
    quantity: "",
    expiry: "",
  });

  const [recipeForm, setRecipeForm] = useState({
    name: "", price: "", category: "Main Course", prepTime: "20", instructions: "", allergens: "", ingredients: [],
  });

  const [orderForm, setOrderForm] = useState({
    recipeId: "",
    quantity: 1,
  });

  const [useBatch, setUseBatch] = useState(null);
  const [useBatchQty, setUseBatchQty] = useState("");

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-ingredients", JSON.stringify(ingredients));
  }, [ingredients]);

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-waste", JSON.stringify(waste));
  }, [waste]);

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-batches", JSON.stringify(batches));
  }, [batches]);

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-recipes", JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-checklist", JSON.stringify(checklist));
  }, [checklist]);

  useEffect(() => {
    localStorage.setItem("kitchenpulse-sweets-final-orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => { localStorage.setItem("kitchenpulse-sweets-final-receipts", JSON.stringify(receipts)); }, [receipts]);
  useEffect(() => { localStorage.setItem("kitchenpulse-sweets-final-production", JSON.stringify(productionRecords)); }, [productionRecords]);
  useEffect(() => { localStorage.setItem("kitchenpulse-sweets-final-sales", JSON.stringify(salesRecords)); }, [salesRecords]);
  useEffect(() => { localStorage.setItem("kitchenpulse-sweets-final-customers", JSON.stringify(customerRecords)); }, [customerRecords]);

  const lowStock = ingredients.filter((i) => i.quantity <= i.minimum);

  const totalWasteCost = waste.reduce((sum, item) => sum + item.loss, 0);

  const expiringItems = ingredients.filter((i) => {
    const status = expiryStatus(i.expiry);
    return status.label !== "Fresh";
  });

  const wasteQuantity = waste.reduce((sum, item) => sum + item.quantity, 0);

  const sortedBatches = [...batches].sort(
    (a, b) => new Date(a.expiry) - new Date(b.expiry)
  );

  const filteredIngredients = ingredients.filter((i) => {
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "All" ||
      (filter === "Low Stock" && i.quantity <= i.minimum) ||
      (filter === "Expiring" && expiryStatus(i.expiry).label !== "Fresh");

    return matchesSearch && matchesFilter;
  });

  function saveIngredient(e) {
    e.preventDefault();

    const data = {
      ...ingredientForm,
      quantity: Number(ingredientForm.quantity),
      minimum: Number(ingredientForm.minimum),
      cost: Number(ingredientForm.cost),
    };

    if (editingIngredient) {
      setIngredients((prev) =>
        prev.map((i) =>
          i.id === editingIngredient.id ? { ...i, ...data } : i
        )
      );
    } else {
      const newId = Date.now();

      setIngredients((prev) => [...prev, { id: newId, ...data }]);

      if (Number(data.quantity) > 0 && data.expiry) {
        setBatches((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            ingredientId: newId,
            batchNo: `BATCH-${newId.toString().slice(-5)}`,
            quantity: data.quantity,
            expiry: data.expiry,
          },
        ]);
      }
    }

    setShowIngredientModal(false);
    setEditingIngredient(null);
    resetIngredientForm();
  }

  function resetIngredientForm() {
    setIngredientForm({
      name: "",
      category: "Vegetables",
      quantity: "",
      unit: "kg",
      minimum: "",
      cost: "",
      expiry: "",
      supplier: "",
    });
  }

  function editIngredient(item) {
    setEditingIngredient(item);
    setIngredientForm({ ...item });
    setShowIngredientModal(true);
  }

  function deleteIngredient(id) {
    if (!window.confirm("Delete this ingredient?")) return;

    setIngredients((prev) => prev.filter((i) => i.id !== id));
    setBatches((prev) => prev.filter((b) => b.ingredientId !== id));
  }

  function recordWaste(e) {
    e.preventDefault();

    const ingredient = ingredients.find(
      (i) => i.id === Number(wasteForm.ingredientId)
    );

    if (!ingredient) return;

    const quantity = Number(wasteForm.quantity);

    if (quantity <= 0 || quantity > ingredient.quantity) {
      alert("Please enter a valid waste quantity.");
      return;
    }

    const loss = quantity * ingredient.cost;

    const record = {
      id: Date.now(),
      ingredientId: ingredient.id,
      ingredientName: ingredient.name,
      quantity,
      unit: ingredient.unit,
      reason: wasteForm.reason,
      date: wasteForm.date,
      loss,
    };

    setWaste((prev) => [record, ...prev]);

    setIngredients((prev) =>
      prev.map((i) =>
        i.id === ingredient.id
          ? { ...i, quantity: Math.max(0, i.quantity - quantity) }
          : i
      )
    );

    deductFromBatches(ingredient.id, quantity);

    setShowWasteModal(false);
    setWasteForm({
      ingredientId: "",
      quantity: "",
      reason: "Spoilage",
      date: new Date().toISOString().slice(0, 10),
    });
  }

  function deductFromBatches(ingredientId, quantity) {
    let remaining = quantity;

    setBatches((prev) => {
      const sorted = [...prev]
        .filter((b) => b.ingredientId === ingredientId)
        .sort((a, b) => new Date(a.expiry) - new Date(b.expiry));

      const updates = new Map();

      sorted.forEach((batch) => {
        if (remaining <= 0) return;

        const deduction = Math.min(batch.quantity, remaining);
        updates.set(batch.id, batch.quantity - deduction);
        remaining -= deduction;
      });

      return prev
        .map((b) => updates.has(b.id) ? { ...b, quantity: updates.get(b.id) } : b)
        .filter((b) => b.quantity > 0);
    });
  }

  function deleteWaste(id) {
    setWaste((prev) => prev.filter((w) => w.id !== id));
  }

  function saveBatch(e) {
    e.preventDefault();

    const ingredientId = Number(batchForm.ingredientId);
    const quantity = Number(batchForm.quantity);

    if (!ingredientId || quantity <= 0) {
      alert("Select an ingredient and valid quantity.");
      return;
    }

    const newBatch = {
      id: Date.now(),
      ingredientId,
      batchNo: batchForm.batchNo || `BATCH-${Date.now().toString().slice(-5)}`,
      quantity,
      expiry: batchForm.expiry,
    };

    setBatches((prev) => [...prev, newBatch]);

    setIngredients((prev) =>
      prev.map((i) =>
        i.id === ingredientId
          ? { ...i, quantity: i.quantity + quantity }
          : i
      )
    );

    setShowBatchModal(false);
    setBatchForm({ ingredientId: "", batchNo: "", quantity: "", expiry: "" });
  }

  function consumeBatch(e) {
    e.preventDefault();

    if (!useBatch) return;

    const quantity = Number(useBatchQty);

    if (quantity <= 0 || quantity > useBatch.quantity) {
      alert("Enter a valid batch quantity.");
      return;
    }

    setBatches((prev) =>
      prev.map((b) =>
        b.id === useBatch.id
          ? { ...b, quantity: b.quantity - quantity }
          : b
      ).filter((b) => b.quantity > 0)
    );

    setIngredients((prev) =>
      prev.map((i) =>
        i.id === useBatch.ingredientId
          ? { ...i, quantity: Math.max(0, i.quantity - quantity) }
          : i
      )
    );

    setUseBatch(null);
    setUseBatchQty("");
  }

  function addRecipeIngredient() {
    setRecipeForm((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, { ingredientId: "", quantity: "" }],
    }));
  }

  function updateRecipeIngredient(index, field, value) {
    setRecipeForm((prev) => ({
      ...prev,
      ingredients: prev.ingredients.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function removeRecipeIngredient(index) {
    setRecipeForm((prev) => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index),
    }));
  }

  function saveRecipe(e) {
    e.preventDefault();

    if (!recipeForm.name || !recipeForm.price || recipeForm.ingredients.length === 0) {
      alert("Please complete recipe details.");
      return;
    }

    const cleanIngredients = recipeForm.ingredients.map((item) => ({
      ingredientId: Number(item.ingredientId),
      quantity: Number(item.quantity),
    }));

    if (cleanIngredients.some((item) => !item.ingredientId || item.quantity <= 0)) {
      alert("Please enter valid ingredient quantities.");
      return;
    }

    setRecipes((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: recipeForm.name,
        price: Number(recipeForm.price),
        category: recipeForm.category || "Main Course",
        prepTime: Number(recipeForm.prepTime || 20),
        instructions: recipeForm.instructions || "Prepare ingredients, cook thoroughly, season to taste and serve hot.",
        allergens: recipeForm.allergens || "Not specified",
        portions: 1,
        ingredients: cleanIngredients,
      },
    ]);

    setShowRecipeModal(false);
    setRecipeForm({ name: "", price: "", category: "Main Course", prepTime: "20", instructions: "", allergens: "", ingredients: [] });
  }

  function getRecipeCost(recipe) {
    return recipe.ingredients.reduce((sum, ri) => {
      const ingredient = ingredients.find((i) => i.id === ri.ingredientId);
      return sum + (ingredient ? ri.quantity * ingredient.cost : 0);
    }, 0);
  }

  function getRecipeAvailability(recipe) {
    const availability = recipe.ingredients.map((ri) => {
      const ingredient = ingredients.find((i) => i.id === ri.ingredientId);
      if (!ingredient) return 0;
      return ri.quantity > 0 ? Math.floor(ingredient.quantity / ri.quantity) : 0;
    });

    return availability.length ? Math.min(...availability) : 0;
  }

  function getRecipeProfit(recipe) {
    return recipe.price - getRecipeCost(recipe);
  }

  function deleteRecipe(id) {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  }

  function createOrder(e) {
    e.preventDefault();

    const recipe = recipes.find((r) => r.id === Number(orderForm.recipeId));
    const quantity = Number(orderForm.quantity);

    if (!recipe || quantity <= 0) return;

    const canMake = getRecipeAvailability(recipe);

    if (quantity > canMake) {
      alert(`Insufficient stock! You can currently prepare ${canMake} portions.`);
      return;
    }

    recipe.ingredients.forEach((ri) => {
      const amount = ri.quantity * quantity;
      setIngredients((prev) =>
        prev.map((i) =>
          i.id === ri.ingredientId
            ? { ...i, quantity: Math.max(0, i.quantity - amount) }
            : i
        )
      );
      deductFromBatches(ri.ingredientId, amount);
    });

    const newOrder = {
      id: Date.now(),
      recipeName: recipe.name,
      quantity,
      unitPrice: Number(recipe.price || 0),
      total: Number(recipe.price || 0) * quantity,
      ticket: `TK-${String(Date.now()).slice(-6)}`,
      status: "Preparing",
      date: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    setShowOrderModal(false);
    setOrderForm({ recipeId: "", quantity: 1 });
  }

  function updateOrderStatus(id, status) {
    setOrders((prev) =>
      prev.map((o) => o.id === id ? { ...o, status } : o)
    );
  }

  function toggleChecklist(id) {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  function addChecklistItem() {
    const task = window.prompt("Enter checklist task:");
    if (!task) return;

    setChecklist((prev) => [...prev, { id: Date.now(), task, done: false }]);
  }

  function receiveStock(e) {
    e.preventDefault();
    const ingredientId = Number(receivingForm.ingredientId);
    const quantity = Number(receivingForm.quantity);
    const unitCost = Number(receivingForm.unitCost);
    const ingredient = ingredients.find((item) => Number(item.id) === ingredientId);
    if (!ingredient || quantity <= 0 || unitCost <= 0 || !receivingForm.expiry) { alert("Please complete the required delivery details."); return; }
    const batchNo = receivingForm.batchNo.trim() || `RCV-${Date.now().toString().slice(-6)}`;
    const receipt = { id: Date.now(), ingredientId, ingredientName: ingredient.name, quantity, unit: ingredient.unit, unitCost, totalCost: quantity * unitCost, supplier: receivingForm.supplier.trim() || ingredient.supplier || "Not specified", invoiceNo: receivingForm.invoiceNo.trim() || "—", batchNo, expiry: receivingForm.expiry, receivedDate: receivingForm.receivedDate };
    setIngredients((prev) => prev.map((item) => item.id === ingredientId ? { ...item, quantity: Number(item.quantity) + quantity, cost: unitCost, supplier: receipt.supplier, expiry: receipt.expiry } : item));
    setBatches((prev) => [...prev, { id: Date.now() + 1, ingredientId, batchNo, quantity, expiry: receivingForm.expiry, supplier: receipt.supplier, invoiceNo: receipt.invoiceNo, receivedDate: receipt.receivedDate }]);
    setReceipts((prev) => [receipt, ...prev]);
    setReceivingForm({ ingredientId: "", quantity: "", unitCost: "", supplier: "", invoiceNo: "", batchNo: "", expiry: "", receivedDate: new Date().toISOString().slice(0, 10) });
    alert(`${ingredient.name}: ${quantity} ${ingredient.unit} received and stock updated.`);
  }

  function ReceivingPage() {
    const selectedIngredient = ingredients.find((item) => Number(item.id) === Number(receivingForm.ingredientId));
    const todayReceipts = receipts.filter((r) => r.receivedDate === new Date().toISOString().slice(0, 10));
    const todaySpend = todayReceipts.reduce((sum, r) => sum + Number(r.totalCost || 0), 0);
    return (
      <div className="space-y-6">
        <PageHeader title="Stock Receiving" subtitle="Record supplier deliveries. Stock and batch expiry update automatically." />
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-100 to-green-50 border border-emerald-200"><p className="text-sm text-emerald-800">Receipts recorded</p><p className="text-3xl font-extrabold text-emerald-900 mt-2">{receipts.length}</p><p className="text-xs mt-1 text-emerald-700">All-time deliveries</p></div>
          <div className="rounded-2xl p-5 bg-gradient-to-br from-amber-100 to-orange-50 border border-amber-200"><p className="text-sm text-amber-800">Today's deliveries</p><p className="text-3xl font-extrabold text-amber-900 mt-2">{todayReceipts.length}</p><p className="text-xs mt-1 text-amber-700">Receipts entered today</p></div>
          <div className="rounded-2xl p-5 bg-gradient-to-br from-blue-100 to-sky-50 border border-blue-200"><p className="text-sm text-blue-800">Today's recorded spend</p><p className="text-3xl font-extrabold text-blue-900 mt-2">{money(todaySpend)}</p><p className="text-xs mt-1 text-blue-700">Based on entered purchase costs</p></div>
        </div>
        <div className="grid xl:grid-cols-[1fr_1.15fr] gap-6 items-start">
          <div className="bg-white rounded-3xl border border-emerald-100 p-5 md:p-6 shadow-sm">
            <div className="mb-5"><h2 className="text-xl font-bold text-gray-800">📦 Receive a delivery</h2><p className="text-sm text-gray-500 mt-1">Complete delivery details to update inventory.</p></div>
            <form onSubmit={receiveStock} className="space-y-4">
              <Field label="Ingredient"><select required className="input" value={receivingForm.ingredientId} onChange={(e) => { const item = ingredients.find((i) => Number(i.id) === Number(e.target.value)); setReceivingForm((f) => ({ ...f, ingredientId: e.target.value, supplier: item?.supplier || "", unitCost: item?.cost || "" })); }}><option value="">Choose an ingredient</option>{ingredients.map((i) => <option key={i.id} value={i.id}>{i.name} — current: {i.quantity} {i.unit}</option>)}</select></Field>
              {selectedIngredient && <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-emerald-800">Current stock: <strong>{selectedIngredient.quantity} {selectedIngredient.unit}</strong> · Supplier on record: {selectedIngredient.supplier || "Not set"}</div>}
              <div className="grid grid-cols-2 gap-3"><Field label={`Quantity received (${selectedIngredient?.unit || "unit"})`}><input required type="number" min="0.01" step="0.01" className="input" value={receivingForm.quantity} onChange={(e) => setReceivingForm({ ...receivingForm, quantity: e.target.value })} placeholder="e.g. 5" /></Field><Field label="Cost per unit (₹)"><input required type="number" min="0.01" step="0.01" className="input" value={receivingForm.unitCost} onChange={(e) => setReceivingForm({ ...receivingForm, unitCost: e.target.value })} placeholder="Purchase cost" /></Field></div>
              <div className="grid grid-cols-2 gap-3"><Field label="Supplier"><input className="input" value={receivingForm.supplier} onChange={(e) => setReceivingForm({ ...receivingForm, supplier: e.target.value })} placeholder="Supplier name" /></Field><Field label="Invoice number"><input className="input" value={receivingForm.invoiceNo} onChange={(e) => setReceivingForm({ ...receivingForm, invoiceNo: e.target.value })} placeholder="e.g. INV-1024" /></Field></div>
              <div className="grid grid-cols-2 gap-3"><Field label="Batch / Lot number"><input className="input" value={receivingForm.batchNo} onChange={(e) => setReceivingForm({ ...receivingForm, batchNo: e.target.value })} placeholder="Optional" /></Field><Field label="Expiry date"><input required type="date" className="input" value={receivingForm.expiry} onChange={(e) => setReceivingForm({ ...receivingForm, expiry: e.target.value })} /></Field></div>
              <Field label="Received date"><input required type="date" className="input" value={receivingForm.receivedDate} onChange={(e) => setReceivingForm({ ...receivingForm, receivedDate: e.target.value })} /></Field>
              {Number(receivingForm.quantity) > 0 && Number(receivingForm.unitCost) > 0 && <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 flex justify-between items-center"><span className="text-sm text-amber-800">Delivery total</span><strong className="text-lg text-amber-900">{money(Number(receivingForm.quantity) * Number(receivingForm.unitCost))}</strong></div>}
              <button type="submit" className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl py-3 font-semibold shadow hover:shadow-md">Receive Stock & Update Inventory</button>
            </form>
          </div>
          <div className="bg-white rounded-3xl border border-orange-100 p-5 md:p-6 shadow-sm"><div className="flex items-center justify-between mb-4"><div><h2 className="text-xl font-bold text-gray-800">🧾 Receiving history</h2><p className="text-sm text-gray-500 mt-1">Latest deliveries and recorded purchase totals.</p></div><span className="rounded-full bg-orange-50 text-orange-700 px-3 py-1 text-xs font-semibold">{receipts.length} records</span></div>
            {receipts.length === 0 ? <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50/50 p-8 text-center"><div className="text-4xl mb-2">🚚</div><p className="font-semibold text-gray-700">No deliveries recorded yet</p><p className="text-sm text-gray-500 mt-1">Your saved receipts will appear here.</p></div> : <div className="space-y-3 max-h-[760px] overflow-auto">{receipts.map((r) => <div key={r.id} className="rounded-xl border border-gray-100 bg-gradient-to-r from-white to-orange-50/50 p-4"><div className="flex justify-between gap-3"><div><p className="font-bold text-gray-800">{r.ingredientName}</p><p className="text-xs text-gray-500 mt-1">{r.supplier} · Invoice {r.invoiceNo}</p></div><strong className="text-emerald-700">{money(r.totalCost)}</strong></div><div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 text-xs"><div><span className="text-gray-400 block">Quantity</span><strong>{r.quantity} {r.unit}</strong></div><div><span className="text-gray-400 block">Batch</span><strong>{r.batchNo}</strong></div><div><span className="text-gray-400 block">Expiry</span><strong>{r.expiry}</strong></div><div><span className="text-gray-400 block">Received</span><strong>{r.receivedDate}</strong></div></div></div>)}</div>}
          </div>
        </div>
      </div>
    );
  }

  function generatePurchaseList() {
    return ingredients
      .filter((i) => i.quantity <= i.minimum)
      .map((i) => ({
        ...i,
        suggested: Math.max(i.minimum * 2 - i.quantity, i.minimum),
      }));
  }

  const purchaseItems = generatePurchaseList();

  const navItems = [
    { name: "Dashboard", icon: "▦" },
    { name: "Inventory", icon: "▤" },
    { name: "Waste Management", icon: "♻" },
    { name: "Expiry & Batches", icon: "◷" },
    { name: "Recipes", icon: "♨" },
    { name: "Purchase List", icon: "🛒" },
    { name: "Stock Receiving", icon: "📦" },
    { name: "Production Planner", icon: "🧁" },
    { name: "Production Tracker", icon: "🏭" },
    { name: "Sales & Billing (POS)", icon: "🧾" },
    { name: "Customers", icon: "👥" },
    { name: "Kitchen Orders", icon: "🍳" },
    { name: "Daily Checklist", icon: "✓" },
  ];

  function StatCard({ title, value, subtitle, icon }) {
    return (
      <div className="bg-white rounded-2xl border border-emerald-50 shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 transition duration-200">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">{title}</p>
          <span className="text-2xl">{icon}</span>
        </div>
        <h2 className="text-2xl font-bold mt-3 text-gray-800">{value}</h2>
        <p className="text-xs text-gray-400 mt-2">{subtitle}</p>
      </div>
    );
  }

  function Badge({ children, color = "bg-gray-100 text-gray-600" }) {
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${color}`}>
        {children}
      </span>
    );
  }

  function PageHeader({ title, subtitle, button, action }) {
    return (
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
        </div>
        {button && (
          <button
            onClick={action}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium"
          >
            {button}
          </button>
        )}
      </div>
    );
  }

  function IngredientFormModal() {
    return (
      <Modal title={editingIngredient ? "Edit Ingredient" : "Add Ingredient"} onClose={() => {
        setShowIngredientModal(false);
        setEditingIngredient(null);
        resetIngredientForm();
      }}>
        <form onSubmit={saveIngredient} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Ingredient Name">
              <input required className="input" value={ingredientForm.name} onChange={(e) => setIngredientForm({ ...ingredientForm, name: e.target.value })} />
            </Field>
            <Field label="Category">
              <select className="input" value={ingredientForm.category} onChange={(e) => setIngredientForm({ ...ingredientForm, category: e.target.value })}>
                {["Vegetables", "Dairy", "Grains", "Meat", "Spices", "Other"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Quantity">
              <input required type="number" min="0" step="0.01" className="input" value={ingredientForm.quantity} onChange={(e) => setIngredientForm({ ...ingredientForm, quantity: e.target.value })} />
            </Field>
            <Field label="Unit">
              <select className="input" value={ingredientForm.unit} onChange={(e) => setIngredientForm({ ...ingredientForm, unit: e.target.value })}>
                {["kg", "g", "litres", "ml", "pcs", "pack"].map((u) => <option key={u}>{u}</option>)}
              </select>
            </Field>
            <Field label="Minimum Stock">
              <input required type="number" min="0" step="0.01" className="input" value={ingredientForm.minimum} onChange={(e) => setIngredientForm({ ...ingredientForm, minimum: e.target.value })} />
            </Field>
            <Field label="Cost per Unit (₹)">
              <input required type="number" min="0" step="0.01" className="input" value={ingredientForm.cost} onChange={(e) => setIngredientForm({ ...ingredientForm, cost: e.target.value })} />
            </Field>
            <Field label="Expiry Date">
              <input type="date" className="input" value={ingredientForm.expiry} onChange={(e) => setIngredientForm({ ...ingredientForm, expiry: e.target.value })} />
            </Field>
            <Field label="Supplier">
              <input className="input" value={ingredientForm.supplier} onChange={(e) => setIngredientForm({ ...ingredientForm, supplier: e.target.value })} />
            </Field>
          </div>
          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Save Ingredient</button>
        </form>
      </Modal>
    );
  }

  function Modal({ title, onClose, children }) {
    return (
      <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl">✕</button>
          </div>
          {children}
        </div>
      </div>
    );
  }

  function Field({ label, children }) {
    return (
      <div>
        <label className="text-sm font-medium text-gray-700 block mb-1">{label}</label>
        {children}
      </div>
    );
  }

  function Dashboard() {
    const today = new Date().toISOString().slice(0, 10);
    const todayOrders = orders.filter((o) => o.date?.slice(0, 10) === today);
    const servedOrders = todayOrders.filter((o) => o.status === "Served");
    const todayRevenue = servedOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const pendingOrderValue = todayOrders.filter((o) => o.status !== "Served" && o.status !== "Cancelled").reduce((sum, o) => sum + (o.total || 0), 0);
    const averageOrderValue = servedOrders.length ? todayRevenue / servedOrders.length : 0;
    const inventoryValue = ingredients.reduce((sum, i) => sum + i.quantity * i.cost, 0);
    const categoryValues = ingredients.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.quantity * item.cost;
      return acc;
    }, {});
    const categoryEntries = Object.entries(categoryValues).sort((a, b) => b[1] - a[1]);
    const maxCategoryValue = Math.max(...categoryEntries.map(([, value]) => value), 1);
    const reasonTotals = waste.reduce((acc, item) => {
      acc[item.reason] = (acc[item.reason] || 0) + item.loss;
      return acc;
    }, {});
    const wasteEntries = Object.entries(reasonTotals).sort((a, b) => b[1] - a[1]);
    const expiryBuckets = ingredients.reduce((acc, item) => {
      const d = new Date(item.expiry + "T00:00:00");
      const t = new Date(); t.setHours(0,0,0,0);
      const days = Math.ceil((d - t) / 86400000);
      if (days < 0) acc.expired.push(item);
      else if (days <= 3) acc.urgent.push(item);
      else if (days <= 7) acc.soon.push(item);
      else acc.fresh.push(item);
      return acc;
    }, { expired: [], urgent: [], soon: [], fresh: [] });
    const expiryTotal = ingredients.length || 1;
    const expiryRing = `conic-gradient(#ef4444 0 ${expiryBuckets.expired.length/expiryTotal*100}%, #f97316 ${expiryBuckets.expired.length/expiryTotal*100}% ${(expiryBuckets.expired.length+expiryBuckets.urgent.length)/expiryTotal*100}%, #f59e0b ${(expiryBuckets.expired.length+expiryBuckets.urgent.length)/expiryTotal*100}% ${(expiryBuckets.expired.length+expiryBuckets.urgent.length+expiryBuckets.soon.length)/expiryTotal*100}%, #10b981 ${(expiryBuckets.expired.length+expiryBuckets.urgent.length+expiryBuckets.soon.length)/expiryTotal*100}% 100%)`;

    return (
      <>
        <div className="relative overflow-hidden rounded-[2rem] mb-7 min-h-[240px] md:min-h-[280px] bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-800 shadow-xl">
          <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&w=1400&q=85')" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-950/90 to-transparent" />
          <div className="relative z-10 p-7 md:p-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/20 px-3 py-1 text-xs text-emerald-100 mb-4">✦ SMART KITCHEN CONTROL</span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Good food. <span className="text-emerald-300">Great operations.</span></h1>
            <p className="text-emerald-100/90 mt-3 max-w-lg text-sm md:text-base">Welcome to The Swe Kitchen. Keep your inventory fresh, your team in sync and every service running smoothly.</p>
            <div className="flex flex-wrap gap-3 mt-6"><button onClick={() => setPage("Inventory")} className="bg-white text-emerald-950 font-semibold px-5 py-3 rounded-xl hover:bg-emerald-50 transition shadow">View inventory →</button><button onClick={() => setPage("Kitchen Orders")} className="bg-white/10 border border-white/20 text-white px-5 py-3 rounded-xl hover:bg-white/20 transition">Kitchen orders</button><button onClick={() => setPage("Purchase List")} className="bg-white/10 border border-white/20 text-white px-5 py-3 rounded-xl hover:bg-white/20 transition">Restock supplies</button></div>
          </div>
          <div className="absolute right-6 bottom-5 hidden lg:block text-7xl drop-shadow-lg">🥗</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Ingredients" value={ingredients.length} subtitle="Tracked inventory items" icon="📦" />
          <StatCard title="Low Stock" value={lowStock.length} subtitle="Needs replenishment" icon="⚠️" />
          <StatCard title="Inventory Value" value={money(inventoryValue)} subtitle="Estimated current stock value" icon="💰" />
          <StatCard title="Today's Orders" value={todayOrders.length} subtitle="Orders created today" icon="🍳" />
          <StatCard title="Waste Cost" value={money(totalWasteCost)} subtitle="Recorded waste loss" icon="♻️" />
          <StatCard title="Expiry Alerts" value={expiringItems.length} subtitle="Expired or expiring soon" icon="⏰" />
          <StatCard title="Menu Items" value={recipes.length} subtitle="Recipes configured" icon="🍽️" />
          <StatCard title="Orders In Progress" value={orders.filter((o) => o.status === "Preparing").length} subtitle="Currently being prepared" icon="🧑‍🍳" />
        </div>

        <div className="rounded-[2rem] p-5 md:p-7 mb-6 border border-white/70 bg-gradient-to-br from-white via-orange-50 to-emerald-50 shadow-lg overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div><p className="text-xs font-bold tracking-widest text-emerald-700 uppercase">Live freshness pulse</p><h2 className="text-xl md:text-2xl font-extrabold text-slate-800 mt-1">Expiry risk at a glance</h2></div>
            <button onClick={() => setPage("Batch Stock")} className="rounded-xl px-4 py-2 text-sm font-bold bg-emerald-700 text-white hover:bg-emerald-800">Review batches →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-center">
            <div className="md:col-span-2 flex items-center justify-center">
              <div className="relative w-44 h-44 rounded-full p-3 shadow-inner" style={{background:expiryRing}}>
                <div className="w-full h-full rounded-full bg-white/95 flex flex-col items-center justify-center shadow-sm"><span className="text-4xl font-black text-slate-800">{expiryBuckets.expired.length+expiryBuckets.urgent.length+expiryBuckets.soon.length}</span><span className="text-xs font-semibold text-slate-500">at-risk items</span><span className="text-[10px] text-slate-400 mt-1">of {ingredients.length} tracked</span></div>
              </div>
            </div>
            <div className="md:col-span-3 grid grid-cols-2 gap-3">
              {[{label:"Expired",items:expiryBuckets.expired,icon:"🚨",style:"from-red-100 to-rose-50 border-red-200 text-red-800"},{label:"0–3 days",items:expiryBuckets.urgent,icon:"🔥",style:"from-orange-100 to-amber-50 border-orange-200 text-orange-800"},{label:"4–7 days",items:expiryBuckets.soon,icon:"⏳",style:"from-amber-100 to-yellow-50 border-amber-200 text-amber-800"},{label:"Fresh stock",items:expiryBuckets.fresh,icon:"✨",style:"from-emerald-100 to-green-50 border-emerald-200 text-emerald-800"}].map((bucket)=>
                <div key={bucket.label} className={`kp-pulse-card rounded-2xl border bg-gradient-to-br ${bucket.style} p-4`}><div className="flex justify-between items-start"><span className="text-sm font-bold">{bucket.label}</span><span className="text-xl">{bucket.icon}</span></div><p className="text-3xl font-black mt-2">{bucket.items.length}</p><p className="text-xs opacity-75 mt-1">ingredient(s)</p></div>
              )}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{[...expiryBuckets.expired,...expiryBuckets.urgent,...expiryBuckets.soon].slice(0,6).map((item)=> <span key={item.id} className="kp-alert-chip inline-flex items-center gap-2 rounded-full bg-white border border-orange-200 px-3 py-1.5 text-xs font-semibold text-slate-700"><span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"/>{item.name} · {item.expiry}</span>)}</div>
        </div>

        <div className="rounded-[2rem] border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50 shadow-lg p-5 md:p-7 mb-6 kp-pulse-card">
          <div className="flex flex-wrap justify-between items-start gap-3 mb-5">
            <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">✦ Smart Action Center</p><h2 className="text-xl md:text-2xl font-extrabold text-slate-800 mt-1">Turn alerts into kitchen actions</h2><p className="text-sm text-slate-500 mt-1">Suggested priorities based on your expiry dashboard. Confirm stock quality before use.</p></div>
            <button onClick={() => setPage("Batch Stock")} className="rounded-xl bg-violet-700 hover:bg-violet-800 text-white px-4 py-2 text-sm font-bold">Open action queue →</button>
          </div>
          {([...expiryBuckets.expired, ...expiryBuckets.urgent, ...expiryBuckets.soon].length === 0 && lowStock.length === 0) ? <div className="rounded-2xl bg-white border border-emerald-100 p-4 text-emerald-800 font-semibold">✨ All clear! No immediate expiry or low-stock priorities detected.</div> :
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[...expiryBuckets.expired, ...expiryBuckets.urgent, ...expiryBuckets.soon].slice(0,3).map((item, idx) => {
              const isExpired = expiryBuckets.expired.some(x => x.id === item.id);
              const isUrgent = expiryBuckets.urgent.some(x => x.id === item.id);
              return <div key={item.id} className={`rounded-2xl border p-4 bg-white ${isExpired ? 'border-red-200' : isUrgent ? 'border-orange-200' : 'border-amber-200'}`}>
                <div className="flex justify-between gap-2"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">Priority {idx+1}</span><span>{isExpired ? '🚨' : isUrgent ? '🔥' : '⏳'}</span></div>
                <h3 className="font-extrabold text-slate-800 mt-2">{item.name}</h3><p className={`text-sm font-semibold mt-1 ${isExpired ? 'text-red-700' : isUrgent ? 'text-orange-700' : 'text-amber-700'}`}>{isExpired ? 'Expired — isolate and assess' : isUrgent ? 'Use / plan today or within 3 days' : 'Plan usage within 7 days'}</p>
                <p className="text-sm text-slate-600 mt-2">{item.quantity} {item.unit} available · Best action: check batch details and quality, then prioritize in a suitable recipe or production plan.</p>
                <button onClick={() => setPage("Batch Stock")} className="mt-3 text-sm font-bold text-violet-700 hover:text-violet-900">Review batch →</button>
              </div>;
            })}
            {lowStock.slice(0, Math.max(0,3-[...expiryBuckets.expired,...expiryBuckets.urgent,...expiryBuckets.soon].slice(0,3).length)).map(item => <div key={`low-${item.id}`} className="rounded-2xl border border-sky-200 bg-white p-4"><div className="flex justify-between"><span className="text-xs font-bold uppercase tracking-wide text-slate-500">Restock priority</span><span>🛒</span></div><h3 className="font-extrabold text-slate-800 mt-2">{item.name}</h3><p className="text-sm font-semibold text-sky-700 mt-1">Below minimum stock</p><p className="text-sm text-slate-600 mt-2">Current: {item.quantity} {item.unit} · Minimum: {item.minimum} {item.unit}</p><button onClick={() => setPage("Purchase List")} className="mt-3 text-sm font-bold text-sky-700">Add to purchase list →</button></div>)}
          </div>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button onClick={() => setPage("Inventory")} className="text-left rounded-2xl p-5 bg-gradient-to-br from-emerald-100 to-green-50 border border-emerald-200 hover:shadow-md hover:-translate-y-0.5 transition">
            <div className="text-2xl mb-2">🥬</div><h3 className="font-bold text-emerald-900">Check ingredients</h3><p className="text-sm text-emerald-800 mt-1">{lowStock.length} item(s) below minimum stock. Review what needs restocking.</p><span className="inline-block mt-3 text-sm font-semibold text-emerald-800">Open inventory →</span>
          </button>
          <button onClick={() => setPage("Batch Stock")} className="text-left rounded-2xl p-5 bg-gradient-to-br from-amber-100 to-orange-50 border border-amber-200 hover:shadow-md hover:-translate-y-0.5 transition">
            <div className="text-2xl mb-2">📅</div><h3 className="font-bold text-amber-900">Check freshness</h3><p className="text-sm text-amber-800 mt-1">{expiringItems.length} item(s) have expiry alerts. Use earliest-expiring stock first.</p><span className="inline-block mt-3 text-sm font-semibold text-amber-800">View batches →</span>
          </button>
          <button onClick={() => setPage("Kitchen Orders")} className="text-left rounded-2xl p-5 bg-gradient-to-br from-sky-100 to-blue-50 border border-sky-200 hover:shadow-md hover:-translate-y-0.5 transition">
            <div className="text-2xl mb-2">🍳</div><h3 className="font-bold text-sky-900">Kitchen service</h3><p className="text-sm text-sky-800 mt-1">{orders.filter(o => o.status !== "Served").length} order(s) still need attention.</p><span className="inline-block mt-3 text-sm font-semibold text-sky-800">Manage orders →</span>
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
          <Panel title="Stock Alerts">
            {lowStock.length === 0 ? <Empty text="No low-stock alerts." /> :
              lowStock.map((i) => (
                <div key={i.id} className="flex justify-between items-center border-b last:border-0 py-3">
                  <div>
                    <p className="font-medium">{i.name}</p>
                    <p className="text-sm text-gray-500">Minimum: {i.minimum} {i.unit}</p>
                  </div>
                  <Badge color="bg-amber-100 text-amber-700">{i.quantity} {i.unit}</Badge>
                </div>
              ))}
          </Panel>

          <Panel title="Expiry Alerts">
            {expiringItems.length === 0 ? <Empty text="No expiry alerts." /> :
              expiringItems.map((i) => (
                <div key={i.id} className="flex justify-between items-center border-b last:border-0 py-3">
                  <div>
                    <p className="font-medium">{i.name}</p>
                    <p className="text-sm text-gray-500">{i.expiry}</p>
                  </div>
                  <Badge color={expiryStatus(i.expiry).color}>{expiryStatus(i.expiry).label}</Badge>
                </div>
              ))}
          </Panel>

          <Panel title="Inventory Value by Category">
            {categoryEntries.length === 0 ? <Empty text="Add ingredients to see inventory analytics." /> :
              categoryEntries.map(([category, value]) => (
                <div key={category} className="mb-4 last:mb-0">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-gray-700">{category}</span>
                    <span className="text-gray-500">{money(value)}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${value / maxCategoryValue * 100}%` }} />
                  </div>
                </div>
              ))}
            <div className="border-t mt-4 pt-4 flex justify-between font-semibold">
              <span>Total Inventory Value</span><span>{money(inventoryValue)}</span>
            </div>
          </Panel>

          <Panel title="Waste Analytics">
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Waste Records</p>
                <p className="text-2xl font-bold mt-2">{waste.length}</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-4">
                <p className="text-gray-500 text-sm">Total Loss</p>
                <p className="text-2xl font-bold mt-2 text-amber-700">{money(totalWasteCost)}</p>
              </div>
            </div>
            {wasteEntries.length === 0 ? <Empty text="Record waste to see loss breakdown." /> :
              wasteEntries.map(([reason, value]) => (
                <div key={reason} className="mb-4 last:mb-0">
                  <div className="flex justify-between text-sm mb-2"><span>{reason}</span><span>{money(value)}</span></div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${value / Math.max(totalWasteCost, 1) * 100}%` }} />
                  </div>
                </div>
              ))}
          </Panel>

          <Panel title="Today's Sales & Service">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <div className="rounded-2xl p-4 bg-gradient-to-br from-emerald-100 to-green-50 border border-emerald-200"><p className="text-xs text-emerald-800">Sales from served orders</p><p className="text-2xl font-extrabold text-emerald-900 mt-1">{money(todayRevenue)}</p></div>
              <div className="rounded-2xl p-4 bg-gradient-to-br from-amber-100 to-orange-50 border border-amber-200"><p className="text-xs text-amber-800">Pending order value</p><p className="text-2xl font-extrabold text-amber-900 mt-1">{money(pendingOrderValue)}</p></div>
              <div className="rounded-2xl p-4 bg-gradient-to-br from-sky-100 to-blue-50 border border-sky-200"><p className="text-xs text-sky-800">Average served order</p><p className="text-2xl font-extrabold text-sky-900 mt-1">{money(averageOrderValue)}</p></div>
            </div>
            <p className="text-xs text-gray-500">Sales are counted when an order is marked Served. Cancelled orders are excluded.</p>
          </Panel>

          <Panel title="Recipe Snapshot">
            <p className="text-gray-500 text-sm mb-4">{recipes.length} menu recipes configured</p>
            {recipes.length === 0 ? <Empty text="Add recipes to see availability." /> :
              recipes.slice(0, 5).map((r) => (
                <div key={r.id} className="flex justify-between items-center border-b last:border-0 py-3">
                  <span className="font-medium">{r.name}</span>
                  <Badge color="bg-emerald-100 text-emerald-700">{getRecipeAvailability(r)} portions</Badge>
                </div>
              ))}
          </Panel>

          <Panel title="Today's Kitchen Orders">
            {todayOrders.length === 0 ? <Empty text="No orders created today." /> :
              todayOrders.slice(0, 5).map((o) => (
                <div key={o.id} className="flex justify-between items-center border-b last:border-0 py-3 gap-3">
                  <div><p className="font-medium">{o.recipeName}</p><p className="text-xs text-gray-500">{o.quantity} portion(s) · {money(o.total || 0)}</p></div>
                  <Badge color={o.status === "Ready" ? "bg-green-100 text-green-700" : o.status === "Served" ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}>{o.status}</Badge>
                </div>
              ))}
          </Panel>
        </div>
      </>
    );
  }

  function Panel({ title, children }) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <h2 className="font-semibold text-gray-800 mb-4">{title}</h2>
        {children}
      </div>
    );
  }

  function Empty({ text }) {
    return <p className="text-gray-400 text-sm py-4">{text}</p>;
  }

  function InventoryPage() {
    return (
      <>
        <PageHeader title="Inventory" subtitle="Manage ingredients and stock levels." button="+ Add Ingredient" action={() => {
          setEditingIngredient(null);
          resetIngredientForm();
          setShowIngredientModal(true);
        }} />

        <div className="mb-5 overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 via-teal-700 to-lime-700 p-5 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <img src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85" alt="Fresh produce" className="h-28 w-full sm:w-40 object-cover rounded-2xl shadow-md"/>
            <div><p className="text-xs uppercase tracking-[0.2em] text-emerald-100">Freshness starts here</p><h2 className="text-2xl font-bold mt-1">Your ingredient pantry</h2><p className="text-emerald-50 mt-1">Keep stock fresh, balanced and ready for service.</p></div>
          </div>
        </div>
        <div className="mb-4 rounded-2xl bg-sky-50 border border-sky-100 p-4 text-sm text-sky-900">
          <p className="font-semibold">Quick guide</p><p className="mt-1">Search an ingredient, check its current stock and expiry, then use <strong>Edit</strong> to update it. Items below their minimum level are highlighted. Add deliveries through Batch Stock so expiry dates are tracked.</p>
        </div>
        <Panel title="Inventory Overview">
          <div className="flex flex-wrap gap-3 mb-5">
            <input placeholder="Search ingredients..." className="input max-w-xs" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="input max-w-xs" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Low Stock</option>
              <option>Expiring</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  {["Ingredient", "Category", "Stock", "Minimum", "Cost/Unit", "Expiry", "Supplier", "Actions"].map((h) => <th key={h} className="py-3 px-2">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {filteredIngredients.map((i) => (
                  <tr key={i.id} className="border-b last:border-0 hover:bg-emerald-50/70 transition-colors">
                    <td className="py-3 px-2 font-medium"><div className="flex items-center gap-3"><img src={ingredientImage(i.name, i.category)} alt={i.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23f9d7a5'/%3E%3Cstop offset='1' stop-color='%23f3a9a0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='900' height='500' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' font-size='100' text-anchor='middle' dominant-baseline='middle'%3E%F0%9F%8D%B0%3C/text%3E%3C/svg%3E"; }} className="h-10 w-10 rounded-xl object-cover shadow-sm"/><span>{i.name}</span></div></td>
                    <td className="py-3 px-2">{i.category}</td>
                    <td className="py-3 px-2">
                      <Badge color={i.quantity <= i.minimum ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}>
                        {i.quantity} {i.unit}
                      </Badge>
                    </td>
                    <td className="py-3 px-2">{i.minimum} {i.unit}</td>
                    <td className="py-3 px-2">{money(i.cost)}</td>
                    <td className="py-3 px-2"><Badge color={expiryStatus(i.expiry).color}>{expiryStatus(i.expiry).label}</Badge></td>
                    <td className="py-3 px-2">{i.supplier || "—"}</td>
                    <td className="py-3 px-2">
                      <div className="flex gap-2">
                        <button onClick={() => editIngredient(i)} className="text-blue-600 hover:underline">Edit</button>
                        <button onClick={() => deleteIngredient(i.id)} className="text-red-600 hover:underline">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </>
    );
  }

  function WastePage() {
    const reasonTotals = {};
    waste.forEach((w) => {
      reasonTotals[w.reason] = (reasonTotals[w.reason] || 0) + w.loss;
    });

    return (
      <>
        <PageHeader title="Waste Management" subtitle="Record, track and analyze kitchen waste." button="+ Record Waste" action={() => setShowWasteModal(true)} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatCard title="Waste Records" value={waste.length} subtitle="Total logged events" icon="♻️" />
          <StatCard title="Quantity Wasted" value={wasteQuantity.toFixed(2)} subtitle="Across recorded waste" icon="🗑️" />
          <StatCard title="Estimated Loss" value={money(totalWasteCost)} subtitle="Financial impact" icon="₹" />
        </div>

        <Panel title="Waste History">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  {["Date", "Ingredient", "Quantity", "Reason", "Estimated Loss", "Action"].map((h) => <th key={h} className="py-3 px-2">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {waste.map((w) => (
                  <tr key={w.id} className="border-b last:border-0">
                    <td className="py-3 px-2">{w.date}</td>
                    <td className="py-3 px-2 font-medium">{w.ingredientName}</td>
                    <td className="py-3 px-2">{w.quantity} {w.unit}</td>
                    <td className="py-3 px-2"><Badge>{w.reason}</Badge></td>
                    <td className="py-3 px-2 font-medium">{money(w.loss)}</td>
                    <td className="py-3 px-2"><button onClick={() => deleteWaste(w.id)} className="text-red-600">Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {waste.length === 0 && <Empty text="No waste records yet." />}
          </div>
        </Panel>

        <Panel title="Loss by Reason">
          {Object.entries(reasonTotals).length === 0 ? <Empty text="Waste analytics will appear after records are added." /> :
            Object.entries(reasonTotals).map(([reason, cost]) => (
              <div key={reason} className="mb-4">
                <div className="flex justify-between mb-1 text-sm">
                  <span>{reason}</span><span>{money(cost)}</span>
                </div>
                <div className="bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-emerald-500 h-3 rounded-full" style={{ width: `${Math.min(100, cost / Math.max(totalWasteCost, 1) * 100)}%` }} />
                </div>
              </div>
            ))}
        </Panel>
      </>
    );
  }

  function BatchPage() {
    return (
      <>
        <PageHeader title="Smart Expiry Alert Center" subtitle="Prioritize at-risk batches, prevent spoilage and use stock in expiry order." button="+ Add Batch" action={() => setShowBatchModal(true)} />
        {(() => {
          const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0);
          const daysLeft = (date) => Math.ceil((new Date(date + "T00:00:00") - dayStart) / 86400000);
          const active = batches.filter(b => Number(b.quantity) > 0);
          const expired = active.filter(b => daysLeft(b.expiry) < 0);
          const today = active.filter(b => daysLeft(b.expiry) === 0);
          const within3 = active.filter(b => daysLeft(b.expiry) > 0 && daysLeft(b.expiry) <= 3);
          const within7 = active.filter(b => daysLeft(b.expiry) > 3 && daysLeft(b.expiry) <= 7);
          const urgent = [...expired, ...today, ...within3].sort((a,b) => new Date(a.expiry)-new Date(b.expiry));
          const totalRiskValue = [...expired, ...today, ...within3, ...within7].reduce((sum,b) => {
            const ing = ingredients.find(i => i.id === b.ingredientId); return sum + (Number(b.quantity)||0)*(Number(ing?.cost)||0);
          }, 0);
          return <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-6">
              <StatCard title="Expired" value={expired.length} subtitle="Batch(es) — isolate immediately" icon="🚨" />
              <StatCard title="Expires Today" value={today.length} subtitle="Use or assess today" icon="⏰" />
              <StatCard title="Next 3 Days" value={within3.length} subtitle="High-priority batches" icon="⚠️" />
              <StatCard title="Next 7 Days" value={within7.length} subtitle="Plan usage / production" icon="📅" />
              <StatCard title="At-Risk Stock Value" value={money(totalRiskValue)} subtitle="Estimated ingredient value" icon="₹" />
            </div>
            <Panel title="🚨 Priority Action Queue">
              {urgent.length === 0 ? <Empty text="No batches in the urgent expiry window. Keep monitoring the 7-day list." /> :
                <div className="space-y-3">{urgent.map(b => { const ing=ingredients.find(i=>i.id===b.ingredientId); const d=daysLeft(b.expiry); const label=d<0?`${Math.abs(d)} day(s) expired`:d===0?"Expires today":`Expires in ${d} day(s)`; return <div key={b.id} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border p-4 ${d<0?'border-red-200 bg-red-50':d===0?'border-orange-200 bg-orange-50':'border-amber-200 bg-amber-50'}`}><div><div className="font-semibold">{ing?.name || 'Unknown ingredient'} <span className="text-xs text-gray-500">{b.batchNo}</span></div><div className="text-sm text-gray-600 mt-1">{b.quantity} {ing?.unit} · {b.expiry} · {label}</div></div><button onClick={()=>{setUseBatch(b);setUseBatchQty("");}} className="rounded-xl bg-emerald-600 px-4 py-2 text-white text-sm font-semibold">Use / Review Batch</button></div>; })}</div>}
            </Panel>
            <Panel title="Monitor — Expiring Within 7 Days">
              {([...today, ...within3, ...within7].length===0)?<Empty text="No batches expiring within the next 7 days."/>:<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-gray-500 border-b">{["Ingredient","Batch","Quantity","Expiry","Days left"].map(h=><th key={h} className="px-2 py-3">{h}</th>)}</tr></thead><tbody>{[...today,...within3,...within7].sort((a,b)=>new Date(a.expiry)-new Date(b.expiry)).map(b=>{const ing=ingredients.find(i=>i.id===b.ingredientId);return <tr key={b.id} className="border-b"><td className="px-2 py-3 font-medium">{ing?.name}</td><td className="px-2 py-3">{b.batchNo}</td><td className="px-2 py-3">{b.quantity} {ing?.unit}</td><td className="px-2 py-3">{b.expiry}</td><td className="px-2 py-3 font-semibold text-amber-700">{daysLeft(b.expiry)} day(s)</td></tr>})}</tbody></table></div>}
            </Panel>
          </>;
        })()}

        <Panel title="Batch Inventory — FEFO">
          <p className="text-sm text-gray-500 mb-4">First Expiry, First Out: use the batch with the earliest expiry date first.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  {["Ingredient", "Batch", "Quantity", "Expiry", "Status", "Action"].map((h) => <th key={h} className="py-3 px-2">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {sortedBatches.map((b) => {
                  const ingredient = ingredients.find((i) => i.id === b.ingredientId);
                  if (!ingredient) return null;

                  return (
                    <tr key={b.id} className="border-b last:border-0">
                      <td className="py-3 px-2 font-medium">{ingredient.name}</td>
                      <td className="py-3 px-2">{b.batchNo}</td>
                      <td className="py-3 px-2">{b.quantity} {ingredient.unit}</td>
                      <td className="py-3 px-2">{b.expiry}</td>
                      <td className="py-3 px-2"><Badge color={expiryStatus(b.expiry).color}>{expiryStatus(b.expiry).label}</Badge></td>
                      <td className="py-3 px-2">
                        <button onClick={() => {
                          setUseBatch(b);
                          setUseBatchQty("");
                        }} className="text-emerald-700 hover:underline">Use Stock</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {batches.length === 0 && <Empty text="No batches available." />}
          </div>
        </Panel>
      </>
    );
  }

  function RecipesPage() {
    return (
      <>
        <PageHeader title="Recipes & Menu Costing" subtitle="Ingredient quantities, freshness dates, cooking steps, allergens and food-cost tracking." button="+ Add Recipe" action={() => {
          setRecipeForm({ name: "", price: "", category: "Main Course", prepTime: "20", instructions: "", allergens: "", ingredients: [] });
          setShowRecipeModal(true);
        }} />

        <div className="mb-5 overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-600 p-5 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85" alt="Beautiful plated meal" className="h-28 w-full sm:w-40 object-cover rounded-2xl shadow-md"/>
            <div><p className="text-xs uppercase tracking-[0.2em] text-white/80">Menu studio</p><h2 className="text-2xl font-bold mt-1">Recipes that make every plate count</h2><p className="text-white/90 mt-1">Cost your dishes, check availability and plan smarter.</p></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatCard title="Menu Items" value={recipes.length} subtitle="Recipes configured" icon="🍽️" />
          <StatCard title="Average Food Cost" value={money(recipes.length ? recipes.reduce((s, r) => s + getRecipeCost(r), 0) / recipes.length : 0)} subtitle="Cost per recipe" icon="₹" />
          <StatCard title="Average Profit" value={money(recipes.length ? recipes.reduce((s, r) => s + getRecipeProfit(r), 0) / recipes.length : 0)} subtitle="Selling price minus ingredients" icon="📈" />
        </div>

        <div className="mb-4 rounded-2xl bg-violet-50 border border-violet-100 p-4 text-sm text-violet-900">
          <p className="font-semibold">How to use Menu Studio</p><p className="mt-1">Each card shows cost, estimated profit, portion availability, ingredient quantities and the next tracked expiry. Availability is based on current stock; use Batch Stock to keep received dates and expiry information accurate.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {recipes.map((recipe) => {
            const cost = getRecipeCost(recipe);
            const profit = getRecipeProfit(recipe);
            const margin = recipe.price > 0 ? (profit / recipe.price) * 100 : 0;
            const portions = getRecipeAvailability(recipe);

            return (
              <div key={recipe.id} className="overflow-hidden bg-gradient-to-br from-white via-orange-50/60 to-rose-50 border border-orange-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 rounded-3xl"> 
                <div className="relative h-44 recipe-card-image overflow-hidden">
                  <img src={foodImages[recipe.name] || "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"} alt={recipe.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23f9d7a5'/%3E%3Cstop offset='1' stop-color='%23f3a9a0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='900' height='500' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' font-size='100' text-anchor='middle' dominant-baseline='middle'%3E%F0%9F%8D%B0%3C/text%3E%3C/svg%3E"; }} className="w-full h-full object-cover"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/>
                  <div className="absolute bottom-3 left-4 right-4 text-white"><h3 className="text-xl font-bold drop-shadow">{recipe.name}</h3><p className="text-sm text-white/90">Selling Price: {money(recipe.price)}</p></div>
                </div>
                <div className="p-5">
                <div className="flex justify-end -mt-1">
                  <Badge color={portions > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                    {portions} portions available
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 my-5">
                  <div className="bg-gradient-to-br from-amber-100 to-orange-50 p-3 rounded-2xl">
                    <p className="text-xs text-gray-500">Recipe Cost</p>
                    <p className="font-bold mt-1">{money(cost)}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-100 to-green-50 p-3 rounded-2xl">
                    <p className="text-xs text-gray-500">Estimated Profit</p>
                    <p className="font-bold mt-1 text-emerald-700">{money(profit)}</p>
                  </div>
                  <div className="bg-gradient-to-br from-sky-100 to-blue-50 p-3 rounded-2xl">
                    <p className="text-xs text-gray-500">Margin</p>
                    <p className="font-bold mt-1 text-blue-700">{margin.toFixed(1)}%</p>
                  </div>
                </div>

                <h4 className="font-semibold text-sm mb-2">Ingredients per portion</h4>
                {recipe.ingredients.map((ri, index) => {
                  const ingredient = ingredients.find((i) => i.id === ri.ingredientId);
                  if (!ingredient) return null;

                  const sufficient = ingredient.quantity >= ri.quantity;

                  return (
                    <div key={index} className="flex justify-between py-2 border-b last:border-0 text-sm">
                      <span>{ingredient.name}</span>
                      <span>{ri.quantity} {ingredient.unit}</span>
                      <Badge color={sufficient ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}>
                        {sufficient ? "Available" : "Insufficient"}
                      </Badge>
                    </div>
                  );
                })}

                <div className="mt-4 rounded-2xl bg-gradient-to-br from-lime-50 to-emerald-50 border border-emerald-100 p-4">
                  <h4 className="font-semibold text-emerald-900 mb-3">🥬 Ingredient freshness & expiry</h4>
                  <div className="space-y-2">
                    {recipe.ingredients.map((ri, idx) => {
                      const ingredient = ingredients.find((i) => i.id === ri.ingredientId);
                      if (!ingredient) return null;
                      const matchingBatches = batches.filter(b => Number(b.ingredientId) === Number(ingredient.id) && Number(b.quantity) > 0).sort((a,b) => String(a.expiry).localeCompare(String(b.expiry)));
                      const nearestExpiry = matchingBatches[0]?.expiry || ingredient.expiry || "Not recorded";
                      const remaining = matchingBatches.reduce((sum,b) => sum + Number(b.quantity || 0),0);
                      const expiringSoon = nearestExpiry !== "Not recorded" && (new Date(nearestExpiry + "T00:00:00") - new Date()) / 86400000 <= 3;
                      return <div key={idx} className="flex items-center justify-between gap-3 rounded-xl bg-white/80 p-3 text-sm">
                        <div><p className="font-medium text-gray-800">{ingredient.name}</p><p className="text-xs text-gray-500">{remaining > 0 ? `${remaining} ${ingredient.unit} in tracked batches` : `${ingredient.quantity} ${ingredient.unit} in stock`}</p></div>
                        <div className="text-right"><p className={`font-medium ${expiringSoon ? "text-rose-600" : "text-gray-700"}`}>📅 {nearestExpiry}</p><p className="text-xs text-gray-500">{expiringSoon ? "Check freshness" : "Next expiry"}</p></div>
                      </div>;
                    })}
                  </div>
                </div>
                <div className="mt-4 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-pink-50 p-4 border border-orange-100">
                  <div className="flex flex-wrap gap-2 items-center mb-3"><span className="rounded-full bg-orange-100 text-orange-800 px-3 py-1 text-xs font-semibold">🍽️ {recipe.category || "Main Course"}</span><span className="rounded-full bg-pink-100 text-pink-800 px-3 py-1 text-xs font-semibold">⏱️ {recipe.prepTime || 20} min</span><span className="rounded-full bg-violet-100 text-violet-800 px-3 py-1 text-xs font-semibold">⚠️ {recipe.allergens || "Allergens not specified"}</span></div>
                  <h4 className="font-semibold text-gray-800 mb-2">👩‍🍳 Preparation method</h4><p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{recipe.instructions || "Prepare and wash ingredients. Cook thoroughly, season and serve hot."}</p>
                </div>
                <div className="flex justify-end mt-4">
                  <button onClick={() => deleteRecipe(recipe.id)} className="bg-rose-100 hover:bg-rose-200 text-rose-700 px-4 py-2 rounded-xl text-sm font-medium transition">🗑️ Delete Recipe</button>
                </div>
                </div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function PurchasePage() {
    return (
      <>
        <PageHeader title="Purchase List" subtitle="Suggested replenishment based on minimum stock." />
        <Panel title="Recommended Purchase Items">
          {purchaseItems.length === 0 ? <Empty text="All ingredients are sufficiently stocked." /> :
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-500">
                    {["Ingredient", "Current Stock", "Minimum", "Suggested Order", "Supplier", "Est. Cost"].map((h) => <th key={h} className="py-3 px-2">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {purchaseItems.map((i) => (
                    <tr key={i.id} className="border-b last:border-0">
                      <td className="py-3 px-2 font-medium"><div className="flex items-center gap-3"><img src={ingredientImage(i.name, i.category)} alt={i.name} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23f9d7a5'/%3E%3Cstop offset='1' stop-color='%23f3a9a0'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='900' height='500' fill='url(%23g)'/%3E%3Ctext x='50%25' y='50%25' font-size='100' text-anchor='middle' dominant-baseline='middle'%3E%F0%9F%8D%B0%3C/text%3E%3C/svg%3E"; }} className="h-10 w-10 rounded-xl object-cover shadow-sm"/><span>{i.name}</span></div></td>
                      <td className="py-3 px-2">{i.quantity} {i.unit}</td>
                      <td className="py-3 px-2">{i.minimum} {i.unit}</td>
                      <td className="py-3 px-2"><Badge color="bg-amber-100 text-amber-700">{i.suggested} {i.unit}</Badge></td>
                      <td className="py-3 px-2">{i.supplier || "Not assigned"}</td>
                      <td className="py-3 px-2">{money(i.suggested * i.cost)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          }
        </Panel>
      </>
    );
  }

  function ProductionPlannerPage() {
    const [targets, setTargets] = useState({});
    const plans = recipes.map((recipe) => {
      const portions = Math.max(0, Number(targets[recipe.id] || 0));
      const needs = (recipe.ingredients || []).map((ri) => {
        const ingredient = ingredients.find((i) => i.id === Number(ri.ingredientId));
        return ingredient ? { ingredient, required: Number(ri.quantity) * portions } : null;
      }).filter(Boolean);
      const shortages = needs.filter((n) => n.required > n.ingredient.quantity);
      const estimatedCost = needs.reduce((sum, n) => sum + n.required * n.ingredient.cost, 0);
      return { recipe, portions, needs, shortages, estimatedCost };
    }).filter((p) => p.portions > 0);
    const totalPlanned = plans.reduce((sum, p) => sum + p.portions, 0);
    const totalCost = plans.reduce((sum, p) => sum + p.estimatedCost, 0);
    return (
      <>
        <PageHeader title="Sweet Production Planner" subtitle="Plan today's batches before cooking. Check ingredient needs and shortages first." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <StatCard title="Planned portions" value={totalPlanned} subtitle="Across selected sweets" icon="🍮" />
          <StatCard title="Estimated ingredient cost" value={money(totalCost)} subtitle="Based on current ingredient cost" icon="💰" />
          <StatCard title="Recipes planned" value={plans.length} subtitle="Set portions below" icon="🧁" />
        </div>
        <Panel title="Choose today's production">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recipes.map((recipe) => {
              const planned = Math.max(0, Number(targets[recipe.id] || 0));
              const needList = (recipe.ingredients || []).map((ri) => {
                const ingredient = ingredients.find((i) => i.id === Number(ri.ingredientId));
                return ingredient ? { ingredient, required: Number(ri.quantity) * planned } : null;
              }).filter(Boolean);
              const shortage = needList.some((n) => n.required > n.ingredient.quantity);
              return <div key={recipe.id} className="rounded-2xl border border-orange-100 bg-gradient-to-br from-white to-orange-50 p-4">
                <div className="flex justify-between gap-3 items-start"><div><h3 className="font-bold text-gray-800">{recipe.name}</h3><p className="text-xs text-gray-500 mt-1">Selling price: {money(recipe.price)} per portion</p></div><Badge color={planned ? (shortage ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700") : "bg-gray-100 text-gray-600"}>{planned ? (shortage ? "Stock shortage" : "Stock available") : "Not planned"}</Badge></div>
                <div className="mt-3"><Field label="Target portions"><input type="number" min="0" className="input" value={targets[recipe.id] || ""} placeholder="e.g. 30" onChange={(e) => setTargets((prev) => ({ ...prev, [recipe.id]: e.target.value }))} /></Field></div>
                {planned > 0 && <div className="mt-3 rounded-xl bg-white/80 p-3 text-sm"><p className="font-semibold text-gray-700 mb-2">Ingredient check</p><div className="space-y-2">{needList.map((n) => <div key={n.ingredient.id} className="flex justify-between gap-2"><span>{n.ingredient.name}</span><span className={n.required > n.ingredient.quantity ? "text-red-600 font-semibold" : "text-emerald-700"}>{n.required.toFixed(3)} / {n.ingredient.quantity} {n.ingredient.unit}</span></div>)}</div><p className="mt-3 text-xs text-gray-500">Estimated ingredient cost: <strong>{money(needList.reduce((sum,n)=>sum+n.required*n.ingredient.cost,0))}</strong></p></div>}
              </div>;
            })}
          </div>
        </Panel>
        <Panel title="Production summary">
          {plans.length === 0 ? <Empty text="Enter target portions for one or more sweets to see a production summary." /> : <div className="space-y-4">{plans.map((p) => <div key={p.recipe.id} className="rounded-xl border border-gray-100 p-4"><div className="flex flex-wrap justify-between gap-2"><strong>{p.recipe.name}</strong><Badge color={p.shortages.length ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}>{p.shortages.length ? `${p.shortages.length} ingredient shortage(s)` : "Ready to plan"}</Badge></div><p className="text-sm text-gray-500 mt-1">{p.portions} portions · estimated cost {money(p.estimatedCost)}</p>{p.shortages.length > 0 && <p className="text-sm text-red-600 mt-2">Short: {p.shortages.map((s) => `${s.ingredient.name} (${(s.required-s.ingredient.quantity).toFixed(3)} ${s.ingredient.unit} extra needed)`).join(", ")}</p>}</div>)}</div>}
          <p className="text-xs text-gray-400 mt-4">This planner is an estimate only. It does not deduct inventory or create kitchen orders.</p>
        </Panel>
      </>
    );
  }

  function ProductionTrackerPage() {
    const [recipeId, setRecipeId] = useState("");
    const [quantity, setQuantity] = useState("");
    const [note, setNote] = useState("");
    const recipe = recipes.find((r) => Number(r.id) === Number(recipeId));
    const qty = Number(quantity || 0);
    const needs = recipe ? recipe.ingredients.map((ri) => {
      const ing = ingredients.find((i) => Number(i.id) === Number(ri.ingredientId));
      return ing ? { ingredient: ing, required: Number(ri.quantity) * qty } : null;
    }).filter(Boolean) : [];
    const shortage = needs.filter((n) => n.required > n.ingredient.quantity);
    function confirmProduction(e) {
      e.preventDefault();
      if (!recipe || qty <= 0) return;
      if (shortage.length) { alert("Insufficient ingredients. Please reduce quantity or receive stock first."); return; }
      const record = { id: Date.now(), recipeId: recipe.id, recipeName: recipe.name, quantity: qty, cost: getRecipeCost(recipe) * qty, date: new Date().toISOString(), note };
      needs.forEach(({ ingredient, required }) => {
        setIngredients((prev) => prev.map((i) => i.id === ingredient.id ? { ...i, quantity: Math.max(0, i.quantity - required) } : i));
        deductFromBatches(ingredient.id, required);
      });
      setProductionRecords((prev) => [record, ...prev]);
      setRecipeId(""); setQuantity(""); setNote("");
      alert(`${qty} portions of ${recipe.name} recorded. Ingredients deducted using batch expiry priority.`);
    }
    const today = new Date().toISOString().slice(0,10);
    const todays = productionRecords.filter((r) => r.date.slice(0,10) === today);
    const todaysQty = todays.reduce((s,r)=>s+r.quantity,0);
    const todaysCost = todays.reduce((s,r)=>s+r.cost,0);
    return <>
      <PageHeader title="Production Tracker" subtitle="Confirm actual production, deduct ingredients and keep a production history."/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Today's portions" value={todaysQty} subtitle="Production confirmed today" icon="🧁"/>
        <StatCard title="Today's production cost" value={money(todaysCost)} subtitle="Estimated ingredient cost" icon="💰"/>
        <StatCard title="Production records" value={productionRecords.length} subtitle="All saved records" icon="🧾"/>
      </div>
      <Panel title="Record actual production">
        <form onSubmit={confirmProduction} className="space-y-4">
          <Field label="Sweet / recipe"><select required className="input" value={recipeId} onChange={(e)=>setRecipeId(e.target.value)}><option value="">Choose a recipe</option>{recipes.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></Field>
          <Field label="Quantity produced (portions)"><input required min="1" type="number" className="input" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="e.g. 40"/></Field>
          <Field label="Production notes (optional)"><input className="input" value={note} onChange={(e)=>setNote(e.target.value)} placeholder="Shift, chef, special notes..."/></Field>
          {recipe && qty>0 && <div className="rounded-2xl bg-orange-50 border border-orange-100 p-4"><h3 className="font-bold mb-2">Ingredient deduction preview</h3><div className="space-y-2">{needs.map(n=><div key={n.ingredient.id} className="flex justify-between text-sm gap-2"><span>{n.ingredient.name}</span><span className={n.required>n.ingredient.quantity?"text-red-600 font-semibold":"text-emerald-700"}>{n.required.toFixed(3)} / {n.ingredient.quantity} {n.ingredient.unit}</span></div>)}</div><p className="mt-3 font-semibold">Estimated cost: {money(getRecipeCost(recipe)*qty)}</p>{shortage.length>0&&<p className="text-red-600 font-semibold mt-2">Shortage: {shortage.map(s=>s.ingredient.name).join(", ")}</p>}</div>}
          <button className="w-full rounded-xl bg-emerald-600 text-white font-semibold py-3 hover:bg-emerald-700 disabled:opacity-50" disabled={!recipe||qty<=0||shortage.length>0}>Confirm Production & Deduct Stock</button>
        </form>
      </Panel>
      <Panel title="Production history">
        {productionRecords.length===0?<Empty text="No production records yet. Confirm a production batch above to begin history tracking."/>:<div className="space-y-3 max-h-[650px] overflow-auto">{productionRecords.map(r=><div key={r.id} className="rounded-2xl border border-orange-100 bg-gradient-to-r from-white to-orange-50 p-4"><div className="flex flex-wrap justify-between gap-2"><div><strong>{r.recipeName}</strong><p className="text-xs text-gray-500 mt-1">{new Date(r.date).toLocaleString()}</p>{r.note&&<p className="text-sm text-gray-500 mt-1">{r.note}</p>}</div><div className="text-right"><p className="font-bold text-emerald-700">{r.quantity} portions</p><p className="text-xs text-gray-500">Cost {money(r.cost)}</p></div></div></div>)}</div>}
      </Panel>
    </>;
  }


  function POSPage() {
    const [cart, setCart] = useState([]);
    const [payment, setPayment] = useState("UPI");
    const [discount, setDiscount] = useState("0");
    const [customer, setCustomer] = useState("");
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const disc = Math.min(total, Math.max(0, Number(discount || 0)));
    const payable = total - disc;
    const requirements = cart.flatMap(item => {
      const recipe = recipes.find(r => Number(r.id) === Number(item.recipeId));
      return recipe ? recipe.ingredients.map(ri => ({ ingredientId: ri.ingredientId, quantity: Number(ri.quantity) * item.qty })) : [];
    }).reduce((acc, r) => { const existing = acc.find(x => x.ingredientId === r.ingredientId); if(existing) existing.quantity += r.quantity; else acc.push({...r}); return acc; }, []);
    const shortages = requirements.map(r => ({...r, ingredient: ingredients.find(i=>i.id===r.ingredientId)})).filter(r=>r.ingredient && r.quantity>r.ingredient.quantity);
    function addToCart(recipe) { setCart(prev => { const found=prev.find(x=>x.recipeId===recipe.id); return found ? prev.map(x=>x.recipeId===recipe.id?{...x,qty:x.qty+1}:x) : [...prev,{recipeId:recipe.id,name:recipe.name,price:Number(recipe.price),qty:1}]; }); }
    function changeQty(id, delta) { setCart(prev=>prev.map(x=>x.recipeId===id?{...x,qty:Math.max(1,x.qty+delta)}:x)); }
    function checkout(e) { e.preventDefault(); if(!cart.length) return; if(shortages.length){alert("Insufficient ingredients: "+shortages.map(s=>s.ingredient.name).join(", "));return;}
      const record={id:Date.now(),ticket:"KP-"+String(Date.now()).slice(-6),customer:customer.trim()||"Walk-in",items:cart.map(x=>({...x})),subtotal:total,discount:disc,total:payable,payment,date:new Date().toISOString()};
      requirements.forEach(r=>{setIngredients(prev=>prev.map(i=>i.id===r.ingredientId?{...i,quantity:Math.max(0,i.quantity-r.quantity)}:i));deductFromBatches(r.ingredientId,r.quantity);});
      setSalesRecords(prev=>[record,...prev]);setCart([]);setDiscount("0");setCustomer("");alert("Sale completed! Bill "+record.ticket);
    }
    function printReceipt(record) {
      const win = window.open("", "_blank", "width=420,height=700");
      if (!win) { alert("Please allow pop-ups to print the receipt."); return; }
      const rows = record.items.map(item => `<tr><td>${item.name}</td><td>${item.qty}</td><td>₹${(item.price*item.qty).toFixed(2)}</td></tr>`).join("");
      win.document.write(`<html><head><title>${record.ticket}</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#222;max-width:380px;margin:auto}h1{text-align:center;margin:0;color:#047857}p{text-align:center;margin:4px 0 20px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{text-align:left;padding:8px 4px;border-bottom:1px dashed #bbb}th:last-child,td:last-child{text-align:right}.totals div{display:flex;justify-content:space-between;padding:5px 0}.grand{font-size:18px;font-weight:bold;border-top:1px solid #333;padding-top:10px}.thanks{text-align:center;margin-top:25px}</style></head><body><h1>The Swe Kitchen</h1><p>KitchenPulse Sales Receipt</p><hr/><p style="text-align:left">Ticket: ${record.ticket}<br/>Date: ${new Date(record.date).toLocaleString()}<br/>Customer: ${record.customer}<br/>Payment: ${record.payment}</p><table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><div class="totals"><div><span>Subtotal</span><span>₹${record.subtotal.toFixed(2)}</span></div><div><span>Discount</span><span>-₹${record.discount.toFixed(2)}</span></div><div class="grand"><span>Total</span><span>₹${record.total.toFixed(2)}</span></div></div><div class="thanks">Thank you! Visit again ❤️</div></body></html>`);
      win.document.close(); win.focus(); win.print();
    }
    const today=new Date().toISOString().slice(0,10); const todaysSales=salesRecords.filter(s=>s.date.slice(0,10)===today);
    return <><PageHeader title="Sales & Billing (POS)" subtitle="Create bills, record payments and deduct recipe ingredients at checkout."/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"><StatCard title="Today's revenue" value={money(todaysSales.reduce((s,r)=>s+r.total,0))} subtitle="Completed sales" icon="💰"/><StatCard title="Today's bills" value={todaysSales.length} subtitle="Sales tickets" icon="🧾"/><StatCard title="Total sales records" value={salesRecords.length} subtitle="All-time bills" icon="📈"/></div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5"><Panel title="Menu / Add to bill"><div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{recipes.map(r=><div key={r.id} className="border border-orange-100 rounded-2xl p-4 bg-white flex items-center justify-between gap-3"><div><strong>{r.name}</strong><p className="text-emerald-700 font-semibold">{money(r.price)}</p></div><button onClick={()=>addToCart(r)} className="bg-emerald-600 text-white px-4 py-2 rounded-xl">+ Add</button></div>)}</div></Panel>
      <Panel title="Current Bill"><form onSubmit={checkout} className="space-y-4"><Field label="Customer (optional)"><input className="input" value={customer} onChange={e=>setCustomer(e.target.value)} placeholder="Customer name / Walk-in"/></Field>{cart.length===0?<Empty text="Add menu items to create a bill."/>:<div className="space-y-3">{cart.map(item=><div key={item.recipeId} className="flex items-center justify-between gap-3 border-b pb-3"><div className="flex-1"><strong>{item.name}</strong><p className="text-sm text-gray-500">{money(item.price)} each</p></div><div className="flex items-center gap-2"><button type="button" onClick={()=>changeQty(item.recipeId,-1)} className="px-3 py-1 rounded-lg border">−</button><span className="font-semibold">{item.qty}</span><button type="button" onClick={()=>changeQty(item.recipeId,1)} className="px-3 py-1 rounded-lg border">+</button><button type="button" onClick={()=>setCart(prev=>prev.filter(x=>x.recipeId!==item.recipeId))} className="text-red-600 px-2">×</button></div><strong>{money(item.price*item.qty)}</strong></div>)}</div>}
        <Field label="Discount (₹)"><input className="input" type="number" min="0" max={total} value={discount} onChange={e=>setDiscount(e.target.value)}/></Field><Field label="Payment method"><select className="input" value={payment} onChange={e=>setPayment(e.target.value)}><option>UPI</option><option>Cash</option><option>Card</option><option>Other</option></select></Field><div className="bg-orange-50 rounded-2xl p-4 space-y-1"><div className="flex justify-between"><span>Subtotal</span><strong>{money(total)}</strong></div><div className="flex justify-between"><span>Discount</span><strong>- {money(disc)}</strong></div><div className="flex justify-between text-lg pt-2 border-t"><strong>Grand Total</strong><strong className="text-emerald-700">{money(payable)}</strong></div></div>{shortages.length>0&&<p className="text-red-600 text-sm font-semibold">Stock shortage: {shortages.map(s=>s.ingredient.name).join(", ")}</p>}<button disabled={!cart.length||shortages.length>0} className="w-full rounded-xl bg-emerald-600 text-white py-3 font-bold">Complete Sale & Deduct Stock</button></form></Panel></div>
      <Panel title="Sales History">{salesRecords.length===0?<Empty text="No completed sales yet."/>:<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-3">Ticket</th><th className="text-left p-3">Customer</th><th className="text-left p-3">Date</th><th className="text-left p-3">Payment</th><th className="text-right p-3">Total</th><th className="text-right p-3">Receipt</th></tr></thead><tbody>{salesRecords.map(r=><tr key={r.id}><td className="p-3 font-semibold">{r.ticket}</td><td className="p-3">{r.customer}</td><td className="p-3">{new Date(r.date).toLocaleString()}</td><td className="p-3">{r.payment}</td><td className="p-3 text-right font-bold">{money(r.total)}</td><td className="p-3 text-right"><button onClick={()=>printReceipt(r)} className="rounded-lg bg-emerald-600 text-white px-3 py-2 text-xs font-semibold">Print / PDF</button></td></tr>)}</tbody></table></div>}</Panel></>;
  }


  function CustomersPage() {
    const [form, setForm] = useState({name:"",phone:"",email:"",notes:""});
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(null);
    const derived = salesRecords.filter(r=>r.customer && r.customer!=="Walk-in").map(r=>r.customer);
    const names = [...new Set([...customerRecords.map(c=>c.name), ...derived])];
    const profiles = names.map(name=>{
      const saved=customerRecords.find(c=>c.name===name)||{};
      const purchases=salesRecords.filter(r=>r.customer===name);
      return {...saved,name,orders:purchases.length,totalSpend:purchases.reduce((sum,r)=>sum+Number(r.total||0),0),points:Math.floor(purchases.reduce((sum,r)=>sum+Number(r.total||0),0)/100),lastVisit:purchases.sort((a,b)=>new Date(b.date)-new Date(a.date))[0]?.date||null,purchases};
    }).sort((a,b)=>b.totalSpend-a.totalSpend);
    const filtered=profiles.filter(c=>`${c.name} ${c.phone||""} ${c.email||""}`.toLowerCase().includes(query.toLowerCase()));
    function saveCustomer(e){e.preventDefault();if(!form.name.trim())return;if(customerRecords.some(c=>c.name.toLowerCase()===form.name.trim().toLowerCase())){alert("Customer with this name already exists.");return;}setCustomerRecords(prev=>[{id:Date.now(),...form,name:form.name.trim()},...prev]);setForm({name:"",phone:"",email:"",notes:""});}
    return <><PageHeader title="Customer Management" subtitle="Customer profiles, repeat visits, purchase history and loyalty insights."/>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"><StatCard title="Customer profiles" value={profiles.length} subtitle="Registered and sales-linked customers" icon="👥"/><StatCard title="Repeat customers" value={profiles.filter(c=>c.orders>1).length} subtitle="More than one bill" icon="🔁"/><StatCard title="Customer revenue" value={money(profiles.reduce((s,c)=>s+c.totalSpend,0))} subtitle="Linked customer purchases" icon="💰"/></div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5"><Panel title="Add customer"><form onSubmit={saveCustomer} className="space-y-3"><Field label="Name *"><input className="input" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Customer name"/></Field><Field label="Phone"><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Phone number"/></Field><Field label="Email"><input className="input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Email address"/></Field><Field label="Notes"><textarea className="input" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} placeholder="Preferences or notes"/></Field><button className="w-full rounded-xl bg-emerald-600 text-white py-3 font-semibold">Save Customer</button></form></Panel>
      <div className="xl:col-span-2"><Panel title="Customer directory"><input className="input mb-4" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, phone or email..."/>{filtered.length===0?<Empty text="No customers found. Add a profile or record a sale with a customer name."/>:<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-3">Customer</th><th className="text-left p-3">Phone</th><th className="text-center p-3">Bills</th><th className="text-right p-3">Spend</th><th className="text-center p-3">Points</th><th className="p-3">Details</th></tr></thead><tbody>{filtered.map(c=><tr key={c.id||c.name}><td className="p-3 font-semibold">{c.name}</td><td className="p-3">{c.phone||"—"}</td><td className="p-3 text-center">{c.orders}</td><td className="p-3 text-right font-semibold">{money(c.totalSpend)}</td><td className="p-3 text-center">{c.points}</td><td className="p-3 text-center"><button onClick={()=>setSelected(c)} className="rounded-lg bg-emerald-50 text-emerald-700 px-3 py-2">View</button></td></tr>)}</tbody></table></div>}</Panel></div></div>
      {selected&&<Panel title={`Purchase history: ${selected.name}`}><button onClick={()=>setSelected(null)} className="text-sm text-emerald-700 mb-3">Close details</button><p className="text-sm text-gray-600 mb-3">{selected.email||"No email"} · {selected.phone||"No phone"} · Loyalty points: {selected.points}</p>{selected.purchases.length===0?<Empty text="No purchases yet."/>:<div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr><th className="text-left p-3">Ticket</th><th className="text-left p-3">Date</th><th className="text-left p-3">Items</th><th className="text-right p-3">Total</th></tr></thead><tbody>{selected.purchases.map(r=><tr key={r.id}><td className="p-3">{r.ticket}</td><td className="p-3">{new Date(r.date).toLocaleString()}</td><td className="p-3">{r.items.map(i=>`${i.name} × ${i.qty}`).join(", ")}</td><td className="p-3 text-right font-bold">{money(r.total)}</td></tr>)}</tbody></table></div>}</Panel>}
    </>;
  }

  function KitchenPage() {
    return (
      <>
        <PageHeader title="Kitchen Orders" subtitle="Track preparation progress and manage kitchen orders." button="+ New Order" action={() => setShowOrderModal(true)} />
        <Panel title="Order Board">
          {orders.length === 0 ? <Empty text="No kitchen orders yet. Create one to get started." /> :
            <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              {[
                { label: "Preparing", count: orders.filter(o => o.status === "Preparing").length, color: "from-amber-100 to-orange-50" },
                { label: "Ready", count: orders.filter(o => o.status === "Ready").length, color: "from-sky-100 to-blue-50" },
                { label: "Served", count: orders.filter(o => o.status === "Served").length, color: "from-emerald-100 to-green-50" },
              ].map((lane) => <div key={lane.label} className={`rounded-2xl p-4 bg-gradient-to-br ${lane.color} border border-white`}><p className="text-sm text-gray-600">{lane.label}</p><p className="text-2xl font-extrabold">{lane.count}</p></div>)}
            </div>
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="border rounded-xl p-4 flex flex-wrap gap-4 justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{o.recipeName}</h3>
                    <p className="text-sm text-gray-500">{o.ticket || `Order #${o.id}`} · {o.quantity} portion(s) · {new Date(o.date).toLocaleString()}</p>
                    <p className="text-sm font-semibold text-emerald-700 mt-1">Order value: {money(o.total || 0)}</p>
                  </div>
                  <select className="input max-w-xs" value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                    {["Preparing", "Ready", "Served", "Cancelled"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              ))}
            </div>
            </>
          }
        </Panel>
      </>
    );
  }

  function ChecklistPage() {
    const completed = checklist.filter((c) => c.done).length;

    return (
      <>
        <PageHeader title="Daily Checklist" subtitle="Kitchen opening, hygiene and closing tasks." button="+ Add Task" action={addChecklistItem} />
        <Panel title="Today's Tasks">
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span>{completed} of {checklist.length} completed</span>
              <span>{checklist.length ? Math.round(completed / checklist.length * 100) : 0}%</span>
            </div>
            <div className="bg-gray-100 rounded-full h-3">
              <div className="bg-emerald-500 h-3 rounded-full transition-all" style={{ width: `${checklist.length ? completed / checklist.length * 100 : 0}%` }} />
            </div>
          </div>
          {checklist.map((item) => (
            <label key={item.id} className="flex items-center gap-3 border-b last:border-0 py-4 cursor-pointer">
              <input type="checkbox" checked={item.done} onChange={() => toggleChecklist(item.id)} className="w-5 h-5 accent-emerald-600" />
              <span className={item.done ? "line-through text-gray-400" : "text-gray-700"}>{item.task}</span>
            </label>
          ))}
        </Panel>
      </>
    );
  }

  function WasteModal() {
    const selected = ingredients.find((i) => i.id === Number(wasteForm.ingredientId));
    const previewLoss = selected && wasteForm.quantity ? Number(wasteForm.quantity) * selected.cost : 0;

    return (
      <Modal title="Record Waste" onClose={() => setShowWasteModal(false)}>
        <form onSubmit={recordWaste} className="space-y-4">
          <Field label="Ingredient">
            <select required className="input" value={wasteForm.ingredientId} onChange={(e) => setWasteForm({ ...wasteForm, ingredientId: e.target.value })}>
              <option value="">Select Ingredient</option>
              {ingredients.map((i) => <option key={i.id} value={i.id}>{i.name} ({i.quantity} {i.unit})</option>)}
            </select>
          </Field>
          <Field label="Quantity Wasted">
            <input required type="number" min="0.01" step="0.01" className="input" value={wasteForm.quantity} onChange={(e) => setWasteForm({ ...wasteForm, quantity: e.target.value })} />
          </Field>
          <Field label="Reason">
            <select className="input" value={wasteForm.reason} onChange={(e) => setWasteForm({ ...wasteForm, reason: e.target.value })}>
              {["Expired", "Overproduction", "Spoilage", "Preparation Error", "Customer Return", "Other"].map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Date">
            <input type="date" required className="input" value={wasteForm.date} onChange={(e) => setWasteForm({ ...wasteForm, date: e.target.value })} />
          </Field>
          <div className="bg-amber-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Estimated Financial Loss</p>
            <p className="text-xl font-bold text-amber-700">{money(previewLoss)}</p>
          </div>
          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Save Waste Record</button>
        </form>
      </Modal>
    );
  }

  function BatchModal() {
    return (
      <Modal title="Add Inventory Batch" onClose={() => setShowBatchModal(false)}>
        <form onSubmit={saveBatch} className="space-y-4">
          <Field label="Ingredient">
            <select required className="input" value={batchForm.ingredientId} onChange={(e) => setBatchForm({ ...batchForm, ingredientId: e.target.value })}>
              <option value="">Select ingredient</option>
              {ingredients.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </Field>
          <Field label="Batch Number">
            <input className="input" value={batchForm.batchNo} onChange={(e) => setBatchForm({ ...batchForm, batchNo: e.target.value })} placeholder="Optional" />
          </Field>
          <Field label="Quantity Received">
            <input required type="number" min="0.01" step="0.01" className="input" value={batchForm.quantity} onChange={(e) => setBatchForm({ ...batchForm, quantity: e.target.value })} />
          </Field>
          <Field label="Expiry Date">
            <input required type="date" className="input" value={batchForm.expiry} onChange={(e) => setBatchForm({ ...batchForm, expiry: e.target.value })} />
          </Field>
          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Save Batch</button>
        </form>
      </Modal>
    );
  }

  function RecipeModal() {
    return (
      <Modal title="Add Menu Recipe" onClose={() => setShowRecipeModal(false)}>
        <form onSubmit={saveRecipe} className="space-y-4">
          <Field label="Dish Name">
            <input required className="input" value={recipeForm.name} onChange={(e) => setRecipeForm({ ...recipeForm, name: e.target.value })} placeholder="e.g. Veg Thali" />
          </Field>
          <Field label="Selling Price (₹)">
            <input required type="number" min="0" className="input" value={recipeForm.price} onChange={(e) => setRecipeForm({ ...recipeForm, price: e.target.value })} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Menu Category"><select className="input" value={recipeForm.category || "Main Course"} onChange={e => setRecipeForm({...recipeForm, category:e.target.value})}><option>Main Course</option><option>Starter</option><option>Dessert</option><option>Beverage</option><option>Breakfast</option><option>Side Dish</option></select></Field>
            <Field label="Prep Time (minutes)"><input className="input" type="number" min="1" value={recipeForm.prepTime || "20"} onChange={e => setRecipeForm({...recipeForm, prepTime:e.target.value})}/></Field>
          </div>
          <Field label="Allergens / Dietary Notes"><input className="input" value={recipeForm.allergens || ""} onChange={e => setRecipeForm({...recipeForm, allergens:e.target.value})} placeholder="e.g. dairy, nuts, gluten or none"/></Field>
          <Field label="Preparation Method"><textarea className="input min-h-24" value={recipeForm.instructions || ""} onChange={e => setRecipeForm({...recipeForm, instructions:e.target.value})} placeholder="Add cooking steps, temperature, seasoning and serving notes..."/></Field>

          <div className="flex justify-between items-center">
            <h3 className="font-semibold">Recipe Ingredients</h3>
            <button type="button" onClick={addRecipeIngredient} className="text-emerald-700 text-sm font-medium">+ Add Ingredient</button>
          </div>

          {recipeForm.ingredients.map((item, index) => {
            const ingredient = ingredients.find((i) => i.id === Number(item.ingredientId));
            const cost = ingredient ? ingredient.cost * Number(item.quantity || 0) : 0;

            return (
              <div key={index} className="border rounded-xl p-3 space-y-2">
                <select required className="input" value={item.ingredientId} onChange={(e) => updateRecipeIngredient(index, "ingredientId", e.target.value)}>
                  <option value="">Select ingredient</option>
                  {ingredients.map((i) => <option key={i.id} value={i.id}>{i.name} — {i.unit}</option>)}
                </select>
                <div className="flex gap-2">
                  <input required type="number" min="0.01" step="0.01" className="input" placeholder={`Quantity${ingredient ? ` (${ingredient.unit})` : ""}`} value={item.quantity} onChange={(e) => updateRecipeIngredient(index, "quantity", e.target.value)} />
                  <button type="button" onClick={() => removeRecipeIngredient(index)} className="text-red-600 px-3">Remove</button>
                </div>
                {ingredient && <p className="text-xs text-gray-500">Ingredient cost: {money(cost)}</p>}
              </div>
            );
          })}

          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Save Recipe</button>
        </form>
      </Modal>
    );
  }

  function OrderModal() {
    const recipe = recipes.find((r) => r.id === Number(orderForm.recipeId));
    const available = recipe ? getRecipeAvailability(recipe) : 0;

    return (
      <Modal title="Create Kitchen Order" onClose={() => setShowOrderModal(false)}>
        <form onSubmit={createOrder} className="space-y-4">
          <Field label="Menu Item">
            <select required className="input" value={orderForm.recipeId} onChange={(e) => setOrderForm({ ...orderForm, recipeId: e.target.value })}>
              <option value="">Select recipe</option>
              {recipes.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </Field>
          {recipe && <div className="bg-gray-50 rounded-xl p-3 text-sm">Available portions: <strong>{available}</strong></div>}
          <Field label="Quantity">
            <input required type="number" min="1" className="input" value={orderForm.quantity} onChange={(e) => setOrderForm({ ...orderForm, quantity: e.target.value })} />
          </Field>
          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Create Order & Deduct Stock</button>
        </form>
      </Modal>
    );
  }

  function UseBatchModal() {
    if (!useBatch) return null;

    const ingredient = ingredients.find((i) => i.id === useBatch.ingredientId);

    return (
      <Modal title="Consume Batch Stock" onClose={() => setUseBatch(null)}>
        <form onSubmit={consumeBatch} className="space-y-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="font-semibold">{ingredient?.name}</p>
            <p className="text-sm text-gray-500">Batch: {useBatch.batchNo}</p>
            <p className="text-sm text-gray-500">Available: {useBatch.quantity} {ingredient?.unit}</p>
            <p className="text-sm text-gray-500">Expiry: {useBatch.expiry}</p>
          </div>
          <Field label="Quantity to Use">
            <input required type="number" min="0.01" step="0.01" max={useBatch.quantity} className="input" value={useBatchQty} onChange={(e) => setUseBatchQty(e.target.value)} />
          </Field>
          <button className="w-full bg-emerald-600 text-white rounded-xl py-3 font-medium">Deduct Batch Stock</button>
        </form>
      </Modal>
    );
  }

  const pages = {
    Dashboard: <Dashboard />,
    Inventory: <InventoryPage />,
    "Waste Management": <WastePage />,
    "Expiry & Batches": <BatchPage />,
    Recipes: <RecipesPage />,
    "Purchase List": <PurchasePage />,
    "Stock Receiving": <ReceivingPage />,
    "Production Planner": <ProductionPlannerPage />,
    "Production Tracker": <ProductionTrackerPage />,
    "Sales & Billing (POS)": <POSPage />,
    Customers: <CustomersPage />,
    "Kitchen Orders": <KitchenPage />,
    "Daily Checklist": <ChecklistPage />,
  };

  return (
    <div className="min-h-screen bg-[#f5f8f6] flex">
      <style>{`
        body { background:#fff8f1; }
        main { background: radial-gradient(circle at 90% 0%, #fff0e2 0, transparent 34%), linear-gradient(135deg,#fffaf5,#f7fbf7); }
        aside { background:linear-gradient(180deg,#fffdf8,#f2fbf5)!important; border-color:#e5eee5!important; }
        aside nav button { border-radius:14px!important; margin-bottom:5px; font-weight:600; transition:all .18s ease; }
        aside nav button:hover { transform:translateX(3px); }
        header { background:rgba(255,255,255,.82)!important; border-color:#f1e7dc!important; }
        main h1, main h2 { letter-spacing:-.025em; }
        main .rounded-3xl { border-radius:26px!important; box-shadow:0 9px 28px rgba(92,62,33,.07); }
        main .rounded-2xl { border-radius:18px!important; }
        main .shadow-md { box-shadow:0 8px 20px rgba(99,65,35,.08)!important; }
        main button { transition:transform .16s ease, box-shadow .16s ease, filter .16s ease; }
        main button:hover { filter:saturate(1.08); }
        main input, main select, main textarea { border-radius:13px!important; }
        table { border-collapse:separate!important; border-spacing:0 5px!important; }
        tbody tr { background:rgba(255,255,255,.75); }
        tbody td { border-top:1px solid #f0e6dc; border-bottom:1px solid #f0e6dc; }
        tbody td:first-child { border-left:1px solid #f0e6dc; border-radius:12px 0 0 12px; }
        tbody td:last-child { border-right:1px solid #f0e6dc; border-radius:0 12px 12px 0; }
        img { transition:transform .3s ease; }
        .recipe-card-image:hover img { transform:scale(1.035); }
        /* KitchenPulse vibrant motion polish */
        @keyframes kp-float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-5px); } }
        @keyframes kp-pulse { 0%,100% { box-shadow:0 0 0 0 rgba(16,185,129,.18); } 50% { box-shadow:0 0 0 8px rgba(16,185,129,0); } }
        @keyframes kp-shimmer { 0% { background-position:-200% 0; } 100% { background-position:200% 0; } }
        @keyframes kp-fadein { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes kp-orbit { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        body { overflow-x:hidden; }
        aside { box-shadow:8px 0 35px rgba(15,90,60,.04); }
        aside > div:first-child { position:relative; overflow:hidden; }
        aside > div:first-child:after { content:''; position:absolute; width:130px;height:130px;right:-55px;top:-70px;border-radius:50%;background:radial-gradient(circle,rgba(251,191,36,.2),transparent 70%);pointer-events:none; }
        aside nav button { position:relative; overflow:hidden; }
        aside nav button:before { content:''; position:absolute;left:0;top:15%;height:70%;width:3px;border-radius:8px;background:linear-gradient(#34d399,#fbbf24);transform:scaleY(0);transition:transform .22s ease; }
        aside nav button:hover:before, aside nav button[class*="bg-emerald-50"]:before { transform:scaleY(1); }
        aside nav button[class*="bg-emerald-50"] { background:linear-gradient(100deg,#dcfce7,#ecfdf5)!important; box-shadow:0 5px 16px rgba(16,185,129,.09); }
        aside nav button span:first-child { transition:transform .25s ease; }
        aside nav button:hover span:first-child { transform:scale(1.18) rotate(-5deg); }
        main { position:relative; isolation:isolate; }
        main:before { content:''; position:fixed; width:380px;height:380px;right:-180px;top:130px;z-index:-1;pointer-events:none;border-radius:50%;background:radial-gradient(circle,rgba(251,191,36,.12),transparent 68%); }
        main:after { content:''; position:fixed; width:320px;height:320px;left:220px;bottom:-140px;z-index:-1;pointer-events:none;border-radius:50%;background:radial-gradient(circle,rgba(52,211,153,.11),transparent 68%); }
        main .rounded-3xl, main .rounded-2xl { animation:kp-fadein .45s ease both; }
        main .rounded-3xl:hover { box-shadow:0 15px 36px rgba(92,62,33,.12); }
        main .grid > div, main .grid > button { transition:transform .24s ease,box-shadow .24s ease; }
        main .grid > div:hover, main .grid > button:hover { transform:translateY(-3px); }
        main button:not(:disabled) { position:relative; overflow:hidden; }
        main button:not(:disabled):active { transform:scale(.98); }
        main button[class*="bg-emerald-600"], main button[class*="bg-gradient-to-r"] { box-shadow:0 7px 18px rgba(16,185,129,.18); }
        main button[class*="bg-emerald-600"]:hover { box-shadow:0 10px 24px rgba(16,185,129,.28); }
        header { box-shadow:0 4px 18px rgba(50,80,60,.04); }
        header:after { content:''; position:absolute;bottom:0;left:0;width:100%;height:2px;background:linear-gradient(90%,#34d399,#fbbf24,#fb7185,#34d399);background-size:200% 100%;animation:kp-shimmer 8s linear infinite; }
        main h1 { animation:kp-fadein .4s ease both; }
        main .shadow-lg { transition:box-shadow .25s ease,transform .25s ease; }
        main .shadow-lg:hover { transform:translateY(-2px); }
        main [class*="bg-red-100"],main [class*="text-red-700"] { animation:kp-pulse 3s ease-in-out infinite; }
        main .text-3xl,main .text-4xl { letter-spacing:-.04em; }
        img { transition:transform .35s ease,filter .35s ease; }
        img:hover { filter:saturate(1.08); }
        ::selection { background:#bbf7d0;color:#064e3b; }
        @keyframes kp-ring-glow { 0%,100% {filter:drop-shadow(0 0 7px rgba(249,115,22,.12));} 50% {filter:drop-shadow(0 0 18px rgba(16,185,129,.28));} }
        .kp-pulse-card { animation:kp-fadein .55s ease both, kp-ring-glow 4s ease-in-out infinite; }
        .kp-alert-chip { animation:kp-fadein .6s ease both; transition:transform .2s ease,box-shadow .2s ease; }
        .kp-alert-chip:hover { transform:translateY(-2px);box-shadow:0 6px 15px rgba(249,115,22,.13); }
        @media(prefers-reduced-motion:reduce){ *,*:before,*:after { animation:none!important; transition:none!important; scroll-behavior:auto!important; } }
        /* Expiry alert visual emphasis */
        @keyframes kp-alertGlow { 0%,100% { box-shadow:0 0 0 0 rgba(251,146,60,.10); } 50% { box-shadow:0 0 0 7px rgba(251,146,60,.04),0 12px 30px rgba(251,146,60,.10); } }
        @keyframes kp-redGlow { 0%,100% { box-shadow:0 0 0 0 rgba(239,68,68,.12); } 50% { box-shadow:0 0 0 8px rgba(239,68,68,.03),0 12px 32px rgba(239,68,68,.13); } }
        main [class*="bg-amber-50"], main [class*="bg-orange-50"] { animation:kp-alertGlow 4s ease-in-out infinite; }
        main [class*="bg-red-50"] { animation:kp-redGlow 2.8s ease-in-out infinite; }
        main .grid > div[class*="rounded-3xl"] { background-image:linear-gradient(145deg,rgba(255,255,255,.92),rgba(255,250,245,.75)); }
        main .rounded-2xl[class*="border-amber"],main .rounded-2xl[class*="border-orange"] { position:relative; overflow:hidden; }
        main .rounded-2xl[class*="border-amber"]:after,main .rounded-2xl[class*="border-orange"]:after { content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 20%,rgba(255,255,255,.32) 45%,transparent 70%);background-size:220% 100%;animation:kp-shimmer 7s ease-in-out infinite; }
        @media(max-width:768px){ main .p-5,main .p-6 { padding:1rem!important; } }
      `}</style>

      <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col min-h-screen sticky top-0">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 text-white rounded-2xl w-11 h-11 flex items-center justify-center font-bold text-xl shadow-lg shadow-emerald-200">✦</div>
            <div>
              <h1 className="font-extrabold text-lg tracking-tight text-gray-900">KitchenPulse</h1>
              <p className="text-xs text-emerald-600">Restaurant Operations</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1 flex-1">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setPage(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left transition ${
                page === item.name
                  ? "bg-emerald-50 text-emerald-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span className="w-6 text-center">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-emerald-900 to-teal-700 text-white">
            <div className="absolute -right-3 -bottom-5 text-6xl opacity-20">🍃</div>
            <p className="font-semibold text-sm relative">The Swe Kitchen</p>
            <p className="text-xs text-emerald-100 mt-1 relative">Freshness meets efficiency</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <header className="bg-white/90 backdrop-blur border-b border-emerald-50 px-5 md:px-8 py-4 flex justify-between items-center sticky top-0 z-20">
          <div className="md:hidden font-bold text-emerald-700">KitchenPulse</div>
          <div className="hidden md:block text-sm text-gray-500">{page}</div>
          <div className="text-sm font-medium text-gray-700">👤 Restaurant Manager</div>
        </header>

        <div className="p-5 md:p-8 max-w-[1500px] mx-auto">
          {pages[page]}
        </div>
      </main>

      {showIngredientModal && <IngredientFormModal />}
      {showWasteModal && <WasteModal />}
      {showBatchModal && <BatchModal />}
      {showRecipeModal && <RecipeModal />}
      {showOrderModal && <OrderModal />}
      {useBatch && <UseBatchModal />}
    </div>
  );
}

export default App;