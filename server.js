const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(session({
    secret: 'aeroassist-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Mock database - In production, use a real database
const users = [
    {
        id: '1',
        username: 'admin',
        password: bcrypt.hashSync('admin123', 10),
        role: 'admin',
        name: 'Admin User',
        email: 'admin@aeroassist.com'
    },
    {
        id: '2',
        username: 'passenger',
        password: bcrypt.hashSync('pass123', 10),
        role: 'passenger',
        name: 'John Doe',
        email: 'john@example.com'
    }
];

const flights = [
    {
        id: '1',
        flightNumber: 'AA101',
        origin: 'New York (JFK)',
        destination: 'Los Angeles (LAX)',
        scheduledTime: '2024-01-15 08:00',
        status: 'On Time',
        gate: 'A12',
        notes: ''
    },
    {
        id: '2',
        flightNumber: 'AA202',
        origin: 'Chicago (ORD)',
        destination: 'Miami (MIA)',
        scheduledTime: '2024-01-15 14:30',
        status: 'Delayed',
        gate: 'B8',
        notes: 'Weather delay - 45 minutes'
    }
];

const policies = [
    {
        id: '1',
        title: 'Baggage Allowance Policy',
        category: 'Baggage',
        region: 'Global',
        summary: 'Standard baggage allowance for domestic and international flights',
        updatedOn: '2024-01-10'
    },
    {
        id: '2',
        title: 'Refund and Cancellation Policy',
        category: 'Refund',
        region: 'Global',
        summary: 'Guidelines for flight cancellations and refund processing',
        updatedOn: '2024-01-08'
    }
];

const passengerQueries = [
    {
        id: '1',
        name: 'Sarah Johnson',
        intent: 'baggage_delayed',
        channel: 'Web Chat',
        status: 'Pending',
        timestamp: '2024-01-15 10:30',
        query: 'My baggage is delayed on flight AA101'
    },
    {
        id: '2',
        name: 'Mike Wilson',
        intent: 'refund_request',
        channel: 'Web Chat',
        status: 'Resolved',
        timestamp: '2024-01-15 09:15',
        query: 'Need refund for cancelled flight AA303'
    }
];

// Authentication middleware
const requireAuth = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }
};

const requireAdmin = (req, res, next) => {
    if (req.session.user && req.session.user.role === 'admin') {
        next();
    } else {
        res.status(403).send('Access denied');
    }
};

// Routes
app.get('/', (req, res) => {
    if (req.session.user) {
        if (req.session.user.role === 'admin') {
            res.redirect('/admin/dashboard');
        } else {
            res.redirect('/passenger/home');
        }
    } else {
        res.redirect('/login');
    }
});

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    
    if (user && bcrypt.compareSync(password, user.password)) {
        req.session.user = {
            id: user.id,
            username: user.username,
            role: user.role,
            name: user.name,
            email: user.email
        };
        
        if (user.role === 'admin') {
            res.redirect('/admin/dashboard');
        } else {
            res.redirect('/passenger/home');
        }
    } else {
        res.render('login', { error: 'Invalid username or password' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

// Admin Routes
app.get('/admin/dashboard', requireAuth, requireAdmin, (req, res) => {
    const stats = {
        activeFlights: flights.filter(f => f.status !== 'Cancelled').length,
        pendingQueries: passengerQueries.filter(q => q.status === 'Pending').length,
        completedChats: passengerQueries.filter(q => q.status === 'Resolved').length,
        passengerRating: 4.2,
        alerts: 3
    };
    res.render('admin/dashboard', { user: req.session.user, stats, recentActivity: passengerQueries.slice(0, 5) });
});

app.get('/admin/flights', requireAuth, requireAdmin, (req, res) => {
    res.render('admin/flights', { user: req.session.user, flights });
});

app.get('/admin/queries', requireAuth, requireAdmin, (req, res) => {
    res.render('admin/queries', { user: req.session.user, queries: passengerQueries });
});

app.get('/admin/policies', requireAuth, requireAdmin, (req, res) => {
    res.render('admin/policies', { user: req.session.user, policies });
});

app.get('/admin/analytics', requireAuth, requireAdmin, (req, res) => {
    const analytics = {
        totalChats: 156,
        containmentRate: 78,
        topIntents: [
            { intent: 'Flight Status', count: 45 },
            { intent: 'Baggage', count: 32 },
            { intent: 'Refunds', count: 28 },
            { intent: 'Rebooking', count: 25 }
        ],
        avgResponseTime: '2.3 minutes',
        satisfaction: 4.1
    };
    res.render('admin/analytics', { user: req.session.user, analytics });
});

app.get('/admin/notifications', requireAuth, requireAdmin, (req, res) => {
    res.render('admin/notifications', { user: req.session.user });
});

app.get('/admin/settings', requireAuth, requireAdmin, (req, res) => {
    res.render('admin/settings', { user: req.session.user });
});

// Passenger Routes
app.get('/passenger/home', requireAuth, (req, res) => {
    res.render('passenger/home', { user: req.session.user });
});

app.get('/passenger/flight-status', requireAuth, (req, res) => {
    res.render('passenger/flight-status', { user: req.session.user, flights });
});

app.get('/passenger/manage-booking', requireAuth, (req, res) => {
    res.render('passenger/manage-booking', { user: req.session.user });
});

app.get('/passenger/rebooking-refunds', requireAuth, (req, res) => {
    res.render('passenger/rebooking-refunds', { user: req.session.user });
});

app.get('/passenger/baggage-help', requireAuth, (req, res) => {
    res.render('passenger/baggage-help', { user: req.session.user });
});

app.get('/passenger/travel-policies', requireAuth, (req, res) => {
    res.render('passenger/travel-policies', { user: req.session.user, policies });
});

app.get('/passenger/contact-support', requireAuth, (req, res) => {
    res.render('passenger/contact-support', { user: req.session.user });
});

// API Routes for AJAX operations
app.post('/api/flights', requireAuth, requireAdmin, (req, res) => {
    const newFlight = {
        id: uuidv4(),
        ...req.body,
        createdAt: new Date().toISOString()
    };
    flights.push(newFlight);
    res.json({ success: true, flight: newFlight });
});

app.post('/api/policies', requireAuth, requireAdmin, (req, res) => {
    const newPolicy = {
        id: uuidv4(),
        ...req.body,
        updatedOn: new Date().toISOString().split('T')[0]
    };
    policies.push(newPolicy);
    res.json({ success: true, policy: newPolicy });
});

app.post('/api/notifications', requireAuth, requireAdmin, (req, res) => {
    // In a real app, this would send notifications via various channels
    console.log('Notification sent:', req.body);
    res.json({ success: true, message: 'Notification sent successfully' });
});

app.post('/api/chatbot', requireAuth, (req, res) => {
    const { message, intent } = req.body;
    
    // Simple chatbot response logic - in production, integrate with GPT API
    let response = "I'm here to help! How can I assist you today?";
    
    if (intent === 'flight_status') {
        response = "I can help you check your flight status. Please provide your flight number and date.";
    } else if (intent === 'baggage_claim') {
        response = "I'm sorry to hear about your baggage issue. Let me help you file a claim. Can you provide your flight details?";
    } else if (intent === 'refund_request') {
        response = "I can help you with refund requests. Please provide your booking reference and reason for cancellation.";
    }
    
    res.json({ 
        success: true, 
        response,
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`AeroAssist server running on port ${PORT}`);
    console.log(`Admin login: admin/admin123`);
    console.log(`Passenger login: passenger/pass123`);
});