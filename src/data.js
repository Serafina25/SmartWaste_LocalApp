// ─── Tamil Nadu Cities & Streets ─────────────────────────────────
export const TN_DATA = {
  Chennai:      ["Anna Nagar","T. Nagar","Adyar","Velachery","Tambaram","Chromepet","Porur","Sholinganallur"],
  Coimbatore:   ["RS Puram","Gandhipuram","Saibaba Colony","Peelamedu","Singanallur","Vadavalli"],
  Madurai:      ["Anna Nagar","KK Nagar","Tallakulam","Iyer Bungalow","Simmakkal","Palanganatham"],
  Trichy:       ["Srirangam","Thillai Nagar","Ariyamangalam","Woraiyur","KK Nagar","Puthur"],
  Salem:        ["Fairlands","Suramangalam","Saradha College","Hasthampatti","Kondalampatti"],
  Tirunelveli:  ["Palayamkottai","Melapalayam","Junction","Vannarpettai","Pettai"],
  Vellore:      ["Katpadi","Sathuvachari","Gandhi Nagar","VIT Road","Gandhinagar"],
  Erode:        ["Brough Road","Perundurai Road","Chithode","Surampatti","Kasipalayam"],
};

export const ALL_CITIES = Object.keys(TN_DATA);

// ─── Demo Users ───────────────────────────────────────────────────
export const USERS = {
  admin: {
    password: "admin123", role: "admin",
    name: "Admin Controller", email: "admin@tnmc.gov.in"
  },
  user1: {
    password: "user123", role: "user",
    name: "Shereen Treesha", city: "Chennai", street: "Anna Nagar",
    phone: "9876543210", email: "shereen@gmail.com"
  },
  user2: {
    password: "user123", role: "user",
    name: "Serafina JB", city: "Coimbatore", street: "RS Puram",
    phone: "9876543211", email: "serafina@gmail.com"
  },
};

// ─── Generate Bins ────────────────────────────────────────────────
export function generateBins() {
  const bins = [];
  const collectors = ["Murugan K","Selvam R","Arjun T","Balu S","Ravi M"];
  const times = ["06:00 AM","06:15 AM","06:30 AM","06:45 AM","07:00 AM",
                 "07:15 AM","07:30 AM","08:00 AM","08:30 AM","09:00 AM"];
  let id = 1;
  Object.entries(TN_DATA).forEach(([city, streets]) => {
    streets.forEach(street => {
      const fill = Math.floor(Math.random() * 100);
      bins.push({
        id: `BIN-${String(id).padStart(4,"0")}`,
        city, street,
        fill,
        status: fill >= 80 ? "FULL" : fill >= 50 ? "HALF" : "EMPTY",
        lastUpdated: new Date(Date.now() - Math.random() * 3600000).toISOString(),
        scheduleTime: times[id % times.length],
        collectorName: collectors[id % collectors.length],
        collectorPhone: `98765${String(43200 + id).padStart(5,"0")}`,
        interval: 15,
        latitude: (8.5 + Math.random() * 5).toFixed(4),
        longitude: (76.5 + Math.random() * 5).toFixed(4),
      });
      id++;
    });
  });
  return bins;
}

// ─── Generate Notifications ───────────────────────────────────────
export function generateNotifications(bins, userCity, userStreet) {
  const relevant = bins.filter(b => b.city === userCity && b.street === userStreet);
  const notifs = [];
  relevant.forEach(bin => {
    if (bin.fill >= 80) {
      notifs.push({
        id: Date.now() + Math.random(),
        type: "alert",
        message: `Bin ${bin.id} on ${bin.street} is FULL (${bin.fill}%). Collection dispatched!`,
        time: "Just now", read: false
      });
    }
    notifs.push({
      id: Date.now() + Math.random() + 1,
      type: "schedule",
      message: `Waste collection on ${bin.street} scheduled at ${bin.scheduleTime}. Collector: ${bin.collectorName}`,
      time: "5 min ago", read: false
    });
    notifs.push({
      id: Date.now() + Math.random() + 2,
      type: "info",
      message: `Collection completed on ${bin.street}. Next pickup in 15 minutes.`,
      time: "1 hour ago", read: true
    });
  });
  // Admin gets FULL bin alerts from everywhere
  return notifs.slice(0, 8);
}
