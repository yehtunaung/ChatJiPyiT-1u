// Global state store using Alpine pattern
// Persistence uses localStorage with namespaced keys

export const store = {
  // Auth state
  currentUser: null,
  isLoggedIn: false,
  users: [], // Registered users (stored in localStorage)

  // Sample data
  posts: [],
  ads: [],
  tasks: [],
  products: [],

  // Per-user data (loaded from localStorage)
  userCart: [],
  userPosts: [],
  userTasks: [],
  userPlans: [],

  // Theme
  isDarkMode: false,

  // Search
  searchQuery: "",

  // Modal states
  activeModal: null,
  selectedProduct: null,

  // Initialize store
  init() {
    this.loadTheme()
    this.loadUsers()
    this.loadCurrentUser()
    this.loadSampleData()
  },

  loadTheme() {
    const saved = localStorage.getItem("Chat-JiPyiT_theme")
    if (saved) {
      this.isDarkMode = saved === "dark"
    } else {
      this.isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches
    }
    this.applyTheme()
  },

  applyTheme() {
    const html = document.documentElement
    if (this.isDarkMode) {
      html.classList.add("dark")
    } else {
      html.classList.remove("dark")
    }
    localStorage.setItem("Chat-JiPyiT_theme", this.isDarkMode ? "dark" : "light")
  },

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode
    this.applyTheme()
  },

  loadUsers() {
    const saved = localStorage.getItem("Chat-JiPyiT_users")
    if (saved) {
      try {
        this.users = JSON.parse(saved)
      } catch (e) {
        this.users = []
      }
    }
  },

  saveUsers() {
    localStorage.setItem("Chat-JiPyiT_users", JSON.stringify(this.users))
  },

  loadCurrentUser() {
    const saved = localStorage.getItem("Chat-JiPyiT_current_user")
    if (saved) {
      try {
        this.currentUser = JSON.parse(saved)
        this.isLoggedIn = true
      } catch (e) {
        this.currentUser = null
        this.isLoggedIn = false
      }
    }
  },

  saveCurrentUser() {
    if (this.currentUser) {
      localStorage.setItem("Chat-JiPyiT_current_user", JSON.stringify(this.currentUser))
    }
  },

  register(email, password, displayName) {
    // Check if user exists
    if (this.users.find((u) => u.email === email)) {
      return { success: false, message: "Email already registered" }
    }

    // Create new user (TODO: hash password in real app with bcrypt or similar)
    const newUser = {
      id: Date.now(),
      email,
      password, // DEMO ONLY: In production, hash this!
      displayName,
      name: displayName,
      major: "Computer Science",
      xp: 0,
      badges: [],
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=" + email,
      createdAt: new Date().toISOString(),
    }

    this.users.push(newUser)
    this.saveUsers()

    return { success: true, user: newUser }
  },

  login(email, password) {
    const user = this.users.find((u) => u.email === email && u.password === password)
    if (!user) {
      return { success: false, message: "Invalid email or password" }
    }

    this.currentUser = user
    this.isLoggedIn = true
    this.saveCurrentUser()
    this.loadUserData()

    return { success: true, user }
  },

  logout() {
    this.currentUser = null
    this.isLoggedIn = false
    localStorage.removeItem("Chat-JiPyiT_current_user")
    this.clearUserData()
  },

  loadUserData() {
    if (!this.currentUser) return
    const email = this.currentUser.email

    // Load user's cart
    const savedCart = localStorage.getItem(`Chat-JiPyiT_cart_${email}`)
    this.userCart = savedCart ? JSON.parse(savedCart) : []

    // Load user's posts
    const savedPosts = localStorage.getItem(`Chat-JiPyiT_posts_${email}`)
    this.userPosts = savedPosts ? JSON.parse(savedPosts) : []

    // Load user's tasks
    const savedTasks = localStorage.getItem(`Chat-JiPyiT_tasks_${email}`)
    this.userTasks = savedTasks ? JSON.parse(savedTasks) : []

    // Load user's plan
    const savedPlan = localStorage.getItem(`Chat-JiPyiT_plan_${email}`)
    this.userPlans = savedPlan ? JSON.parse(savedPlan) : []
  },

  clearUserData() {
    this.userCart = []
    this.userPosts = []
    this.userTasks = []
    this.userPlans = []
  },

  saveUserCart() {
    if (this.currentUser) {
      localStorage.setItem(`Chat-JiPyiT_cart_${this.currentUser.email}`, JSON.stringify(this.userCart))
    }
  },

  saveUserPosts() {
    if (this.currentUser) {
      localStorage.setItem(`Chat-JiPyiT_posts_${this.currentUser.email}`, JSON.stringify(this.userPosts))
    }
  },

  saveUserTasks() {
    if (this.currentUser) {
      localStorage.setItem(`Chat-JiPyiT_tasks_${this.currentUser.email}`, JSON.stringify(this.userTasks))
    }
  },

  saveUserPlan() {
    if (this.currentUser) {
      localStorage.setItem(`Chat-JiPyiT_plan_${this.currentUser.email}`, JSON.stringify(this.userPlans))
    }
  },

  updateUserProfile(updates) {
    if (this.currentUser) {
      this.currentUser = { ...this.currentUser, ...updates }
      this.saveCurrentUser()
      // Update in users list
      const idx = this.users.findIndex((u) => u.id === this.currentUser.id)
      if (idx >= 0) {
        this.users[idx] = this.currentUser
        this.saveUsers()
      }
    }
  },

  loadSampleData() {
    // Load global sample data (posts, ads, products)
    this.posts = [
      {
        id: 1,
        authorId: 1,
        author: {
          name: "Mya",
          email: "mya@Chat-JiPyiT.com",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mya",
        },
        role: "Computer Science",
        title: "How I study for midterms",
        excerpt: "I split my sessions into 45-minute focused blocks with 10-minute breaks. Here's why it works...",
        content: "Full content here...",
        timestamp: "1 min ago",
        likes: 12,
        comments: [
          {
            id: 1,
            author: "Aung",
            email: "aung@Chat-JiPyiT.com",
            text: "Great tips!",
            timestamp: "2m ago",
            avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aung",
          },
        ],
        promoted: false,
        createdAt: new Date(Date.now() - 60000).toISOString(),
      },
      {
        id: 2,
        authorId: 2,
        author: {
          name: "Thiri",
          email: "thiri@Chat-JiPyiT.com",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=thiri",
        },
        role: "Mathematics",
        title: "Exam formula cheat-sheet",
        excerpt:
          "Here is a concise list of formulas for calculus that saved me during the exam. Updated with derivatives...",
        content: "Full content here...",
        timestamp: "24 min ago",
        likes: 34,
        comments: [],
        promoted: true,
        createdAt: new Date(Date.now() - 1440000).toISOString(),
      },
    ]

    this.ads = [
      {
        id: "ad-1",
        title: "Stationery Sale — 20% off",
        text: "Top-quality notebooks and pens for students.",
        image: "/stationery-flatlay.png",
      },
      {
        id: "ad-2",
        title: "StudyBuddy Premium",
        text: "Upgrade to unlock AI tutoring. Limited time offer!",
        image: "/focused-study-session.png",
      },
    ]

    this.products = [
      {
        id: 1,
        title: "Notebook A5",
        price: 2.5,
        rating: 4.5,
        vendor: "CampusStore",
        discount: true,
        image: "https://api.dicebear.com/7.x/lorelei/svg?seed=notebook",
        category: "stationery",
      },
      {
        id: 2,
        title: "Mechanical Pencil",
        price: 1.2,
        rating: 4.0,
        vendor: "PaperGoods",
        discount: false,
        image: "https://api.dicebear.com/7.x/lorelei/svg?seed=pencil",
        category: "stationery",
      },
      {
        id: 3,
        title: "Study Lamp",
        price: 25.0,
        rating: 4.8,
        vendor: "TechShop",
        discount: true,
        image: "https://api.dicebear.com/7.x/lorelei/svg?seed=lamp",
        category: "equipment",
      },
      {
        id: 4,
        title: "Desk Organizer",
        price: 8.5,
        rating: 4.3,
        vendor: "HomeStore",
        discount: false,
        image: "https://api.dicebear.com/7.x/lorelei/svg?seed=organizer",
        category: "furniture",
      },
    ]

    // Initialize user data if logged in
    if (this.isLoggedIn) {
      this.loadUserData()
      // If no tasks exist, create sample tasks
      if (this.userTasks.length === 0) {
        this.userTasks = [
          {
            id: 1,
            title: "Read Chapter 4",
            subject: "Mathematics",
            minutes: 30,
            done: false,
            createdAt: new Date().toISOString(),
          },
          {
            id: 2,
            title: "Solve problem set",
            subject: "Physics",
            minutes: 60,
            done: true,
            createdAt: new Date().toISOString(),
          },
          {
            id: 3,
            title: "Write essay outline",
            subject: "English",
            minutes: 45,
            done: false,
            createdAt: new Date().toISOString(),
          },
        ]
        this.saveUserTasks()
      }
    }
  },
}

export default store
