// Mock User Database (Frontend Only)
const MOCK_USERS = [
    {
        id: 'USER-001',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '9876543210',
        addresses: [
            {
                id: 'ADDR-001',
                street: '123 Main St',
                city: 'New York',
                state: 'NY',
                zipCode: '10001',
                isDefault: true
            }
        ]
    },
    {
        id: 'USER-002',
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password456',
        phone: '9876543211',
        addresses: []
    },
    {
        id: 'USER-003',
        name: 'Demo User',
        email: 'demo@instamart.com',
        password: 'demo123',
        phone: '9876543212',
        addresses: []
    }
];

// Authentication Service
class AuthService {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        this.token = localStorage.getItem('authToken') || null;
    }

    // Login - Check against mock users
    login(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                const user = MOCK_USERS.find(u => u.email === email && u.password === password);
                
                if (user) {
                    // Create a token (simulated)
                    const token = 'TOKEN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                    
                    // Store user without password
                    const userData = {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        addresses: user.addresses
                    };
                    
                    this.currentUser = userData;
                    this.token = token;
                    
                    localStorage.setItem('currentUser', JSON.stringify(userData));
                    localStorage.setItem('authToken', token);
                    
                    resolve({
                        success: true,
                        message: 'Login successful!',
                        user: userData,
                        token: token
                    });
                } else {
                    reject({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }
            }, 800); // Simulate network delay
        });
    }

    // Signup - Create new user
    signup(name, email, password, confirmPassword) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Validation
                if (password !== confirmPassword) {
                    reject({
                        success: false,
                        message: 'Passwords do not match'
                    });
                    return;
                }

                if (password.length < 6) {
                    reject({
                        success: false,
                        message: 'Password must be at least 6 characters'
                    });
                    return;
                }

                // Check if email already exists
                if (MOCK_USERS.find(u => u.email === email)) {
                    reject({
                        success: false,
                        message: 'Email already registered'
                    });
                    return;
                }

                // Create new user
                const newUser = {
                    id: 'USER-' + (MOCK_USERS.length + 1).toString().padStart(3, '0'),
                    name: name,
                    email: email,
                    password: password,
                    phone: '',
                    addresses: []
                };

                MOCK_USERS.push(newUser);

                // Auto-login after signup
                const token = 'TOKEN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
                const userData = {
                    id: newUser.id,
                    name: newUser.name,
                    email: newUser.email,
                    phone: newUser.phone,
                    addresses: newUser.addresses
                };

                this.currentUser = userData;
                this.token = token;

                localStorage.setItem('currentUser', JSON.stringify(userData));
                localStorage.setItem('authToken', token);

                resolve({
                    success: true,
                    message: 'Account created successfully!',
                    user: userData,
                    token: token
                });
            }, 800);
        });
    }

    // Logout
    logout() {
        this.currentUser = null;
        this.token = null;
        localStorage.removeItem('currentUser');
        localStorage.removeItem('authToken');
        localStorage.removeItem('cart');
        return {
            success: true,
            message: 'Logged out successfully'
        };
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if authenticated
    isAuthenticated() {
        return this.currentUser !== null && this.token !== null;
    }

    // Update user profile
    updateProfile(updates) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({
                        success: false,
                        message: 'Not authenticated'
                    });
                    return;
                }

                this.currentUser = {
                    ...this.currentUser,
                    ...updates
                };

                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

                resolve({
                    success: true,
                    message: 'Profile updated successfully',
                    user: this.currentUser
                });
            }, 500);
        });
    }

    // Add address
    addAddress(address) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({
                        success: false,
                        message: 'Not authenticated'
                    });
                    return;
                }

                const newAddress = {
                    id: 'ADDR-' + Date.now(),
                    ...address,
                    isDefault: this.currentUser.addresses.length === 0
                };

                this.currentUser.addresses.push(newAddress);
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

                resolve({
                    success: true,
                    message: 'Address added successfully',
                    address: newAddress
                });
            }, 500);
        });
    }

    // Delete address
    deleteAddress(addressId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!this.currentUser) {
                    reject({
                        success: false,
                        message: 'Not authenticated'
                    });
                    return;
                }

                this.currentUser.addresses = this.currentUser.addresses.filter(a => a.id !== addressId);
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

                resolve({
                    success: true,
                    message: 'Address deleted successfully'
                });
            }, 500);
        });
    }

    // Get demo credentials
    getDemoCredentials() {
        return MOCK_USERS.map(u => ({
            email: u.email,
            password: u.password,
            name: u.name
        }));
    }
}

// Create global instance
const authService = new AuthService();
