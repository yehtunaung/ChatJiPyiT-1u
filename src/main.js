import Alpine from "alpinejs"
import { store } from "./store.js"

// Initialize Alpine
window.Alpine = Alpine
window.store = store

// Initialize store on page load
store.init()

// Global Alpine utilities
Alpine.data("app", () => ({
  // Main app state
  store,
  currentPage: "login",
  notification: null,
  notificationTimeout: null,

  // Initialize
  init() {
    if (store.isLoggedIn) {
      this.currentPage = "dashboard"
    }
  },

  // Navigation
  navigate(page) {
    this.currentPage = page
    window.scrollTo(0, 0)
  },

  // Notifications
  showNotification(message, type = "success", duration = 3000) {
    this.notification = { message, type }
    clearTimeout(this.notificationTimeout)
    this.notificationTimeout = setTimeout(() => {
      this.notification = null
    }, duration)
  },

  // Timestamp helper
  getRelativeTime(isoDate) {
    const date = new Date(isoDate)
    const now = new Date()
    const seconds = Math.floor((now - date) / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (seconds < 60) return "now"
    if (minutes < 60) return minutes + "m ago"
    if (hours < 24) return hours + "h ago"
    if (days < 7) return days + "d ago"
    return date.toLocaleDateString()
  },
}))

// Component: Auth (Login/Register)
Alpine.data("auth", () => ({
  mode: "login", // 'login' or 'register'
  form: {
    email: "",
    password: "",
    displayName: "",
    confirmPassword: "",
  },
  errors: {},
  isLoading: false,

  toggle() {
    this.mode = this.mode === "login" ? "register" : "login"
    this.errors = {}
    this.form = { email: "", password: "", displayName: "", confirmPassword: "" }
  },

  async submitLogin() {
    this.errors = {}
    if (!this.form.email || !this.form.password) {
      this.errors.email = "Email and password required"
      return
    }

    this.isLoading = true
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 500))

    const result = store.login(this.form.email, this.form.password)
    if (result.success) {
      this.$dispatch("auth-success", { user: result.user })
      this.$root.showNotification("Welcome back, " + result.user.displayName + "!")
    } else {
      this.errors.email = result.message
    }
    this.isLoading = false
  },

  async submitRegister() {
    this.errors = {}
    if (!this.form.email || !this.form.password || !this.form.displayName) {
      if (!this.form.email) this.errors.email = "Email required"
      if (!this.form.password) this.errors.password = "Password required"
      if (!this.form.displayName) this.errors.displayName = "Display name required"
      return
    }
    if (this.form.password !== this.form.confirmPassword) {
      this.errors.confirmPassword = "Passwords do not match"
      return
    }
    if (this.form.password.length < 6) {
      this.errors.password = "Password must be at least 6 characters"
      return
    }

    this.isLoading = true
    await new Promise((r) => setTimeout(r, 500))

    const result = store.register(this.form.email, this.form.password, this.form.displayName)
    if (result.success) {
      // Auto-login after registration
      store.login(this.form.email, this.form.password)
      this.$dispatch("auth-success", { user: result.user })
      this.$root.showNotification("Welcome to Chat-JiPyiT, " + result.user.displayName + "!")
    } else {
      this.errors.email = result.message
    }
    this.isLoading = false
  },
}))

// Start Alpine
Alpine.start()
