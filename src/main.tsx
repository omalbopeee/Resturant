import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search,
  SlidersHorizontal,
  Leaf,
  MapPin,
  Wifi,
  Star,
  Phone,
  Instagram,
  X,
  Plus,
  Menu,
  Utensils,
  Flame,
  ExternalLink,
  ArrowRight,
  Home,
  LayoutGrid,
  Sparkles,
  Info,
  Heart,
  MessageCircle,
  Globe,
  ShoppingBag,
  Minus,
  Trash2,
  Share2,
} from 'lucide-react';
import './style.css';
import { OwnerGate } from './OwnerGate';
import tapxFull from './assets/tapx-full.jpg';

type Item = {
  id: string;
  name: string;
  category: string;
  description: string;
  full: string;
  image: string;
  portions: { name: string; price: number }[];
  diet: string;
  spice: string;
  allergens: string;
  available: boolean;
  visible: boolean;
};

type Special = {
  id: string;
  title: string;
  description: string;
  item: string;
  price: string;
  start: string;
  end: string;
  enabled: boolean;
};

type ListItem = {
  key: string;
  itemId: string;
  name: string;
  image: string;
  portion: string;
  price: number;
  qty: number;
};

const cats = [
  'Starters',
  'Sri Lankan Favourites',
  'Rice & Noodles',
  'Seafood',
  'Desserts',
  'Drinks',
];

const photos = [
  '1544025162-d76694265947',
  '1565680018434-b513d5e5fd47',
  '1512058564366-18510be2db19',
  '1512621776951-a57141f2eefd',
  '1547592180-85f173990554',
  '1512058564366-18510be2db19',
  '1519708227418-c8fd9a32b7a2',
  '1569718212165-3a8278d5f624',
  '1510130387422-82bed34b37e9',
  '1625944525533-473f1a3d54e7',
  '1488477181946-6428a0291777',
  '1563805042-7684c019e1cb',
  '1490474418585-ba9bad8fd0ea',
  '1513558161293-cdaf765edfd7',
  '1613478223719-2ab802602423',
  '1556679343-c7306c1976bc',
  '1513558161293-cdaf765edfd7',
];

const pic = (i: number) =>
  `https://images.unsplash.com/photo-${photos[i] || photos[13]}?auto=format&fit=crop&w=800&q=80`;

function seed() {
  const names = [
    'Vegetable Spring Rolls',
    'Crispy Calamari',
    'Chicken Kottu',
    'Vegetable Kottu',
    'Rice & Curry',
    'Vegetable Fried Rice',
    'Seafood Fried Rice',
    'Chicken Noodles',
    'Grilled Fish of the Day',
    'Garlic Butter Prawns',
    'Watalappan',
    'Coconut Ice Cream',
    'Tropical Fruit Plate',
    'Fresh Lime Juice',
    'Watermelon Juice',
    'Iced Ceylon Tea',
    'Virgin Passion Mojito',
  ];
  const prices = [
    950, 1650, 1200, 950, 1250, 1250, 1950, 1550, 2850, 2650, 650, 550, 750,
    550, 650, 500, 850,
  ];
  const desc = [
    'Golden, crisp rolls filled with seasonal vegetables.',
    'Tender calamari, lightly crisped with a squeeze of lime.',
    'Chopped roti, tender chicken and vegetables, tossed on a hot griddle.',
    'Fresh vegetables and chopped roti with aromatic spices.',
    'A colourful spread of fragrant rice and house-made curries.',
    'Wok-tossed rice with garden vegetables and fresh herbs.',
    'Fragrant rice with a generous mix of coastal seafood.',
    'Golden noodles tossed with chicken and crunchy vegetables.',
    'Locally inspired grilled fish, citrus and seasonal sides.',
    'Juicy prawns tossed in rich garlic butter.',
    'Traditional coconut custard with jaggery and warm spices.',
    'Creamy coconut ice cream, a little taste of the tropics.',
    'A refreshing selection of seasonal tropical fruit.',
    'Freshly squeezed lime, chilled and refreshing.',
    'Sweet watermelon blended fresh to order.',
    'Ceylon tea served over ice with a citrus twist.',
    'Passion fruit, fresh mint, lime and sparkling soda.',
  ];

  return {
    items: names.map((name, i) => ({
      id: String(i),
      name,
      category:
        cats[i < 2 ? 0 : i < 5 ? 1 : i < 8 ? 2 : i < 10 ? 3 : i < 13 ? 4 : 5],
      description: desc[i],
      full:
        desc[i] +
        ' Prepared fresh in our kitchen, with the flavours of the southern coast.',
      image: pic(i),
      portions:
        i === 2 || i === 3
          ? [
              { name: 'Half', price: prices[i] },
              { name: 'Full', price: i === 2 ? 1850 : 1450 },
            ]
          : i === 4
          ? [
              { name: 'Vegetable', price: 1250 },
              { name: 'Chicken', price: 1650 },
            ]
          : [{ name: 'Regular', price: prices[i] }],
      diet: [0, 3, 5].includes(i) ? 'Vegetarian' : i >= 12 ? 'Vegan' : '',
      spice: i === 2 ? 'Medium' : 'Mild',
      allergens:
        'Sample information: please confirm ingredients and allergens with your waiter.',
      available: i !== 1,
      visible: true,
    })),
    categories: cats,
    specials: [
      {
        id: 's1',
        title: 'Today’s Kitchen Favourite',
        description: 'Freshly prepared kottu with our house spice blend.',
        item: '2',
        price: '',
        start: '2020-01-01T00:00',
        end: '2099-12-31T23:59',
        enabled: true,
      },
    ],
    settings: {
      name: 'Cinnamon Coast Kitchen',
      tagline: 'Sri Lankan favourites, fresh from our kitchen.',
      address: 'Mirissa, Sri Lanka',
      logo: '',
      cover: pic(8),
      network: 'CinnamonCoast_Guest_DEMO',
      password: 'WelcomeDemo123',
      wifi: true,
      serviceChargePct: 10,
      discountPct: 0,
      note: 'Prices in LKR. Service charge and taxes included.',
      allergen:
        'Please confirm dietary requirements and allergens with our staff. Sample labels are fictional restaurant-entered demo data.',
      hours: [
        '11:00 AM–10:00 PM',
        '11:00 AM–10:00 PM',
        '11:00 AM–10:00 PM',
        '11:00 AM–10:00 PM',
        '11:00 AM–11:00 PM',
        '11:00 AM–11:00 PM',
        '11:00 AM–11:00 PM',
      ],
      phone: '',
      whatsapp: '',
      maps: '',
      review: '',
      instagram: '',
      facebook: '',
      showphone: true,
      showwhatsapp: true,
      showmaps: true,
      showreview: true,
      showinstagram: true,
      showfacebook: true,
    },
  };
}

type Data = ReturnType<typeof seed>;
const key = 'tapx-demo-v1';
const money = (n: number) => 'LKR ' + n.toLocaleString();
const active = (s: Special) =>
  s.enabled &&
  Date.now() >= Date.parse(s.start + '+05:30') &&
  Date.now() <= Date.parse(s.end + '+05:30');

function App() {
  const [data, setData] = useState<Data>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null') || seed();
    } catch {
      return seed();
    }
  });
  const [admin, setAdmin] = useState(location.pathname.includes('/admin'));
  const [section, setSection] = useState('Overview');
  const [q, Q] = useState('');
  const [cat, C] = useState('All');
  const [filters, F] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [specialIdx, setSpecialIdx] = useState(0);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orderList, setOrderList] = useState<ListItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('tapx-order-list-v1') || '[]');
    } catch {
      return [];
    }
  });
  const [listOpen, setListOpen] = useState(false);
  const [modal, M] = useState<React.ReactNode>(null);
  const [toast, T] = useState('');
  const [drawer, D] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const s = data.settings;

  useEffect(() => {
    if (modal) dialog.current?.showModal();
    else dialog.current?.close();
  }, [modal]);

  useEffect(() => {
    try {
      localStorage.setItem('tapx-order-list-v1', JSON.stringify(orderList));
    } catch {}
  }, [orderList]);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => T(''), 3500);
      return () => clearTimeout(t);
    }
  }, [toast]);

  useEffect(() => {
    const fn = () => {
      try {
        setData(JSON.parse(localStorage.getItem(key) || 'null') || seed());
      } catch {}
    };
    const nav = () => setAdmin(location.pathname.includes('/admin'));
    window.addEventListener('storage', fn);
    window.addEventListener('popstate', nav);
    return () => {
      window.removeEventListener('storage', fn);
      window.removeEventListener('popstate', nav);
    };
  }, []);

  function save(d: Data) {
    try {
      localStorage.setItem(key, JSON.stringify(d));
      setData(d);
      T('Changes saved');
    } catch {
      T('Could not save. Storage is full; try a smaller image.');
    }
  }

  function route(a: boolean) {
    history.pushState(
      {},
      '',
      import.meta.env.BASE_URL + (a ? 'admin/demo' : 'menu/demo')
    );
    setAdmin(a);
    Q('');
    C('All');
    D(false);
  }

  function link(k: string) {
    const value = (s as any)[k];
    if (!value) {
      M(
        <>
          <h2>A little demo notice</h2>
          <p>
            This is a fictional restaurant. Configure a destination in Guest
            Links to use this feature.
          </p>
          {['phone', 'whatsapp'].includes(k) && (
            <p>
              Call or send a WhatsApp inquiry to discuss reservations. Inquiries
              do not confirm a booking.
            </p>
          )}
        </>
      );
      return;
    }
    window.open(
      k === 'phone'
        ? 'tel:' + value
        : k === 'whatsapp'
        ? 'https://wa.me/' +
          value.replace(/\D/g, '') +
          '?text=' +
          encodeURIComponent('Hello, I would like to inquire about a reservation.')
        : value,
      '_blank',
      'noopener,noreferrer'
    );
  }

  function openSocialMedia() {
    M(
      <>
        <div className="modal-icon-badge social">
          <Share2 size={24} />
        </div>
        <h2>Social Media</h2>
        <p>Follow us for updates, daily specials, and photos.</p>
        <div className="social-modal-list">
          {s.showinstagram && (
            <button
              className="quicklink-btn instagram social-modal-btn"
              onClick={() => link('instagram')}
            >
              <span className="quicklink-icon">
                <Instagram size={22} />
              </span>
              <span className="quicklink-label">Instagram</span>
              <ArrowRight size={17} className="social-modal-arrow" />
            </button>
          )}
          {s.showfacebook && (
            <button
              className="quicklink-btn facebook social-modal-btn"
              onClick={() => link('facebook')}
            >
              <span className="quicklink-icon">
                <Globe size={22} />
              </span>
              <span className="quicklink-label">Facebook</span>
              <ArrowRight size={17} className="social-modal-arrow" />
            </button>
          )}
        </div>
      </>
    );
  }

  function openWifi() {
    M(
      <>
        <div className="modal-icon-badge wifi">
          <Wifi size={24} />
        </div>
        <h2>Make yourself connected.</h2>
        <p>Our guest Wi-Fi is on the house.</p>
        {[
          ['Network', s.network],
          ['Password', s.password],
        ].map(([label, value]) => (
          <div className="wifi-row" key={label}>
            <div>
              <small>{label}</small>
              <b>{value}</b>
            </div>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(value);
                  T(label + ' copied');
                } catch {
                  T('Copy unavailable. Please select and copy the text.');
                }
              }}
            >
              Copy
            </button>
          </div>
        ))}
      </>
    );
  }

  function info() {
    M(
      <>
        <span className="eyebrow">WELCOME TO OUR TABLE</span>
        <h2>{s.name}</h2>
        <p className="modal-address">
          <MapPin size={16} /> {s.address}
        </p>
        <p>Fictional restaurant and contact details for demonstration.</p>
        <h3>Opening hours · Asia/Colombo</h3>
        {s.hours.map((h, i) => (
          <p key={i}>
            {
              [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
              ][i]
            }{' '}
            <b className="right">{h}</b>
          </p>
        ))}
        <hr />
        <p>{s.note}</p>
        <p>{s.allergen}</p>
        {s.showmaps && (
          <button className="primary" onClick={() => link('maps')}>
            View map
          </button>
        )}
      </>
    );
  }

  function detail(item: Item) {
    M(
      <Detail
        item={item}
        onAdd={(portion) => {
          addToList(item, portion);
          M(null);
        }}
      />
    );
  }

  function addToList(
    item: Item,
    portion: { name: string; price: number },
    e?: React.MouseEvent
  ) {
    e?.stopPropagation();
    if (!item.available) return;
    const itemKey = `${item.id}:${portion.name}`;
    setOrderList((prev) => {
      const existing = prev.find((x) => x.key === itemKey);
      if (existing) {
        return prev.map((x) =>
          x.key === itemKey ? { ...x, qty: x.qty + 1 } : x
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          itemId: item.id,
          name: item.name,
          image: item.image,
          portion: portion.name,
          price: portion.price,
          qty: 1,
        },
      ];
    });
    T(`Added ${item.name} (${portion.name}) to your list`);
  }

  function updateListQty(itemKey: string, delta: number) {
    setOrderList((prev) =>
      prev
        .map((x) => (x.key === itemKey ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function removeFromList(itemKey: string) {
    setOrderList((prev) => prev.filter((x) => x.key !== itemKey));
  }

  function decrementItemFromCard(item: Item, e: React.MouseEvent) {
    e.stopPropagation();
    setOrderList((prev) => {
      const idx = [...prev].reverse().findIndex((x) => x.itemId === item.id);
      if (idx === -1) return prev;
      const targetIndex = prev.length - 1 - idx;
      const target = prev[targetIndex];
      if (target.qty <= 1) {
        T(`Removed ${item.name} from your list`);
        return prev.filter((_, j) => j !== targetIndex);
      }
      return prev.map((x, j) =>
        j === targetIndex ? { ...x, qty: x.qty - 1 } : x
      );
    });
  }

  const listCount = orderList.reduce((sum, x) => sum + x.qty, 0);
  const subtotal = orderList.reduce((sum, x) => sum + x.price * x.qty, 0);
  const discountPct = Math.max(0, Number((s as any).discountPct ?? 0));
  const serviceChargePct = Math.max(0, Number((s as any).serviceChargePct ?? 10));
  const discountAmount = Math.round((subtotal * discountPct) / 100);
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const serviceChargeAmount = Math.round(
    (afterDiscount * serviceChargePct) / 100
  );
  const grandTotal = afterDiscount + serviceChargeAmount;

  function toggleFav(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function edit(item?: Item) {
    const initial = item || {
      id: crypto.randomUUID(),
      name: '',
      category: data.categories[0],
      description: '',
      full: '',
      image: pic(0),
      portions: [{ name: 'Regular', price: 0 }],
      diet: '',
      spice: 'Mild',
      allergens: 'Confirm allergens with staff.',
      available: true,
      visible: true,
    };
    M(
      <ItemForm
        initial={initial}
        categories={data.categories}
        onSave={(it) => {
          save({
            ...data,
            items: item
              ? data.items.map((x) => (x.id === it.id ? it : x))
              : [...data.items, it],
          });
          M(null);
        }}
      />
    );
  }

  function specialForm(sp?: Special) {
    M(
      <SpecialForm
        initial={
          sp || {
            id: crypto.randomUUID(),
            title: '',
            description: '',
            item: data.items[0]?.id || '',
            price: '',
            start: '2026-12-01T00:00',
            end: '2027-12-01T23:59',
            enabled: true,
          }
        }
        items={data.items}
        done={(v) => {
          save({
            ...data,
            specials: sp
              ? data.specials.map((x) => (x.id === v.id ? v : x))
              : [...data.specials, v],
          });
          M(null);
        }}
      />
    );
  }

  const filtered = data.items.filter(
    (i) =>
      (admin || i.visible) &&
      (cat === 'All' || i.category === cat) &&
      (i.name + ' ' + i.description)
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      filters.every((f) =>
        f === 'Available only'
          ? i.available
          : f === 'Vegetarian'
          ? ['Vegetarian', 'Vegan'].includes(i.diet)
          : i.diet === f
      )
  );

  const activeSpecials = data.specials
    .filter(active)
    .map((sp) => ({
      sp,
      item: data.items.find((x) => x.id === sp.item && x.visible),
    }))
    .filter((x): x is { sp: Special; item: Item } => Boolean(x.item));

  const currentSpecial =
    activeSpecials[specialIdx % Math.max(1, activeSpecials.length)];

  const categoryImage = (c: string) => {
    if (c === 'All') return s.cover || data.items[0]?.image || pic(8);
    const match = data.items.find((x) => x.category === c && x.visible);
    return match?.image || pic(0);
  };

  const nav = [
    'Overview',
    'Menu Items',
    'Categories',
    'Specials',
    'Restaurant Settings',
    'Guest Links',
  ];

  return (
    <>
      <div className="topbar">
        <a
          href="/menu/demo"
          onClick={(e) => {
            e.preventDefault();
            route(false);
          }}
          className="brand"
          aria-label="TAPX Smart Menu"
        >
          <span className="brand-logo-pill">
            <img src={tapxFull} alt="TAPX" className="brand-full-logo" />
          </span>
          <small>SMART MENU</small>
        </a>
        <div className="topright">
          <span className="demopill">INTERACTIVE DEMO</span>
          <button className="textbutton" onClick={() => route(!admin)}>
            {admin ? 'Preview guest menu' : 'Owner dashboard'}{' '}
            <ExternalLink size={14} />
          </button>
        </div>
      </div>

      {admin ? (
        <OwnerGate>
          <div className="admin">
            <button className="mobile-menu" onClick={() => D(!drawer)}>
              <Menu /> Dashboard navigation
            </button>
            <aside className={drawer ? 'shown' : ''}>
              <div className="restaurant-mini">
                <span className="monogram">CC</span>
                <b>
                  {s.name}
                  <small>Restaurant workspace</small>
                </b>
              </div>
              {nav.map((n) => (
                <button
                  className={section === n ? 'selected' : ''}
                  key={n}
                  onClick={() => {
                    setSection(n);
                    D(false);
                    Q('');
                    C('All');
                  }}
                >
                  {n}
                </button>
              ))}
              <button onClick={() => route(false)}>
                Preview Menu <ExternalLink size={15} />
              </button>
              <div className="sidebottom">
                <p>
                  Demo workspace
                  <br />
                  <small>Menu changes stay in this browser.</small>
                </p>
                <button
                  onClick={() => {
                    if (
                      confirm(
                        'Reset all demo data? This removes your saved changes.'
                      )
                    ) {
                      save(seed());
                      T('Demo data reset');
                    }
                  }}
                >
                  Reset demo data
                </button>
              </div>
            </aside>
            <main className="admin-main">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">YOUR RESTAURANT, AT A GLANCE</span>
                  <h1>{section}</h1>
                </div>
                <button className="primary" onClick={() => route(false)}>
                  Preview guest menu <ExternalLink size={16} />
                </button>
              </div>
              <div className="notice">
                Prototype menu storage · Updates are saved on this device.
                Shared menu storage is not connected.
              </div>
              {section === 'Overview' ? (
                <>
                  <div className="stats">
                    {[
                      ['Total items', data.items.length],
                      [
                        'Available items',
                        data.items.filter((i) => i.available).length,
                      ],
                      [
                        'Sold-out items',
                        data.items.filter((i) => !i.available).length,
                      ],
                      ['Active specials', data.specials.filter(active).length],
                    ].map(([label, n]) => (
                      <div key={label}>
                        <span>{label}</span>
                        <strong>{n}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="welcome">
                    <span className="eyebrow">MADE FRESH. KEPT SIMPLE.</span>
                    <h2>A great menu starts here.</h2>
                    <p>
                      Keep your guests in the know. Update a dish, spotlight a
                      favourite,
                      <br />
                      or let them know what’s fresh from the kitchen.
                    </p>
                    <button className="primary" onClick={() => edit()}>
                      <Plus size={18} /> Add menu item
                    </button>
                    <button onClick={() => setSection('Menu Items')}>
                      Manage availability
                    </button>
                  </div>
                  <h2>On the menu</h2>
                  <div className="admin-grid">
                    {data.items.slice(0, 4).map((i) => (
                      <FoodAdmin key={i.id} item={i} click={() => edit(i)} />
                    ))}
                  </div>
                </>
              ) : section === 'Menu Items' ? (
                <>
                  <div className="tools">
                    <input
                      aria-label="Search items"
                      placeholder="Search menu items…"
                      value={q}
                      onChange={(e) => Q(e.target.value)}
                    />
                    <select
                      aria-label="Category"
                      value={cat}
                      onChange={(e) => C(e.target.value)}
                    >
                      {['All', ...data.categories].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                    <button className="primary" onClick={() => edit()}>
                      <Plus size={16} /> Add item
                    </button>
                  </div>
                  <div className="item-table">
                    {filtered.map((i) => (
                      <div className="item-row" key={i.id}>
                        <img src={i.image} onError={fallback} alt={i.name} />
                        <div>
                          <b>{i.name}</b>
                          <small>
                            {i.category} ·{' '}
                            {money(Math.min(...i.portions.map((p) => p.price)))}
                            {!i.visible ? ' · Hidden' : ''}
                          </small>
                        </div>
                        <button
                          onClick={() =>
                            save({
                              ...data,
                              items: data.items.map((x) =>
                                x.id === i.id
                                  ? { ...x, available: !x.available }
                                  : x
                              ),
                            })
                          }
                          className={i.available ? 'status' : 'status sold'}
                        >
                          {i.available ? 'Available' : 'Sold out'}
                        </button>
                        <button onClick={() => edit(i)}>Edit</button>
                        <button
                          aria-label={'Delete ' + i.name}
                          onClick={() => {
                            if (confirm('Delete ' + i.name + '?'))
                              save({
                                ...data,
                                items: data.items.filter((x) => x.id !== i.id),
                                specials: data.specials.filter(
                                  (x) => x.item !== i.id
                                ),
                              });
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                  {!filtered.length && (
                    <p>
                      No items found. Try another search or add an item.
                    </p>
                  )}
                </>
              ) : section === 'Categories' ? (
                <>
                  <form
                    className="tools"
                    onSubmit={(e) => {
                      e.preventDefault();
                      const f = e.currentTarget;
                      const name = (
                        new FormData(f).get('name') as string
                      ).trim();
                      if (name && !data.categories.includes(name)) {
                        save({
                          ...data,
                          categories: [...data.categories, name],
                        });
                        f.reset();
                      } else T('Enter a unique category name');
                    }}
                  >
                    <input
                      name="name"
                      aria-label="New category name"
                      required
                      placeholder="New category name"
                    />
                    <button className="primary">Add category</button>
                  </form>
                  {data.categories.map((c, i) => (
                    <div className="category-row" key={c}>
                      <b>{c}</b>
                      <small>
                        {data.items.filter((x) => x.category === c).length}{' '}
                        items
                      </small>
                      <button
                        disabled={!i}
                        onClick={() => {
                          const a = [...data.categories];
                          [a[i - 1], a[i]] = [a[i], a[i - 1]];
                          save({ ...data, categories: a });
                        }}
                      >
                        Move up
                      </button>
                      <button
                        disabled={i === data.categories.length - 1}
                        onClick={() => {
                          const a = [...data.categories];
                          [a[i + 1], a[i]] = [a[i], a[i + 1]];
                          save({ ...data, categories: a });
                        }}
                      >
                        Move down
                      </button>
                      <button
                        onClick={() => {
                          const n = prompt('Category name', c)?.trim();
                          if (n && !data.categories.includes(n))
                            save({
                              ...data,
                              categories: data.categories.map((x) =>
                                x === c ? n : x
                              ),
                              items: data.items.map((x) =>
                                x.category === c ? { ...x, category: n } : x
                              ),
                            });
                        }}
                      >
                        Rename
                      </button>
                      <button
                        onClick={() => {
                          if (data.items.some((x) => x.category === c))
                            T(
                              'Reassign the items before deleting this category.'
                            );
                          else if (confirm('Delete category?'))
                            save({
                              ...data,
                              categories: data.categories.filter(
                                (x) => x !== c
                              ),
                            });
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </>
              ) : section === 'Specials' ? (
                <>
                  <button className="primary" onClick={() => specialForm()}>
                    Create special
                  </button>
                  {data.specials.map((sp) => (
                    <div className="category-row" key={sp.id}>
                      <div>
                        <b>{sp.title}</b>
                        <small>{sp.description}</small>
                        <small>
                          {sp.start} to {sp.end} · Asia/Colombo
                        </small>
                      </div>
                      <button
                        onClick={() =>
                          save({
                            ...data,
                            specials: data.specials.map((x) =>
                              x.id === sp.id
                                ? { ...x, enabled: !x.enabled }
                                : x
                            ),
                          })
                        }
                      >
                        {sp.enabled ? 'Enabled' : 'Disabled'}
                      </button>
                      <button onClick={() => specialForm(sp)}>Edit</button>
                      <button
                        onClick={() => {
                          if (confirm('Remove special?'))
                            save({
                              ...data,
                              specials: data.specials.filter(
                                (x) => x.id !== sp.id
                              ),
                            });
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  {!data.specials.length && (
                    <p>
                      No specials yet. Give a favourite dish the spotlight.
                    </p>
                  )}
                </>
              ) : (
                <Settings
                  key={section}
                  settings={s}
                  links={section === 'Guest Links'}
                  done={(settings) => save({ ...data, settings })}
                />
              )}
            </main>
          </div>
        </OwnerGate>
      ) : (
        <div className="guest-shell">
          <header className="app-header">
            <button
              className="icon-pill-btn"
              aria-label="Restaurant info"
              onClick={info}
              title="Restaurant info & hours"
            >
              <Menu size={20} />
            </button>

            <div className="app-brand-center">
              <span className="greeting-line">
                Hello, Food Lover! <span aria-hidden="true">🍽️</span>
              </span>
              <div className="brand-title-row">
                <span className="monogram">
                  {s.logo ? (
                    <img
                      src={s.logo}
                      alt="Restaurant logo"
                      onError={fallback}
                    />
                  ) : (
                    'CC'
                  )}
                </span>
                <h1>{s.name}</h1>
              </div>
              <p className="brand-tagline">{s.tagline}</p>
            </div>

            <div className="header-actions">
              <button
                className="icon-pill-btn list-header-btn"
                aria-label="My order list"
                onClick={() => setListOpen(true)}
                title="My order list"
              >
                <ShoppingBag size={19} />
                {listCount > 0 && (
                  <span className="list-badge-count">{listCount}</span>
                )}
              </button>
              {s.wifi && (
                <button
                  className="icon-pill-btn"
                  aria-label="Guest Wi-Fi"
                  onClick={openWifi}
                  title="Guest Wi-Fi"
                >
                  <Wifi size={19} />
                  <span className="badge-dot green" />
                </button>
              )}
              <button
                className="icon-pill-btn"
                aria-label="Restaurant info & hours"
                onClick={info}
                title="Hours & Location"
              >
                <MapPin size={19} />
              </button>
            </div>
          </header>

          <main className="guest">
            <div className="search-bar-row">
              <label className="search-pill">
                <Search size={19} />
                <input
                  placeholder="Search your favorite dish..."
                  aria-label="Search menu"
                  value={q}
                  onChange={(e) => Q(e.target.value)}
                />
                {q && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => Q('')}
                  >
                    <X size={16} />
                  </button>
                )}
              </label>
              <button
                type="button"
                className={
                  'filter-toggle-btn ' +
                  (showFilters || filters.length > 0 ? 'active' : '')
                }
                aria-label="Toggle dietary filters"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={20} />
                {filters.length > 0 && (
                  <span className="filter-count">{filters.length}</span>
                )}
              </button>
            </div>

            {(showFilters || filters.length > 0) && (
              <div className="filters-bar">
                {['Vegetarian', 'Vegan', 'Available only'].map((f) => (
                  <button
                    key={f}
                    className={filters.includes(f) ? 'filter active' : 'filter'}
                    onClick={() =>
                      F(
                        filters.includes(f)
                          ? filters.filter((x) => x !== f)
                          : [...filters, f]
                      )
                    }
                  >
                    {f !== 'Available only' && <Leaf size={13} />} {f}
                  </button>
                ))}
                {filters.length > 0 && (
                  <button className="clear-filters" onClick={() => F([])}>
                    Clear all
                  </button>
                )}
              </div>
            )}

            {!q && cat === 'All' && !filters.length && currentSpecial && (
              <section className="hero-banner" aria-label="Kitchen special">
                <div className="hero-content">
                  <span className="hero-badge">
                    <Sparkles size={12} /> TODAY’S SPECIAL
                  </span>
                  <h2>
                    {currentSpecial.sp.title.toUpperCase()}
                    <span>{currentSpecial.item.name.toUpperCase()}</span>
                  </h2>
                  <p>{currentSpecial.sp.description}</p>
                  <div className="hero-cta-row">
                    <button
                      className="hero-cta"
                      onClick={() => detail(currentSpecial.item)}
                    >
                      View Dish
                      <span className="hero-cta-arrow">
                        <ArrowRight size={15} />
                      </span>
                    </button>
                    <span className="hero-price">
                      {currentSpecial.sp.price
                        ? money(+currentSpecial.sp.price)
                        : 'From ' +
                          money(currentSpecial.item.portions[0].price)}
                    </span>
                  </div>
                </div>
                <div
                  className="hero-media"
                  onClick={() => detail(currentSpecial.item)}
                >
                  <img
                    src={currentSpecial.item.image}
                    alt={currentSpecial.item.name}
                    onError={fallback}
                  />
                </div>
                {activeSpecials.length > 1 && (
                  <div className="hero-dots">
                    {activeSpecials.map((x, idx) => (
                      <button
                        key={x.sp.id}
                        aria-label={`Show special ${idx + 1}`}
                        className={
                          idx === specialIdx % activeSpecials.length
                            ? 'active'
                            : ''
                        }
                        onClick={() => setSpecialIdx(idx)}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            <nav className="cat-scroller" aria-label="Menu categories">
              {['All', ...data.categories].map((c) => (
                <button
                  key={c}
                  className={cat === c ? 'cat-item active' : 'cat-item'}
                  onClick={() => C(c)}
                >
                  <div className="cat-thumb">
                    <img src={categoryImage(c)} alt={c} onError={fallback} />
                  </div>
                  <span>{c}</span>
                </button>
              ))}
            </nav>

            <div className="menu-section-head" id="menu-grid">
              <div>
                <h2>{cat === 'All' ? 'Popular Picks' : cat}</h2>
                <small>{filtered.length} dishes to discover</small>
              </div>
              {(cat !== 'All' || q || filters.length > 0) && (
                <button
                  className="view-all-link"
                  onClick={() => {
                    C('All');
                    Q('');
                    F([]);
                  }}
                >
                  View All <ArrowRight size={15} />
                </button>
              )}
            </div>

            {filtered.length ? (
              <div className="menu-grid">
                {filtered.map((i, idx) => (
                  <FoodCard
                    key={i.id}
                    item={i}
                    isFav={favorites.includes(i.id)}
                    inListQty={orderList
                      .filter((x) => x.itemId === i.id)
                      .reduce((sum, x) => sum + x.qty, 0)}
                    onFav={(e) => toggleFav(i.id, e)}
                    onAdd={(e) => addToList(i, i.portions[0], e)}
                    onRemove={(e) => decrementItemFromCard(i, e)}
                    tag={
                      !i.available
                        ? 'SOLD OUT'
                        : i.diet === 'Vegan'
                        ? 'VEGAN'
                        : i.diet === 'Vegetarian'
                        ? 'VEG'
                        : idx === 0
                        ? 'BESTSELLER'
                        : idx === 2
                        ? 'POPULAR'
                        : i.spice === 'Medium'
                        ? 'SPICY'
                        : ''
                    }
                    click={() => detail(i)}
                  />
                ))}
              </div>
            ) : (
              <div className="empty">
                <Search size={32} />
                <h2>No dishes found</h2>
                <p>Try a different search or clear your filters.</p>
                <button
                  className="primary"
                  onClick={() => {
                    Q('');
                    C('All');
                    F([]);
                  }}
                >
                  Show all dishes
                </button>
              </div>
            )}

            <div className="waiter-banner">
              <div className="waiter-banner-left">
                <span className="waiter-pill">TABLE SERVICE</span>
                <h3>Found your favourite?</h3>
                <p>Please place your order directly with your waiter.</p>
              </div>
              <button className="waiter-info-btn" onClick={info}>
                Hours & Info <ArrowRight size={15} />
              </button>
            </div>

            <section
              className="quicklinks-section"
              aria-label="Quick actions and links"
            >
              <div className="quicklinks-head">
                <span className="eyebrow">STAY CONNECTED</span>
                <h3>Quick Actions</h3>
              </div>
              <div className="quicklinks">
                {s.wifi && (
                  <button className="quicklink-btn wifi" onClick={openWifi}>
                    <span className="quicklink-icon">
                      <Wifi size={22} />
                    </span>
                    <span className="quicklink-label">Wi-Fi</span>
                  </button>
                )}
                {s.showreview && (
                  <button
                    className="quicklink-btn review"
                    onClick={() => link('review')}
                  >
                    <span className="quicklink-icon">
                      <Star size={22} />
                    </span>
                    <span className="quicklink-label">Leave a review</span>
                  </button>
                )}
                {s.showphone && (
                  <button
                    className="quicklink-btn phone"
                    onClick={() => link('phone')}
                  >
                    <span className="quicklink-icon">
                      <Phone size={22} />
                    </span>
                    <span className="quicklink-label">
                      Contact / Reservations
                    </span>
                  </button>
                )}
                {s.showwhatsapp && (
                  <button
                    className="quicklink-btn whatsapp"
                    onClick={() => link('whatsapp')}
                  >
                    <span className="quicklink-icon">
                      <MessageCircle size={22} />
                    </span>
                    <span className="quicklink-label">WhatsApp inquiry</span>
                  </button>
                )}
                {(s.showinstagram || s.showfacebook) && (
                  <button
                    className="quicklink-btn social"
                    onClick={openSocialMedia}
                  >
                    <span className="quicklink-icon">
                      <Share2 size={22} />
                    </span>
                    <span className="quicklink-label">Social Media</span>
                  </button>
                )}
              </div>
            </section>

            <footer>
              <b>{s.name}</b>
              <p>{s.note}</p>
              <small>{s.allergen}</small>
              <p>Fictional restaurant · Demo content</p>
              <span className="footer-powered">
                Powered by{' '}
                <span className="footer-tapx-pill">
                  <img src={tapxFull} alt="TAPX" className="footer-tapx-full" />
                </span>
              </span>
            </footer>
          </main>

          <nav className="bottom-nav" aria-label="Mobile navigation">
            <button
              className={cat === 'All' && !q ? 'active' : ''}
              onClick={() => {
                C('All');
                Q('');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Home size={20} />
              <span>Home</span>
            </button>
            <button
              onClick={() =>
                document
                  .getElementById('menu-grid')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <LayoutGrid size={20} />
              <span>Menu</span>
            </button>
            <button
              className="bottom-nav-center"
              onClick={() => setListOpen(true)}
            >
              <span className="center-fab">
                <ShoppingBag size={21} />
                {listCount > 0 && (
                  <span className="fab-badge">{listCount}</span>
                )}
              </span>
              <span>My List</span>
            </button>
            <button onClick={info}>
              <Info size={20} />
              <span>Info</span>
            </button>
            <button onClick={() => route(true)}>
              <ExternalLink size={20} />
              <span>Owner</span>
            </button>
          </nav>

          {listCount > 0 && !listOpen && (
            <button
              className="list-mini-bar"
              onClick={() => setListOpen(true)}
              aria-label="Open my order list"
            >
              <span className="list-mini-left">
                <ShoppingBag size={18} />
                <span>
                  <b>{listCount}</b> {listCount === 1 ? 'item' : 'items'}
                </span>
                <span className="list-mini-sep">·</span>
                <b>{money(grandTotal)}</b>
              </span>
              <span className="list-mini-cta">
                View List <ArrowRight size={15} />
              </span>
            </button>
          )}

          {listOpen && (
            <div
              className="list-backdrop"
              onClick={(e) => {
                if (e.target === e.currentTarget) setListOpen(false);
              }}
            >
              <aside className="order-list-panel" aria-label="My order list">
                <div className="order-list-head">
                  <div>
                    <h3>My Order List</h3>
                    <small>
                      {listCount} {listCount === 1 ? 'item' : 'items'} selected
                    </small>
                  </div>
                  <div className="order-list-head-actions">
                    {orderList.length > 0 && (
                      <button
                        type="button"
                        className="clear-list-btn"
                        onClick={() => {
                          setOrderList([]);
                          T('Order list cleared');
                        }}
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      className="list-close-btn"
                      aria-label="Close order list"
                      onClick={() => setListOpen(false)}
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>

                {orderList.length === 0 ? (
                  <div className="order-list-empty">
                    <ShoppingBag size={28} />
                    <p>Your list is empty.</p>
                    <small>
                      Tap <b>+</b> on any dish to build your order list and
                      check the total.
                    </small>
                  </div>
                ) : (
                  <>
                    <div className="order-list-items">
                      {orderList.map((item) => (
                        <div className="order-list-row" key={item.key}>
                          <img
                            src={item.image}
                            alt={item.name}
                            onError={fallback}
                          />
                          <div className="order-list-info">
                            <b>{item.name}</b>
                            <small>
                              {item.portion} · {money(item.price)}
                            </small>
                          </div>
                          <div className="qty-stepper">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateListQty(item.key, -1)}
                            >
                              <Minus size={13} />
                            </button>
                            <span>{item.qty}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateListQty(item.key, 1)}
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="remove-item-btn"
                            aria-label={'Remove ' + item.name}
                            onClick={() => removeFromList(item.key)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="order-list-summary">
                      <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{money(subtotal)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="summary-row discount">
                          <span>Discount ({discountPct}%)</span>
                          <span>− {money(discountAmount)}</span>
                        </div>
                      )}
                      {serviceChargePct > 0 && (
                        <div className="summary-row">
                          <span>Service charge ({serviceChargePct}%)</span>
                          <span>+ {money(serviceChargeAmount)}</span>
                        </div>
                      )}
                      <div className="summary-row total">
                        <span>Total</span>
                        <strong>{money(grandTotal)}</strong>
                      </div>
                      <p className="order-list-note">
                        Show this list to your waiter to place your order.
                      </p>
                    </div>
                  </>
                )}
              </aside>
            </div>
          )}
        </div>
      )}

      <dialog
        ref={dialog}
        onCancel={() => M(null)}
        onClick={(e) => {
          if (e.target === dialog.current) M(null);
        }}
      >
        <button
          className="close"
          aria-label="Close dialog"
          onClick={() => M(null)}
        >
          <X size={20} />
        </button>
        {modal}
      </dialog>

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}

function fallback(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.onerror = null;
  e.currentTarget.src =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#f3ede4"/><text x="300" y="210" text-anchor="middle" fill="#b84a39" font-size="28" font-family="sans-serif">Cinnamon Coast · Freshly made</text></svg>'
    );
}

function FoodCard({
  item: i,
  tag,
  isFav,
  inListQty,
  onFav,
  onAdd,
  onRemove,
  click,
}: {
  item: Item;
  tag: string;
  isFav: boolean;
  inListQty: number;
  onFav: (e: React.MouseEvent) => void;
  onAdd: (e: React.MouseEvent) => void;
  onRemove: (e: React.MouseEvent) => void;
  click: () => void;
}) {
  const minPrice = Math.min(...i.portions.map((p) => p.price));
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={click}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          click();
        }
      }}
      className={'food-card ' + (!i.available ? 'muted' : '')}
    >
      <div className="food-card-top">
        {tag ? (
          <span
            className={
              'card-badge ' +
              (tag === 'SOLD OUT'
                ? 'sold'
                : tag === 'VEG' || tag === 'VEGAN'
                ? 'veg'
                : tag === 'POPULAR'
                ? 'popular'
                : 'hot')
            }
          >
            {tag}
          </span>
        ) : (
          <span />
        )}
        <button
          type="button"
          className={'fav-btn ' + (isFav ? 'active' : '')}
          aria-label={isFav ? 'Remove from favourites' : 'Save to favourites'}
          onClick={onFav}
        >
          <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="food-card-img">
        <img src={i.image} alt={i.name} onError={fallback} />
      </div>

      <div className="food-card-body">
        <h3>{i.name}</h3>
        <p>{i.description}</p>

        <div className="food-card-meta">
          {i.diet && (
            <span className="meta-chip veg">
              <Leaf size={11} /> {i.diet}
            </span>
          )}
          {i.spice === 'Medium' && (
            <span className="meta-chip spicy">
              <Flame size={11} /> Medium spice
            </span>
          )}
          {!i.diet && i.spice !== 'Medium' && (
            <span className="meta-chip">
              <Star size={11} /> Chef’s choice
            </span>
          )}
        </div>

        <div className="food-card-footer">
          <div className="food-card-price">
            {i.portions.length > 1 && <small>From </small>}
            {money(minPrice)}
          </div>
          {inListQty > 0 ? (
            <div
              className="card-qty-pill"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="card-qty-btn minus"
                aria-label={'Remove one ' + i.name}
                onClick={onRemove}
              >
                <Minus size={14} />
              </button>
              <span className="card-qty-val">{inListQty}</span>
              <button
                type="button"
                className="card-qty-btn plus"
                disabled={!i.available}
                aria-label={'Add one more ' + i.name}
                onClick={onAdd}
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!i.available}
              className="add-circle-btn"
              aria-label={'Add ' + i.name + ' to list'}
              onClick={onAdd}
            >
              <Plus size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FoodAdmin({ item: i, click }: { item: Item; click: () => void }) {
  return (
    <button onClick={click} className={'food ' + (!i.available ? 'muted' : '')}>
      <div className="foodphoto">
        <img src={i.image} alt={i.name} onError={fallback} />
        {!i.available && <span className="soldbadge">Sold out</span>}
      </div>
      <div className="foodbody">
        <div className="badges">
          {i.diet && (
            <span>
              <Leaf size={12} />
              {i.diet}
            </span>
          )}
          {i.spice === 'Medium' && (
            <span className="spicy">
              <Flame size={12} />
              Medium spice
            </span>
          )}
        </div>
        <h3>{i.name}</h3>
        <p>{i.description}</p>
        <div className="price">
          {i.portions.length > 1 && <small>From </small>}
          {money(Math.min(...i.portions.map((p) => p.price)))}
          <span className="view">
            Edit dish <Plus size={14} />
          </span>
        </div>
      </div>
    </button>
  );
}

function Detail({
  item: i,
  onAdd,
}: {
  item: Item;
  onAdd: (portion: { name: string; price: number }) => void;
}) {
  const [p, P] = useState(0);
  return (
    <>
      <img
        className="detailphoto"
        src={i.image}
        alt={i.name}
        onError={fallback}
      />
      <span className="eyebrow">{i.category}</span>
      <h2>{i.name}</h2>
      <p>{i.full}</p>
      <p>
        {i.diet ? i.diet + ' · ' : ''}
        {i.spice} spice · {i.available ? 'Available' : 'Sold out'}
      </p>
      <div className="portions">
        {i.portions.map((v, j) => (
          <button
            key={j}
            className={p === j ? 'chosen' : ''}
            onClick={() => P(j)}
          >
            {v.name} · {money(v.price)}
          </button>
        ))}
      </div>
      <div className="detail-add-row">
        <h2 className="detail-price">{money(i.portions[p].price)}</h2>
        <button
          type="button"
          className="primary detail-add-btn"
          disabled={!i.available}
          onClick={() => onAdd(i.portions[p])}
        >
          <Plus size={17} />{' '}
          {i.available ? 'Add to My List' : 'Currently Sold Out'}
        </button>
      </div>
      <h3>Allergen information</h3>
      <p>{i.allergens}</p>
      <div className="notice">Please place your order with your waiter.</div>
    </>
  );
}

function ItemForm({
  initial,
  categories,
  onSave,
}: {
  initial: Item;
  categories: string[];
  onSave: (i: Item) => void;
}) {
  const [v, V] = useState(initial);
  const [err, E] = useState('');
  const field = (k: keyof Item, label: string) => (
    <label>
      {label}
      <input
        required={['name', 'description'].includes(k)}
        value={v[k] as string}
        onChange={(e) => V({ ...v, [k]: e.target.value })}
      />
    </label>
  );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (
          !v.name.trim() ||
          !v.category ||
          v.portions.some(
            (p) => !p.name.trim() || !Number.isFinite(p.price) || p.price < 0
          )
        ) {
          E('Complete the name, category and valid portion prices.');
          return;
        }
        onSave(v);
      }}
    >
      <h2>{initial.name ? 'Edit dish' : 'Add a dish'}</h2>
      {field('name', 'Dish name')}
      <label>
        Category
        <select
          value={v.category}
          onChange={(e) => V({ ...v, category: e.target.value })}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      {field('description', 'Short description')}
      {field('full', 'Full description')}
      {field('image', 'Image URL')}
      <label>
        Upload image (maximum 500 KB)
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            if (f.size > 500000) {
              E('Choose an image smaller than 500 KB.');
              return;
            }
            const r = new FileReader();
            r.onload = () => V({ ...v, image: r.result as string });
            r.readAsDataURL(f);
          }}
        />
      </label>
      <img
        className="preview-image"
        src={v.image}
        alt="Image preview"
        onError={fallback}
      />
      <h3>Prices & portions</h3>
      {v.portions.map((p, i) => (
        <div className="tools" key={i}>
          <label>
            Portion
            <input
              required
              value={p.name}
              onChange={(e) =>
                V({
                  ...v,
                  portions: v.portions.map((x, j) =>
                    i === j ? { ...x, name: e.target.value } : x
                  ),
                })
              }
            />
          </label>
          <label>
            LKR
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={p.price}
              onChange={(e) =>
                V({
                  ...v,
                  portions: v.portions.map((x, j) =>
                    i === j ? { ...x, price: +e.target.value } : x
                  ),
                })
              }
            />
          </label>
          {v.portions.length > 1 && (
            <button
              type="button"
              onClick={() =>
                V({
                  ...v,
                  portions: v.portions.filter((_, j) => j !== i),
                })
              }
            >
              Remove
            </button>
          )}
        </div>
      ))}
      <button
        type="button"
        onClick={() =>
          V({ ...v, portions: [...v.portions, { name: '', price: 0 }] })
        }
      >
        Add portion
      </button>
      <label>
        Dietary label
        <select
          value={v.diet}
          onChange={(e) => V({ ...v, diet: e.target.value })}
        >
          {['', 'Vegetarian', 'Vegan'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Spice level
        <select
          value={v.spice}
          onChange={(e) => V({ ...v, spice: e.target.value })}
        >
          {['Mild', 'Medium', 'Hot'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {field('allergens', 'Allergen notes')}
      {(['available', 'visible'] as const).map((k) => (
        <label className="check" key={k}>
          <input
            type="checkbox"
            checked={v[k]}
            onChange={(e) => V({ ...v, [k]: e.target.checked })}
          />
          {k === 'available' ? 'Available' : 'Visible on guest menu'}
        </label>
      ))}
      {err && <p role="alert">{err}</p>}
      <button className="primary">Save item</button>
    </form>
  );
}

function SpecialForm({
  initial,
  items,
  done,
}: {
  initial: Special;
  items: Item[];
  done: (s: Special) => void;
}) {
  const [v, V] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (v.end <= v.start) {
          alert('End time must follow start time.');
          return;
        }
        done(v);
      }}
    >
      <h2>Kitchen special</h2>
      {(['title', 'description', 'price', 'start', 'end'] as const).map((k) => (
        <label key={k}>
          {k}
          {['start', 'end'].includes(k) ? ' · Asia/Colombo' : ''}
          <input
            required={k !== 'price'}
            type={
              k === 'price'
                ? 'number'
                : ['start', 'end'].includes(k)
                ? 'datetime-local'
                : 'text'
            }
            min={k === 'price' ? 0 : undefined}
            value={v[k]}
            onChange={(e) => V({ ...v, [k]: e.target.value })}
          />
        </label>
      ))}
      <label>
        Menu item
        <select
          required
          value={v.item}
          onChange={(e) => V({ ...v, item: e.target.value })}
        >
          {items.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={v.enabled}
          onChange={(e) => V({ ...v, enabled: e.target.checked })}
        />
        Enabled
      </label>
      <button className="primary">Save special</button>
    </form>
  );
}

function Settings({
  settings,
  links,
  done,
}: {
  settings: Data['settings'];
  links: boolean;
  done: (s: Data['settings']) => void;
}) {
  const [v, V] = useState(settings);
  const keys = links
    ? ['phone', 'whatsapp', 'maps', 'review', 'instagram', 'facebook']
    : [
        'name',
        'tagline',
        'logo',
        'cover',
        'address',
        'network',
        'password',
        'note',
        'allergen',
      ];
  return (
    <form
      className="settings-form"
      onSubmit={(e) => {
        e.preventDefault();
        done(v);
      }}
    >
      <h2>
        {links ? 'Keep your guests connected' : 'Your restaurant details'}
      </h2>
      <p>
        {links
          ? 'Leave destinations empty to show a friendly demo notice.'
          : 'Give your guests everything they need for a lovely visit.'}
      </p>
      {keys.map((k) => (
        <React.Fragment key={k}>
          <label>
            {({
              name: 'Restaurant name',
              logo: 'Logo image URL',
              cover: 'Cover image URL',
              network: 'Wi-Fi network',
              password: 'Wi-Fi password',
              note: 'Service charge / tax note',
              allergen: 'Allergen notice',
              maps: 'Google Maps URL',
              review: 'Review URL',
              instagram: 'Instagram URL',
              facebook: 'Facebook URL',
              phone: 'Phone (international format)',
              whatsapp: 'WhatsApp (international format)',
            } as any)[k] || k}
            <input
              required={k === 'name'}
              type={
                ['logo', 'cover', 'maps', 'review', 'instagram', 'facebook'].includes(
                  k
                )
                  ? 'url'
                  : 'text'
              }
              pattern={
                ['phone', 'whatsapp'].includes(k)
                  ? '\\+?[0-9 ()-]{7,20}'
                  : ['maps', 'review', 'instagram', 'facebook'].includes(k)
                  ? 'https?://.*'
                  : undefined
              }
              value={(v as any)[k]}
              onChange={(e) => V({ ...v, [k]: e.target.value })}
            />
          </label>
          {links && (
            <label className="check">
              <input
                type="checkbox"
                checked={(v as any)['show' + k]}
                onChange={(e) =>
                  V({ ...v, ['show' + k]: e.target.checked })
                }
              />
              Show to guests
            </label>
          )}
        </React.Fragment>
      ))}
      {!links && (
        <>
          <div className="tools">
            <label style={{ flex: 1 }}>
              Service charge (%)
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={(v as any).serviceChargePct ?? 10}
                onChange={(e) =>
                  V({ ...v, serviceChargePct: +e.target.value } as any)
                }
              />
            </label>
            <label style={{ flex: 1 }}>
              Discount (%)
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={(v as any).discountPct ?? 0}
                onChange={(e) =>
                  V({ ...v, discountPct: +e.target.value } as any)
                }
              />
            </label>
          </div>
          <label className="check">
            <input
              type="checkbox"
              checked={v.wifi}
              onChange={(e) => V({ ...v, wifi: e.target.checked })}
            />
            Show Wi-Fi section
          </label>
          <h3>Opening hours · Asia/Colombo</h3>
          {v.hours.map((h, i) => (
            <label key={i}>
              {
                [
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                  'Sunday',
                ][i]
              }
              <input
                required
                value={h}
                onChange={(e) =>
                  V({
                    ...v,
                    hours: v.hours.map((x, j) =>
                      i === j ? e.target.value : x
                    ),
                  })
                }
              />
            </label>
          ))}
        </>
      )}
      <button className="primary">Save changes</button>
    </form>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
